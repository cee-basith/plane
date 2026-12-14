# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

import logging

from celery import shared_task
from django.utils import timezone

from plane.app.utils.workspace_task_bulk import apply_issue_bulk_properties
from plane.db.models import (
    Issue,
    ProjectMember,
    Workspace,
    WorkspaceAutomationRule,
    WorkspaceAutomationRun,
    WorkspaceTaskEscalationEvent,
)
from plane.db.models.state import StateGroup

logger = logging.getLogger(__name__)


def _run_actions(rule, issue):
    for action in rule.actions or []:
        atype = action.get("type")
        if atype == "assign" and action.get("user_id"):
            issue.assignees.set([action["user_id"]])
        elif atype == "set_field":
            field = action.get("field")
            if field == "priority":
                apply_issue_bulk_properties(issue, {"priority": action.get("value")}, actor=None)
            elif field == "state_id":
                apply_issue_bulk_properties(issue, {"state_id": action.get("value")}, actor=None)
        elif atype == "notify" and action.get("user_id"):
            WorkspaceTaskEscalationEvent.objects.create(
                workspace=issue.workspace,
                issue=issue,
                level=0,
                notified_user_id=action["user_id"],
                message=f"Automation: {rule.name}",
            )


@shared_task
def run_workspace_automation_rules():
    today = timezone.now().date()
    for rule in WorkspaceAutomationRule.objects.filter(enabled=True).select_related("workspace", "project"):
        qs = Issue.issue_objects.filter(workspace=rule.workspace, archived_at__isnull=True)
        if rule.project_id:
            qs = qs.filter(project_id=rule.project_id)
        if rule.trigger == WorkspaceAutomationRule.Trigger.OVERDUE:
            qs = qs.filter(target_date__lt=today).exclude(state__group=StateGroup.COMPLETED.value)
        elif rule.trigger == WorkspaceAutomationRule.Trigger.STATE_CHANGE:
            sg = rule.conditions.get("state_group")
            if sg:
                qs = qs.filter(state__group=sg)
        elif rule.trigger == WorkspaceAutomationRule.Trigger.PRIORITY_CHANGE:
            pr = rule.conditions.get("priority")
            if pr:
                qs = qs.filter(priority=pr)
        else:
            continue

        for issue in qs[:200]:
            try:
                _run_actions(rule, issue)
                WorkspaceAutomationRun.objects.create(
                    rule=rule,
                    issue=issue,
                    status="success",
                    message="executed",
                )
            except Exception as exc:
                logger.exception("automation failed")
                WorkspaceAutomationRun.objects.create(
                    rule=rule,
                    issue=issue,
                    status="error",
                    message=str(exc),
                )


@shared_task
def run_workspace_task_escalations():
    today = timezone.now().date()
    for ws in Workspace.objects.filter(deleted_at__isnull=True):
        cfg = ws.task_escalation_config or {}
        lead_days = int(cfg.get("lead_escalate_days", 3))
        admin_days = int(cfg.get("admin_escalate_days", 7))
        overdue = Issue.issue_objects.filter(
            workspace=ws,
            archived_at__isnull=True,
            target_date__lt=today,
        ).exclude(state__group=StateGroup.COMPLETED.value)

        for issue in overdue.select_related("project")[:300]:
            days_over = (today - issue.target_date).days
            for assignee in issue.assignees.all():
                WorkspaceTaskEscalationEvent.objects.create(
                    workspace=ws,
                    issue=issue,
                    level=1,
                    notified_user=assignee,
                    message="Task overdue",
                )
            if days_over >= lead_days and issue.project.project_lead_id:
                WorkspaceTaskEscalationEvent.objects.create(
                    workspace=ws,
                    issue=issue,
                    level=2,
                    notified_user=issue.project.project_lead,
                    message="Escalated to project lead",
                )
            if days_over >= admin_days:
                admin = (
                    ProjectMember.objects.filter(
                        project=issue.project, role=20, is_active=True, member__is_bot=False
                    )
                    .select_related("member")
                    .first()
                )
                if admin:
                    WorkspaceTaskEscalationEvent.objects.create(
                        workspace=ws,
                        issue=issue,
                        level=3,
                        notified_user=admin.member,
                        message="Escalated to admin",
                    )