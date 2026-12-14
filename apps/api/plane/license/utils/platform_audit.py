# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from plane.license.models import PlatformAuditEvent


def record_platform_event(
    *,
    event_type: str,
    actor,
    workspace=None,
    target_user=None,
    metadata=None,
):
    PlatformAuditEvent.objects.create(
        event_type=event_type,
        actor=actor,
        workspace=workspace,
        target_user=target_user,
        metadata=metadata or {},
        created_by=actor,
    )