# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from datetime import timedelta

from django.db.models import F, Func, OuterRef, Q
from django.utils import timezone
from rest_framework import status
from rest_framework.response import Response

from plane.app.views.base import BaseAPIView
from plane.db.models import Project, User, Workspace, WorkspaceMember
from plane.license.api.permissions import InstanceAdminPermission
from plane.license.api.serializers.platform import (
    PlatformAuditEventSerializer,
    PlatformProjectRowSerializer,
    PlatformUserDetailSerializer,
    PlatformUserRowSerializer,
    PlatformWorkspaceRowSerializer,
)
from plane.license.api.serializers.workspace import WorkspaceSerializer
from plane.license.models import PlatformAuditEvent
from plane.license.utils.platform_audit import record_platform_event
from plane.utils.cache import cache_response, invalidate_cache


def _workspace_counts_qs():
    project_count = (
        Project.objects.filter(workspace_id=OuterRef("id"))
        .order_by()
        .annotate(count=Func(F("id"), function="Count"))
        .values("count")
    )
    member_count = (
        WorkspaceMember.objects.filter(workspace=OuterRef("id"), member__is_bot=False, is_active=True)
        .order_by()
        .annotate(count=Func(F("id"), function="Count"))
        .values("count")
    )
    return Workspace.objects.annotate(total_projects=project_count, total_members=member_count)


class PlatformDashboardEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    @cache_response(60 * 2, user=False)
    def get(self, request):
        workspaces = Workspace.objects.filter(deleted_at__isnull=True)
        projects = Project.objects.filter(deleted_at__isnull=True)
        unique_users = (
            User.objects.filter(
                is_bot=False,
                member_workspace__is_active=True,
                member_workspace__deleted_at__isnull=True,
            )
            .distinct()
            .count()
        )
        active_projects = projects.filter(archived_at__isnull=True).count()
        archived_projects = projects.filter(archived_at__isnull=False).count()

        stale_before = timezone.now() - timedelta(days=30)
        inactive_projects = projects.filter(archived_at__isnull=True, updated_at__lt=stale_before).count()

        workspace_rows = _workspace_counts_qs().filter(deleted_at__isnull=True).order_by("name")[:50]
        active_projects_qs = projects.filter(archived_at__isnull=True).select_related("workspace")
        recent_created = active_projects_qs.order_by("-created_at")[:8]
        recent_updated = active_projects_qs.order_by("-updated_at")[:8]

        return Response(
            {
                "totals": {
                    "workspaces": workspaces.count(),
                    "projects": projects.count(),
                    "unique_users": unique_users,
                    "active_projects": active_projects,
                    "archived_projects": archived_projects,
                    "inactive_projects": inactive_projects,
                },
                "workspaces": PlatformWorkspaceRowSerializer(workspace_rows, many=True).data,
                "recent_created_projects": PlatformProjectRowSerializer(recent_created, many=True).data,
                "recent_updated_projects": PlatformProjectRowSerializer(recent_updated, many=True).data,
            }
        )


class PlatformWorkspaceListEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def get(self, request):
        workspaces = _workspace_counts_qs().filter(deleted_at__isnull=True).order_by("-created_at")
        search = request.query_params.get("search")
        if search:
            workspaces = workspaces.filter(Q(name__icontains=search) | Q(slug__icontains=search))
        status_filter = request.query_params.get("status")
        if status_filter == "suspended":
            workspaces = workspaces.filter(is_suspended=True)
        elif status_filter == "active":
            workspaces = workspaces.filter(is_suspended=False)
        return self.paginate(
            request=request,
            queryset=workspaces,
            on_results=lambda results: PlatformWorkspaceRowSerializer(results, many=True).data,
            max_per_page=25,
            default_per_page=25,
        )


class PlatformWorkspaceDetailEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def get(self, request, workspace_id):
        workspace = _workspace_counts_qs().filter(pk=workspace_id).first()
        if not workspace:
            return Response({"error": "Workspace not found"}, status=status.HTTP_404_NOT_FOUND)
        return Response(PlatformWorkspaceRowSerializer(workspace).data)

    @invalidate_cache(path="/api/instances/platform/dashboard/", user=False)
    def patch(self, request, workspace_id):
        workspace = Workspace.objects.filter(pk=workspace_id).first()
        if not workspace:
            return Response({"error": "Workspace not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer = WorkspaceSerializer(workspace, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save(updated_by=request.user)
        record_platform_event(
            event_type="workspace.updated",
            actor=request.user,
            workspace=workspace,
            metadata={"fields": list(request.data.keys())},
        )
        refreshed = _workspace_counts_qs().get(pk=workspace_id)
        return Response(PlatformWorkspaceRowSerializer(refreshed).data)


class PlatformWorkspaceSuspendEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    @invalidate_cache(path="/api/instances/platform/dashboard/", user=False)
    def post(self, request, workspace_id):
        workspace = Workspace.objects.filter(pk=workspace_id).first()
        if not workspace:
            return Response({"error": "Workspace not found"}, status=status.HTTP_404_NOT_FOUND)
        workspace.is_suspended = True
        workspace.save(update_fields=["is_suspended", "updated_at"])
        record_platform_event(event_type="workspace.suspended", actor=request.user, workspace=workspace)
        return Response(PlatformWorkspaceRowSerializer(_workspace_counts_qs().get(pk=workspace_id)).data)


class PlatformWorkspaceActivateEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    @invalidate_cache(path="/api/instances/platform/dashboard/", user=False)
    def post(self, request, workspace_id):
        workspace = Workspace.objects.filter(pk=workspace_id).first()
        if not workspace:
            return Response({"error": "Workspace not found"}, status=status.HTTP_404_NOT_FOUND)
        workspace.is_suspended = False
        workspace.save(update_fields=["is_suspended", "updated_at"])
        record_platform_event(event_type="workspace.activated", actor=request.user, workspace=workspace)
        return Response(PlatformWorkspaceRowSerializer(_workspace_counts_qs().get(pk=workspace_id)).data)


class PlatformUserListEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def get(self, request):
        users = User.objects.filter(is_bot=False).order_by("-created_at")
        search = request.query_params.get("search")
        if search:
            users = users.filter(
                Q(email__icontains=search)
                | Q(display_name__icontains=search)
                | Q(first_name__icontains=search)
                | Q(last_name__icontains=search)
            )
        workspace_slug = request.query_params.get("workspace")
        if workspace_slug:
            users = users.filter(member_workspace__workspace__slug=workspace_slug, member_workspace__is_active=True)
        return self.paginate(
            request=request,
            queryset=users.distinct(),
            on_results=lambda results: PlatformUserRowSerializer(results, many=True).data,
            max_per_page=25,
            default_per_page=25,
        )


class PlatformUserDetailEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def get(self, request, user_id):
        user = User.objects.filter(pk=user_id, is_bot=False).first()
        if not user:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        return Response(PlatformUserDetailSerializer(user).data)


class PlatformUserAddWorkspaceEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def post(self, request, user_id):
        user = User.objects.filter(pk=user_id, is_bot=False).first()
        if not user:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        workspace_id = request.data.get("workspace_id")
        role = int(request.data.get("role", 15))
        workspace = Workspace.objects.filter(pk=workspace_id).first()
        if not workspace:
            return Response({"error": "Workspace not found"}, status=status.HTTP_404_NOT_FOUND)
        WorkspaceMember.objects.update_or_create(
            workspace=workspace,
            member=user,
            defaults={"role": role, "is_active": True, "created_by": request.user},
        )
        record_platform_event(
            event_type="user.added_to_workspace",
            actor=request.user,
            workspace=workspace,
            target_user=user,
            metadata={"role": role},
        )
        return Response(PlatformUserDetailSerializer(user).data, status=status.HTTP_200_OK)


class PlatformUserMembershipEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def delete(self, request, user_id, workspace_id):
        user = User.objects.filter(pk=user_id, is_bot=False).first()
        workspace = Workspace.objects.filter(pk=workspace_id).first()
        if not user or not workspace:
            return Response({"error": "Not found"}, status=status.HTTP_404_NOT_FOUND)
        WorkspaceMember.objects.filter(workspace=workspace, member=user).update(is_active=False)
        record_platform_event(
            event_type="user.removed_from_workspace",
            actor=request.user,
            workspace=workspace,
            target_user=user,
        )
        return Response(status=status.HTTP_204_NO_CONTENT)


class PlatformUserActivateEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def post(self, request, user_id):
        user = User.objects.filter(pk=user_id, is_bot=False).first()
        if not user:
            return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        active = request.data.get("is_active", True)
        user.is_active = bool(active)
        user.save(update_fields=["is_active"])
        record_platform_event(
            event_type="user.reactivated" if user.is_active else "user.deactivated",
            actor=request.user,
            target_user=user,
        )
        return Response(PlatformUserDetailSerializer(user).data)


class PlatformProjectListEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def get(self, request):
        projects = (
            Project.objects.filter(deleted_at__isnull=True)
            .select_related("workspace", "project_lead")
            .order_by("-updated_at")
        )
        if slug := request.query_params.get("workspace"):
            projects = projects.filter(workspace__slug=slug)
        if status_filter := request.query_params.get("status"):
            if status_filter == "archived":
                projects = projects.filter(archived_at__isnull=False)
            elif status_filter == "active":
                projects = projects.filter(archived_at__isnull=True)
        if search := request.query_params.get("search"):
            projects = projects.filter(Q(name__icontains=search) | Q(identifier__icontains=search))
        if lead := request.query_params.get("lead"):
            projects = projects.filter(project_lead_id=lead)
        return self.paginate(
            request=request,
            queryset=projects,
            on_results=lambda results: PlatformProjectRowSerializer(results, many=True).data,
            max_per_page=25,
            default_per_page=25,
        )


class PlatformActivityEndpoint(BaseAPIView):
    permission_classes = [InstanceAdminPermission]

    def get(self, request):
        events = PlatformAuditEvent.objects.select_related("workspace", "actor").order_by("-created_at")
        workspace_slug = request.query_params.get("workspace")
        if workspace_slug:
            events = events.filter(workspace__slug=workspace_slug)
        return self.paginate(
            request=request,
            queryset=events,
            on_results=lambda results: PlatformAuditEventSerializer(results, many=True).data,
            max_per_page=30,
            default_per_page=30,
        )