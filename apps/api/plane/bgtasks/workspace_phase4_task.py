# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

import json
import logging

from celery import shared_task
from django.conf import settings
from django.core.mail import EmailMultiAlternatives, get_connection
from django.utils import timezone

from plane.app.permissions import ROLE
from plane.app.utils.workspace_bi import run_custom_report
from plane.app.views.workspace.user import _visible_issues_q
from plane.db.models import User, WorkspaceMember, WorkspaceScheduledReport, WorkspaceScheduledReportDelivery

logger = logging.getLogger(__name__)


def _should_run(schedule, now):
    if schedule.schedule == WorkspaceScheduledReport.Schedule.DAILY:
        return now.hour == schedule.hour_utc
    if schedule.schedule == WorkspaceScheduledReport.Schedule.WEEKLY:
        return now.weekday() == (schedule.day_of_week or 0) and now.hour == schedule.hour_utc
    if schedule.schedule == WorkspaceScheduledReport.Schedule.MONTHLY:
        return now.day == 1 and now.hour == schedule.hour_utc
    return False


def _actor_for_workspace(workspace):
    member = (
        WorkspaceMember.objects.filter(
            workspace=workspace, is_active=True, role=ROLE.ADMIN.value, member__is_bot=False
        )
        .select_related("member")
        .first()
    )
    if member:
        return member.member
    return workspace.owner


@shared_task
def run_workspace_scheduled_reports():
    now = timezone.now()
    for item in WorkspaceScheduledReport.objects.filter(enabled=True).select_related("workspace", "report"):
        if not _should_run(item, now):
            continue
        if item.last_run_at and (now - item.last_run_at).total_seconds() < 3600:
            continue
        try:
            definition = item.report.definition if item.report else {"entity": "projects", "filters": {}}
            actor = _actor_for_workspace(item.workspace)
            rows = run_custom_report(item.workspace.slug, _visible_issues_q(actor), definition)
            recipients = list(User.objects.filter(id__in=item.recipient_ids or [], is_active=True))
            body = json.dumps(rows, indent=2, default=str)[:50000]
            if recipients and getattr(settings, "EMAIL_HOST", None):
                connection = get_connection()
                for user in recipients:
                    msg = EmailMultiAlternatives(
                        subject=f"[Plane] {item.name}",
                        body=body,
                        from_email=settings.DEFAULT_FROM_EMAIL,
                        to=[user.email],
                        connection=connection,
                    )
                    msg.send()
            WorkspaceScheduledReportDelivery.objects.create(
                scheduled_report=item,
                status="sent",
                message="delivered",
                recipient_count=len(recipients),
                created_by_id=item.created_by_id,
            )
            item.last_run_at = now
            item.save(update_fields=["last_run_at", "updated_at"])
        except Exception as exc:
            logger.exception("scheduled report failed")
            WorkspaceScheduledReportDelivery.objects.create(
                scheduled_report=item,
                status="error",
                message=str(exc),
                recipient_count=0,
                created_by_id=item.created_by_id,
            )