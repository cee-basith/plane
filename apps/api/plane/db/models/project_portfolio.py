# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.conf import settings
from django.db import models

from .base import BaseModel


class ProjectBulkAudit(BaseModel):
    workspace = models.ForeignKey("db.WorkSpace", on_delete=models.CASCADE, related_name="project_bulk_audits")
    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        related_name="project_bulk_audits",
    )
    action = models.CharField(max_length=64)
    project_ids = models.JSONField(default=list)
    metadata = models.JSONField(default=dict)

    class Meta:
        ordering = ("-created_at",)
        verbose_name = "Project Bulk Audit"
        verbose_name_plural = "Project Bulk Audits"