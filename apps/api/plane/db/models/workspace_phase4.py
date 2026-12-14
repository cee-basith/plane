# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.conf import settings
from django.db import models

from .base import BaseModel


class WorkspaceCustomReport(BaseModel):
    workspace = models.ForeignKey("db.WorkSpace", on_delete=models.CASCADE, related_name="custom_reports")
    name = models.CharField(max_length=255)
    definition = models.JSONField(default=dict)
    is_shared = models.BooleanField(default=False)

    class Meta:
        ordering = ("name",)


class WorkspaceScheduledReport(BaseModel):
    class Schedule(models.TextChoices):
        DAILY = "daily"
        WEEKLY = "weekly"
        MONTHLY = "monthly"

    class ReportFormat(models.TextChoices):
        CSV = "csv"
        EXCEL = "excel"
        PDF = "pdf"

    workspace = models.ForeignKey("db.WorkSpace", on_delete=models.CASCADE, related_name="scheduled_reports")
    report = models.ForeignKey(
        WorkspaceCustomReport,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="schedules",
    )
    name = models.CharField(max_length=255)
    schedule = models.CharField(max_length=16, choices=Schedule.choices, default=Schedule.WEEKLY)
    day_of_week = models.PositiveSmallIntegerField(null=True, blank=True)
    hour_utc = models.PositiveSmallIntegerField(default=8)
    recipient_ids = models.JSONField(default=list)
    report_format = models.CharField(max_length=16, choices=ReportFormat.choices, default=ReportFormat.CSV)
    enabled = models.BooleanField(default=True)
    last_run_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ("name",)


class WorkspaceScheduledReportDelivery(BaseModel):
    scheduled_report = models.ForeignKey(
        WorkspaceScheduledReport,
        on_delete=models.CASCADE,
        related_name="deliveries",
    )
    status = models.CharField(max_length=32, default="sent")
    message = models.TextField(blank=True)
    recipient_count = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ("-created_at",)