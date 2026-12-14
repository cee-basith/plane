# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from rest_framework import serializers

from plane.app.serializers.user import UserLiteSerializer
from plane.db.models import Project, ProjectLifecycleStatus


class ProjectPortfolioRowSerializer(serializers.ModelSerializer):
    project_lead_detail = UserLiteSerializer(source="project_lead", read_only=True)
    last_activity_at = serializers.DateTimeField(read_only=True)
    open_issue_count = serializers.IntegerField(read_only=True)
    completed_issue_count = serializers.IntegerField(read_only=True)
    overdue_issue_count = serializers.IntegerField(read_only=True)
    blocked_issue_count = serializers.IntegerField(read_only=True)
    member_count = serializers.IntegerField(read_only=True)
    status = serializers.SerializerMethodField()
    health_status = serializers.SerializerMethodField()
    days_since_last_activity = serializers.SerializerMethodField()
    overdue_task_percentage = serializers.SerializerMethodField()
    progress_percentage = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = (
            "id",
            "name",
            "identifier",
            "created_at",
            "updated_at",
            "archived_at",
            "lifecycle_status",
            "portfolio_category",
            "portfolio_department",
            "portfolio_client",
            "portfolio_priority",
            "portfolio_metadata",
            "project_lead",
            "project_lead_detail",
            "last_activity_at",
            "open_issue_count",
            "completed_issue_count",
            "overdue_issue_count",
            "blocked_issue_count",
            "member_count",
            "status",
            "health_status",
            "days_since_last_activity",
            "overdue_task_percentage",
            "progress_percentage",
        )

    def get_status(self, obj):
        if obj.archived_at:
            return "archived"
        if obj.lifecycle_status == ProjectLifecycleStatus.COMPLETED:
            return "completed"
        return obj.lifecycle_status or "active"

    def _health(self, obj):
        return getattr(obj, "_portfolio_health", {})

    def get_health_status(self, obj):
        return self._health(obj).get("health_status", "healthy")

    def get_days_since_last_activity(self, obj):
        return self._health(obj).get("days_since_last_activity")

    def get_overdue_task_percentage(self, obj):
        return self._health(obj).get("overdue_task_percentage", 0)

    def get_progress_percentage(self, obj):
        return getattr(obj, "_progress_percentage", 0)


class ProjectPortfolioSummarySerializer(serializers.Serializer):
    total = serializers.IntegerField()
    active = serializers.IntegerField()
    completed = serializers.IntegerField()
    archived = serializers.IntegerField()
    planning = serializers.IntegerField()
    on_hold = serializers.IntegerField()
    healthy = serializers.IntegerField()
    at_risk = serializers.IntegerField()
    critical = serializers.IntegerField()
    inactive = serializers.IntegerField()
    categories = serializers.ListField()