# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from rest_framework import serializers

from plane.db.models import WorkspaceCustomReport, WorkspaceScheduledReport


class WorkspaceCustomReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkspaceCustomReport
        fields = ("id", "workspace", "name", "definition", "is_shared", "created_at", "updated_at")
        read_only_fields = ("workspace", "created_at", "updated_at")


class WorkspaceScheduledReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = WorkspaceScheduledReport
        fields = (
            "id",
            "workspace",
            "report",
            "name",
            "schedule",
            "day_of_week",
            "hour_utc",
            "recipient_ids",
            "report_format",
            "enabled",
            "last_run_at",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("workspace", "last_run_at", "created_at", "updated_at")