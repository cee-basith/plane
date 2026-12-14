# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.conf import settings
from django.db import models

from .base import BaseModel


class WorkspaceTaskBulkAudit(BaseModel):
    workspace = models.ForeignKey("db.WorkSpace", on_delete=models.CASCADE, related_name="task_bulk_audits")
    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="workspace_task_bulk_audits",
    )
    action = models.CharField(max_length=64)
    issue_ids = models.JSONField(default=list)
    metadata = models.JSONField(default=dict)

    class Meta:
        ordering = ("-created_at",)


class WorkspaceAutomationRule(BaseModel):
    class Trigger(models.TextChoices):
        STATE_CHANGE = "state_change"
        PRIORITY_CHANGE = "priority_change"
        OVERDUE = "overdue"
        CRON = "cron"
        CREATED = "created"

    workspace = models.ForeignKey("db.WorkSpace", on_delete=models.CASCADE, related_name="automation_rules")
    project = models.ForeignKey(
        "db.Project",
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="automation_rules",
    )
    name = models.CharField(max_length=255)
    enabled = models.BooleanField(default=True)
    trigger = models.CharField(max_length=32, choices=Trigger.choices)
    conditions = models.JSONField(default=dict)
    actions = models.JSONField(default=list)

    class Meta:
        ordering = ("name",)


class WorkspaceAutomationRun(BaseModel):
    rule = models.ForeignKey(WorkspaceAutomationRule, on_delete=models.CASCADE, related_name="runs")
    issue = models.ForeignKey("db.Issue", on_delete=models.SET_NULL, null=True, blank=True)
    status = models.CharField(max_length=32, default="success")
    message = models.TextField(blank=True)
    metadata = models.JSONField(default=dict)

    class Meta:
        ordering = ("-created_at",)


class WorkspaceMilestone(BaseModel):
    class Status(models.TextChoices):
        PLANNED = "planned"
        IN_PROGRESS = "in_progress"
        COMPLETED = "completed"

    workspace = models.ForeignKey("db.WorkSpace", on_delete=models.CASCADE, related_name="milestones")
    project = models.ForeignKey("db.Project", on_delete=models.CASCADE, related_name="milestones")
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True, default="")
    target_date = models.DateField(null=True, blank=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PLANNED)
    issue_ids = models.JSONField(default=list, blank=True)

    class Meta:
        ordering = ("target_date", "name")


class WorkspaceTaskEscalationEvent(BaseModel):
    workspace = models.ForeignKey("db.WorkSpace", on_delete=models.CASCADE, related_name="escalation_events")
    issue = models.ForeignKey("db.Issue", on_delete=models.CASCADE)
    level = models.PositiveSmallIntegerField(default=1)
    notified_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="task_escalations_received",
    )
    message = models.TextField(blank=True)

    class Meta:
        ordering = ("-created_at",)