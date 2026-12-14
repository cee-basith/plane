# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.conf import settings
from django.db import models

from plane.db.models import BaseModel


class PlatformAuditEvent(BaseModel):
    event_type = models.CharField(max_length=128)
    workspace = models.ForeignKey(
        "db.Workspace",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="platform_audit_events",
    )
    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="platform_audit_events",
    )
    target_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="platform_audit_targets",
    )
    metadata = models.JSONField(default=dict, blank=True)

    class Meta:
        db_table = "platform_audit_events"
        ordering = ("-created_at",)
        verbose_name = "Platform Audit Event"
        verbose_name_plural = "Platform Audit Events"