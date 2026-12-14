# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from rest_framework import serializers

from plane.db.models import Issue, WorkspaceAutomationRule, WorkspaceMilestone


class WorkspaceTaskRowSerializer(serializers.ModelSerializer):
    project_identifier = serializers.CharField(source="project.identifier", read_only=True)
    project_name = serializers.CharField(source="project.name", read_only=True)
    state_name = serializers.CharField(source="state.name", read_only=True)
    assignee_ids = serializers.SerializerMethodField()
    label_ids = serializers.SerializerMethodField()
    blocked_by_count = serializers.IntegerField(read_only=True, required=False)
    is_overdue = serializers.SerializerMethodField()

    class Meta:
        model = Issue
        fields = (
            "id",
            "name",
            "sequence_id",
            "project_id",
            "project_identifier",
            "project_name",
            "state_id",
            "state_name",
            "priority",
            "start_date",
            "target_date",
            "created_at",
            "updated_at",
            "archived_at",
            "assignee_ids",
            "label_ids",
            "blocked_by_count",
            "is_overdue",
        )

    def get_assignee_ids(self, obj):
        return list(obj.assignees.values_list("id", flat=True))

    def get_label_ids(self, obj):
        return list(obj.labels.values_list("id", flat=True))

    def get_is_overdue(self, obj):
        from django.utils import timezone

        if not obj.target_date or obj.archived_at:
            return False
        return obj.target_date < timezone.now().date()


class WorkspaceAutomationRuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkspaceAutomationRule
        fields = (
            "id",
            "workspace",
            "project",
            "name",
            "enabled",
            "trigger",
            "conditions",
            "actions",
            "created_at",
            "updated_at",
        )
        read_only_fields = ["workspace", "created_at", "updated_at"]


class WorkspaceMilestoneSerializer(serializers.ModelSerializer):
    completion_pct = serializers.SerializerMethodField()

    class Meta:
        model = WorkspaceMilestone
        fields = (
            "id",
            "workspace",
            "project",
            "name",
            "description",
            "target_date",
            "status",
            "issue_ids",
            "completion_pct",
            "created_at",
            "updated_at",
        )
        read_only_fields = ["workspace", "created_at", "updated_at"]

    def get_completion_pct(self, obj):
        from plane.db.models.state import StateGroup

        if not obj.issue_ids:
            return 0
        total = len(obj.issue_ids)
        done = Issue.issue_objects.filter(id__in=obj.issue_ids, state__group=StateGroup.COMPLETED.value).count()
        return round((done / total) * 100) if total else 0