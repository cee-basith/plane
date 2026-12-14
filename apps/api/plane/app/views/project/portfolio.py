# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

import csv
from io import StringIO

from django.db.models import Count, Max, Q
from django.http import HttpResponse
from django.utils import timezone
from rest_framework import status
from rest_framework.response import Response

from plane.app.permissions import ROLE, allow_permission
from plane.app.serializers.project_portfolio import (
    ProjectPortfolioRowSerializer,
    ProjectPortfolioSummarySerializer,
)
from plane.app.utils.project_portfolio_health import (
    DEFAULT_PORTFOLIO_HEALTH_CONFIG,
    annotate_progress,
    compute_project_health,
    merge_health_config,
)
from plane.app.views.base import BaseAPIView
from plane.db.models import Project, ProjectLifecycleStatus, ProjectMember, Workspace
from plane.db.models.project_portfolio import ProjectBulkAudit
from plane.db.models.state import StateGroup


PORTFOLIO_ORDER_BY = {
    "name",
    "-name",
    "created_at",
    "-created_at",
    "updated_at",
    "-updated_at",
    "last_activity",
    "-last_activity",
    "portfolio_category",
    "-portfolio_category",
}


def _portfolio_queryset(workspace_slug, health_config=None):
    today = timezone.now().date()
    blocked_label = merge_health_config(health_config).get("blocked_label", "Blocked")
    open_filter = Q(
        issue__deleted_at__isnull=True,
        issue__state__group__in=[
            StateGroup.BACKLOG.value,
            StateGroup.UNSTARTED.value,
            StateGroup.STARTED.value,
            StateGroup.TRIAGE.value,
        ],
    )
    completed_filter = Q(issue__deleted_at__isnull=True, issue__state__group=StateGroup.COMPLETED.value)
    overdue_filter = open_filter & Q(issue__target_date__lt=today, issue__target_date__isnull=False)
    blocked_filter = Q(issue__deleted_at__isnull=True, issue__labels__name__iexact=blocked_label)

    qs = (
        Project.objects.filter(workspace__slug=workspace_slug, deleted_at__isnull=True)
        .select_related("project_lead")
        .annotate(
            last_activity_at=Max("issue__updated_at"),
            open_issue_count=Count("issue", filter=open_filter, distinct=True),
            completed_issue_count=Count("issue", filter=completed_filter, distinct=True),
            overdue_issue_count=Count("issue", filter=overdue_filter, distinct=True),
            blocked_issue_count=Count("issue", filter=blocked_filter, distinct=True),
            member_count=Count(
                "project_projectmember",
                filter=Q(project_projectmember__is_active=True, project_projectmember__member__is_bot=False),
                distinct=True,
            ),
        )
    )
    return qs


def _attach_health(projects, health_config=None):
    rows = []
    for project in projects:
        total = (project.open_issue_count or 0) + (project.completed_issue_count or 0)
        project._progress_percentage = annotate_progress(project.completed_issue_count or 0, total)
        project._portfolio_health = compute_project_health(
            archived_at=project.archived_at,
            last_activity_at=project.last_activity_at or project.updated_at,
            open_issue_count=project.open_issue_count or 0,
            overdue_issue_count=project.overdue_issue_count or 0,
            blocked_issue_count=project.blocked_issue_count or 0,
            config=health_config,
        )
        project._portfolio_health["progress_percentage"] = project._progress_percentage
        rows.append(project)
    return rows


def _record_bulk_audit(workspace, actor, action, project_ids, metadata=None):
    ProjectBulkAudit.objects.create(
        workspace=workspace,
        actor=actor,
        action=action,
        project_ids=project_ids,
        metadata=metadata or {},
        created_by=actor,
    )


class ProjectPortfolioHealthConfigEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def get(self, request, slug):
        workspace = Workspace.objects.filter(slug=slug).first()
        if not workspace:
            return Response({"error": "Workspace not found"}, status=status.HTTP_404_NOT_FOUND)
        return Response(merge_health_config(workspace.portfolio_health_config))

    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def patch(self, request, slug):
        workspace = Workspace.objects.filter(slug=slug).first()
        if not workspace:
            return Response({"error": "Workspace not found"}, status=status.HTTP_404_NOT_FOUND)
        merged = merge_health_config(workspace.portfolio_health_config)
        for key in DEFAULT_PORTFOLIO_HEALTH_CONFIG:
            if key in request.data:
                merged[key] = request.data[key]
        workspace.portfolio_health_config = merged
        workspace.save(update_fields=["portfolio_health_config", "updated_at"])
        return Response(merged)


class ProjectPortfolioEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER, ROLE.GUEST], level="WORKSPACE")
    def get(self, request, slug):
        workspace = Workspace.objects.filter(slug=slug).only("portfolio_health_config").first()
        health_config = workspace.portfolio_health_config if workspace else None
        qs = _portfolio_queryset(slug, health_config)

        search = request.query_params.get("search")
        if search:
            qs = qs.filter(Q(name__icontains=search) | Q(identifier__icontains=search))

        if lead := request.query_params.get("lead"):
            qs = qs.filter(project_lead_id=lead)

        status_filter = request.query_params.get("status")
        if status_filter == "archived":
            qs = qs.filter(archived_at__isnull=False)
        elif status_filter == "active":
            qs = qs.filter(archived_at__isnull=True).exclude(lifecycle_status=ProjectLifecycleStatus.COMPLETED)
        elif status_filter == "completed":
            qs = qs.filter(lifecycle_status=ProjectLifecycleStatus.COMPLETED, archived_at__isnull=True)
        elif status_filter in ProjectLifecycleStatus.values:
            qs = qs.filter(lifecycle_status=status_filter, archived_at__isnull=True)

        if category := request.query_params.get("category"):
            qs = qs.filter(portfolio_category__iexact=category)
        if department := request.query_params.get("department"):
            qs = qs.filter(portfolio_department__iexact=department)
        if health := request.query_params.get("health"):
            qs = qs  # filtered after health attach below

        created_after = request.query_params.get("created_after")
        created_before = request.query_params.get("created_before")
        if created_after:
            qs = qs.filter(created_at__gte=created_after)
        if created_before:
            qs = qs.filter(created_at__lte=created_before)

        order_by = request.query_params.get("order_by", "-updated_at")
        if order_by not in PORTFOLIO_ORDER_BY:
            order_by = "-updated_at"
        if order_by in ("last_activity", "-last_activity"):
            order_by = "-last_activity_at" if order_by.startswith("-") else "last_activity_at"
        qs = qs.order_by(order_by, "name")

        all_for_summary = list(_attach_health(_portfolio_queryset(slug, health_config), health_config))
        summary = {
            "total": len(all_for_summary),
            "active": sum(
                1
                for p in all_for_summary
                if not p.archived_at and p.lifecycle_status != ProjectLifecycleStatus.COMPLETED
            ),
            "completed": sum(
                1
                for p in all_for_summary
                if p.lifecycle_status == ProjectLifecycleStatus.COMPLETED and not p.archived_at
            ),
            "archived": sum(1 for p in all_for_summary if p.archived_at),
            "planning": sum(1 for p in all_for_summary if p.lifecycle_status == ProjectLifecycleStatus.PLANNING),
            "on_hold": sum(1 for p in all_for_summary if p.lifecycle_status == ProjectLifecycleStatus.ON_HOLD),
            "healthy": sum(1 for p in all_for_summary if p._portfolio_health.get("health_status") == "healthy"),
            "at_risk": sum(1 for p in all_for_summary if p._portfolio_health.get("health_status") == "at_risk"),
            "critical": sum(1 for p in all_for_summary if p._portfolio_health.get("health_status") == "critical"),
            "inactive": sum(1 for p in all_for_summary if p._portfolio_health.get("health_status") == "inactive"),
            "categories": [],
        }
        cat_map = {}
        for p in all_for_summary:
            key = p.portfolio_category or "Uncategorized"
            cat_map[key] = cat_map.get(key, 0) + 1
        summary["categories"] = [
            {"name": k, "count": v} for k, v in sorted(cat_map.items(), key=lambda x: (-x[1], x[0]))
        ]

        if health:
            filtered_ids = {
                p.id
                for p in all_for_summary
                if p._portfolio_health.get("health_status") == health
            }
            qs = qs.filter(id__in=filtered_ids)

        return self.paginate(
            request=request,
            queryset=qs,
            on_results=lambda results: ProjectPortfolioRowSerializer(
                _attach_health(results, health_config), many=True
            ).data,
            max_per_page=50,
            default_per_page=25,
            extra_stats={"summary": ProjectPortfolioSummarySerializer(summary).data},
        )


DESTRUCTIVE_ACTIONS = {"archive", "remove_members"}


class ProjectPortfolioBulkEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def post(self, request, slug):
        project_ids = request.data.get("project_ids") or []
        action = request.data.get("action")
        payload = request.data.get("payload") or {}
        confirm = bool(request.data.get("confirm"))

        if not project_ids or not action:
            return Response({"error": "project_ids and action are required"}, status=status.HTTP_400_BAD_REQUEST)

        if action in DESTRUCTIVE_ACTIONS and not confirm:
            return Response(
                {"error": "confirm=true required for this action"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        projects = list(
            Project.objects.filter(workspace__slug=slug, id__in=project_ids, deleted_at__isnull=True)
        )
        if len(projects) != len(project_ids):
            return Response({"error": "One or more projects not found"}, status=status.HTTP_404_NOT_FOUND)

        workspace = projects[0].workspace

        if action == "assign_lead":
            lead_id = payload.get("project_lead")
            Project.objects.filter(id__in=project_ids).update(project_lead_id=lead_id)
        elif action == "update_status":
            lifecycle_status = payload.get("lifecycle_status")
            if lifecycle_status in ProjectLifecycleStatus.values:
                Project.objects.filter(id__in=project_ids).update(lifecycle_status=lifecycle_status)
        elif action == "update_dates":
            fields = {}
            for key in ("lifecycle_status", "portfolio_category", "portfolio_department", "portfolio_client"):
                if key in payload:
                    fields[key] = payload[key]
            if payload.get("portfolio_priority") is not None:
                fields["portfolio_priority"] = payload["portfolio_priority"]
            if fields:
                Project.objects.filter(id__in=project_ids).update(**fields)
        elif action == "archive":
            Project.objects.filter(id__in=project_ids).update(archived_at=timezone.now())
        elif action == "add_members":
            member_ids = payload.get("member_ids") or []
            for project in projects:
                for member_id in member_ids:
                    ProjectMember.objects.update_or_create(
                        project=project,
                        member_id=member_id,
                        workspace=workspace,
                        defaults={"is_active": True, "role": payload.get("role", 15), "created_by": request.user},
                    )
        elif action == "remove_members":
            member_ids = payload.get("member_ids") or []
            ProjectMember.objects.filter(project_id__in=project_ids, member_id__in=member_ids).update(is_active=False)
        elif action == "export":
            buffer = StringIO()
            writer = csv.writer(buffer)
            writer.writerow(
                [
                    "name",
                    "identifier",
                    "lead",
                    "lifecycle_status",
                    "category",
                    "department",
                    "created_at",
                    "updated_at",
                    "archived_at",
                ]
            )
            for p in projects:
                writer.writerow(
                    [
                        p.name,
                        p.identifier,
                        p.project_lead.email if p.project_lead else "",
                        p.lifecycle_status,
                        p.portfolio_category,
                        p.portfolio_department,
                        p.created_at.isoformat() if p.created_at else "",
                        p.updated_at.isoformat() if p.updated_at else "",
                        p.archived_at.isoformat() if p.archived_at else "",
                    ]
                )
            _record_bulk_audit(workspace, request.user, action, project_ids, payload)
            response = HttpResponse(buffer.getvalue(), content_type="text/csv")
            response["Content-Disposition"] = 'attachment; filename="projects-export.csv"'
            return response
        else:
            return Response({"error": "Unknown action"}, status=status.HTTP_400_BAD_REQUEST)

        _record_bulk_audit(workspace, request.user, action, project_ids, payload)
        ws_cfg = workspace.portfolio_health_config
        refreshed = _attach_health(_portfolio_queryset(slug, ws_cfg).filter(id__in=project_ids), ws_cfg)
        return Response(
            {
                "action": action,
                "project_ids": project_ids,
                "projects": ProjectPortfolioRowSerializer(refreshed, many=True).data,
            },
            status=status.HTTP_200_OK,
        )


class ProjectPortfolioBulkAuditEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def get(self, request, slug):
        events = ProjectBulkAudit.objects.filter(workspace__slug=slug).select_related("actor").order_by(
            "-created_at"
        )
        return self.paginate(
            request=request,
            queryset=events,
            on_results=lambda results: [
                {
                    "id": str(e.id),
                    "action": e.action,
                    "actor_email": e.actor.email if e.actor else None,
                    "project_ids": e.project_ids,
                    "metadata": e.metadata,
                    "created_at": e.created_at,
                }
                for e in results
            ],
            max_per_page=30,
            default_per_page=20,
        )