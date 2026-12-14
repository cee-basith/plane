# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from rest_framework import serializers

from plane.db.models import Project, User, Workspace, WorkspaceMember
from plane.license.api.serializers.user import UserLiteSerializer
from plane.license.models import PlatformAuditEvent


class PlatformWorkspaceRowSerializer(serializers.ModelSerializer):
    owner = UserLiteSerializer(read_only=True)
    total_projects = serializers.IntegerField(read_only=True, required=False)
    total_members = serializers.IntegerField(read_only=True, required=False)
    status = serializers.SerializerMethodField()

    def get_status(self, obj):
        if getattr(obj, "is_suspended", False):
            return "suspended"
        return "active"

    class Meta:
        model = Workspace
        fields = (
            "id",
            "name",
            "slug",
            "owner",
            "total_projects",
            "total_members",
            "is_suspended",
            "status",
            "created_at",
            "updated_at",
        )


class PlatformProjectRowSerializer(serializers.ModelSerializer):
    workspace_slug = serializers.CharField(source="workspace.slug", read_only=True)
    workspace_name = serializers.CharField(source="workspace.name", read_only=True)
    lead = UserLiteSerializer(source="project_lead", read_only=True)
    status = serializers.SerializerMethodField()

    def get_status(self, obj):
        return "archived" if obj.archived_at else "active"

    class Meta:
        model = Project
        fields = (
            "id",
            "name",
            "identifier",
            "workspace_slug",
            "workspace_name",
            "lead",
            "status",
            "archived_at",
            "created_at",
            "updated_at",
        )


class PlatformUserRowSerializer(serializers.ModelSerializer):
    workspaces = serializers.SerializerMethodField()
    last_login = serializers.DateTimeField(source="last_login_time", read_only=True)

    class Meta:
        model = User
        fields = (
            "id",
            "email",
            "display_name",
            "first_name",
            "last_name",
            "is_active",
            "is_email_verified",
            "last_login",
            "created_at",
            "workspaces",
        )

    def get_workspaces(self, obj):
        memberships = (
            WorkspaceMember.objects.filter(member=obj, is_active=True)
            .select_related("workspace")
            .order_by("workspace__name")
        )
        return [
            {"id": str(m.workspace_id), "name": m.workspace.name, "slug": m.workspace.slug, "role": m.role}
            for m in memberships
        ]


class PlatformUserDetailSerializer(PlatformUserRowSerializer):
    project_slugs = serializers.SerializerMethodField()

    class Meta(PlatformUserRowSerializer.Meta):
        fields = PlatformUserRowSerializer.Meta.fields + ("project_slugs",)

    def get_project_slugs(self, obj):
        from plane.db.models import ProjectMember

        return list(
            ProjectMember.objects.filter(member=obj, is_active=True)
            .select_related("project", "project__workspace")
            .values_list("project__workspace__slug", "project__identifier")
        )


class PlatformAuditEventSerializer(serializers.ModelSerializer):
    workspace_name = serializers.CharField(source="workspace.name", read_only=True, default=None)
    workspace_slug = serializers.CharField(source="workspace.slug", read_only=True, default=None)
    actor_email = serializers.CharField(source="actor.email", read_only=True, default=None)

    class Meta:
        model = PlatformAuditEvent
        fields = (
            "id",
            "event_type",
            "workspace_name",
            "workspace_slug",
            "actor_email",
            "metadata",
            "created_at",
        )