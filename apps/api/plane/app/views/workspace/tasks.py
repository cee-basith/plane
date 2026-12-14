# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

import csv
from collections import defaultdict
from io import StringIO

from django.db.models import Count, Q
from django.http import HttpResponse
from django.utils import timezone
from rest_framework import status
from rest_framework.response import Response

from plane.app.permissions import ROLE, WorkspaceEntityPermission, WorkspaceViewerPermission, allow_permission
from plane.app.serializers.workspace_tasks import (
    WorkspaceAutomationRuleSerializer,
    WorkspaceMilestoneSerializer,
    WorkspaceTaskRowSerializer,
)
from plane.app.utils.workspace_task_bulk import apply_issue_bulk_properties
from plane.app.views.base import BaseAPIView
from plane.app.views.workspace.user import _visible_issues_q
from plane.db.models import (
    Issue,
    IssueRelation,
    IssueRelationChoices,
    Workspace,
    WorkspaceAutomationRule,
    WorkspaceAutomationRun,
    WorkspaceMilestone,
    WorkspaceTaskBulkAudit,
    WorkspaceTaskEscalationEvent,
)
from plane.db.models.state import StateGroup
from plane.utils.filters import IssueFilterSet
from plane.utils.issue_filters import issue_filters
from plane.utils.order_queryset import order_issue_queryset

DESTRUCTIVE_BULK = {"archive", "delete_labels"}


def _task_queryset(user, slug):
    qs = (
        Issue.issue_objects.filter(_visible_issues_q(user), workspace__slug=slug, archived_at__isnull=True)
        .select_related("project", "state")
        .prefetch_related("assignees", "labels")
        .annotate(
            blocked_by_count=Count(
                "issue_relation",
                filter=Q(issue_relation__relation_type=IssueRelationChoices.BLOCKED_BY),
                distinct=True,
            )
        )
    )
    return qs


def _record_bulk(workspace, actor, action, issue_ids, metadata=None):
    WorkspaceTaskBulkAudit.objects.create(
        workspace=workspace,
        actor=actor,
        action=action,
        issue_ids=issue_ids,
        metadata=metadata or {},
        created_by=actor,
    )


class WorkspaceTasksEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        qs = _task_queryset(request.user, slug)
        qs = IssueFilterSet(request.query_params, queryset=qs, request=request).qs
        qs = qs.filter(**issue_filters(request.query_params, "GET"))
        if project_id := request.query_params.get("project"):
            qs = qs.filter(project_id=project_id)
        if search := request.query_params.get("search"):
            qs = qs.filter(Q(name__icontains=search) | Q(sequence_id__icontains=search))
        order_by = request.GET.get("order_by", "-updated_at")
        qs, _ = order_issue_queryset(issue_queryset=qs, order_by_param=order_by)
        return self.paginate(
            request=request,
            queryset=qs,
            on_results=lambda r: WorkspaceTaskRowSerializer(r, many=True).data,
            max_per_page=50,
            default_per_page=30,
        )


class WorkspaceTasksBulkEndpoint(BaseAPIView):
    permission_classes = [WorkspaceEntityPermission]

    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def post(self, request, slug):
        issue_ids = request.data.get("issue_ids") or []
        action = request.data.get("action", "update_properties")
        properties = request.data.get("properties") or request.data.get("payload") or {}
        confirm = bool(request.data.get("confirm"))

        if not issue_ids:
            return Response({"error": "issue_ids required"}, status=status.HTTP_400_BAD_REQUEST)
        if action in DESTRUCTIVE_BULK and not confirm:
            return Response({"error": "confirm=true required"}, status=status.HTTP_400_BAD_REQUEST)

        workspace = Workspace.objects.get(slug=slug)
        issues = list(
            _task_queryset(request.user, slug).filter(id__in=issue_ids)
        )
        if len(issues) != len(issue_ids):
            return Response({"error": "Some issues not found or not accessible"}, status=status.HTTP_404_NOT_FOUND)

        if action == "export":
            buffer = StringIO()
            writer = csv.writer(buffer)
            writer.writerow(["project", "sequence", "name", "priority", "state", "target_date", "assignees"])
            for issue in issues:
                writer.writerow(
                    [
                        issue.project.identifier,
                        issue.sequence_id,
                        issue.name,
                        issue.priority,
                        issue.state.name if issue.state else "",
                        issue.target_date,
                        ",".join(str(a.id) for a in issue.assignees.all()),
                    ]
                )
            _record_bulk(workspace, request.user, action, issue_ids, properties)
            resp = HttpResponse(buffer.getvalue(), content_type="text/csv")
            resp["Content-Disposition"] = 'attachment; filename="workspace-tasks.csv"'
            return resp

        props = dict(properties)
        if action == "archive":
            props["archive"] = True
        for issue in issues:
            apply_issue_bulk_properties(issue, props, request.user)

        _record_bulk(workspace, request.user, action, issue_ids, properties)
        return Response({"updated": len(issues)}, status=status.HTTP_200_OK)


class WorkspaceTasksBulkAuditEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        events = WorkspaceTaskBulkAudit.objects.filter(workspace__slug=slug).select_related("actor")
        return self.paginate(
            request=request,
            queryset=events.order_by("-created_at"),
            on_results=lambda r: [
                {
                    "id": str(e.id),
                    "action": e.action,
                    "actor_email": e.actor.email if e.actor else None,
                    "issue_ids": e.issue_ids,
                    "metadata": e.metadata,
                    "created_at": e.created_at,
                }
                for e in r
            ],
            max_per_page=30,
            default_per_page=20,
        )


class WorkspaceTasksDependenciesEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        visible = _task_queryset(request.user, slug).values_list("id", flat=True)
        relations = (
            IssueRelation.objects.filter(workspace__slug=slug, issue_id__in=visible)
            .select_related("issue", "related_issue", "issue__project", "related_issue__project")
            .order_by("-created_at")[:100]
        )
        rows = [
            {
                "id": str(r.id),
                "relation_type": r.relation_type,
                "issue_id": str(r.issue_id),
                "issue_name": r.issue.name,
                "project": r.issue.project.identifier,
                "related_issue_id": str(r.related_issue_id),
                "related_name": r.related_issue.name,
            }
            for r in relations
        ]
        blocked = [x for x in rows if x["relation_type"] == IssueRelationChoices.BLOCKED_BY]
        return Response({"relations": rows, "blocked_count": len(blocked)})


class WorkspaceMilestoneEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        ms = WorkspaceMilestone.objects.filter(workspace__slug=slug).select_related("project")
        return Response(WorkspaceMilestoneSerializer(ms, many=True).data)

    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def post(self, request, slug):
        workspace = Workspace.objects.get(slug=slug)
        data = {**request.data, "workspace": workspace.id}
        ser = WorkspaceMilestoneSerializer(data=data)
        ser.is_valid(raise_exception=True)
        ser.save(workspace=workspace, created_by=request.user)
        return Response(ser.data, status=status.HTTP_201_CREATED)


class WorkspaceMilestoneDetailEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def patch(self, request, slug, milestone_id):
        ms = WorkspaceMilestone.objects.filter(workspace__slug=slug, pk=milestone_id).first()
        if not ms:
            return Response(status=status.HTTP_404_NOT_FOUND)
        ser = WorkspaceMilestoneSerializer(ms, data=request.data, partial=True)
        ser.is_valid(raise_exception=True)
        ser.save(updated_by=request.user)
        return Response(ser.data)


class WorkspaceAutomationRuleEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        rules = WorkspaceAutomationRule.objects.filter(workspace__slug=slug)
        if pid := request.query_params.get("project"):
            rules = rules.filter(Q(project_id=pid) | Q(project__isnull=True))
        return Response(WorkspaceAutomationRuleSerializer(rules, many=True).data)

    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def post(self, request, slug):
        workspace = Workspace.objects.get(slug=slug)
        ser = WorkspaceAutomationRuleSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        ser.save(workspace=workspace, created_by=request.user)
        return Response(ser.data, status=status.HTTP_201_CREATED)


class WorkspaceAutomationRuleDetailEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN, ROLE.MEMBER], level="WORKSPACE")
    def patch(self, request, slug, rule_id):
        rule = WorkspaceAutomationRule.objects.filter(workspace__slug=slug, pk=rule_id).first()
        if not rule:
            return Response(status=status.HTTP_404_NOT_FOUND)
        ser = WorkspaceAutomationRuleSerializer(rule, data=request.data, partial=True)
        ser.is_valid(raise_exception=True)
        ser.save(updated_by=request.user)
        return Response(ser.data)

    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def delete(self, request, slug, rule_id):
        WorkspaceAutomationRule.objects.filter(workspace__slug=slug, pk=rule_id).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class WorkspaceAutomationRunsEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        runs = WorkspaceAutomationRun.objects.filter(rule__workspace__slug=slug).select_related("rule", "issue")[:50]
        return Response(
            [
                {
                    "id": str(r.id),
                    "rule_name": r.rule.name,
                    "issue_id": str(r.issue_id) if r.issue_id else None,
                    "status": r.status,
                    "message": r.message,
                    "created_at": r.created_at,
                }
                for r in runs
            ]
        )


class WorkspaceTaskNotificationConfigEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def get(self, request, slug):
        ws = Workspace.objects.get(slug=slug)
        default = {
            "assignment": True,
            "due_reminder_days": 1,
            "overdue": True,
            "blocked": True,
        }
        return Response({**default, **(ws.task_notification_config or {})})

    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def patch(self, request, slug):
        ws = Workspace.objects.get(slug=slug)
        cfg = {**(ws.task_notification_config or {}), **request.data}
        ws.task_notification_config = cfg
        ws.save(update_fields=["task_notification_config", "updated_at"])
        return Response(cfg)


class WorkspaceTaskEscalationConfigEndpoint(BaseAPIView):
    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def get(self, request, slug):
        ws = Workspace.objects.get(slug=slug)
        default = {
            "lead_escalate_days": 3,
            "admin_escalate_days": 7,
            "critical_priority": "urgent",
        }
        return Response({**default, **(ws.task_escalation_config or {})})

    @allow_permission(allowed_roles=[ROLE.ADMIN], level="WORKSPACE")
    def patch(self, request, slug):
        ws = Workspace.objects.get(slug=slug)
        cfg = {**(ws.task_escalation_config or {}), **request.data}
        ws.task_escalation_config = cfg
        ws.save(update_fields=["task_escalation_config", "updated_at"])
        return Response(cfg)


class WorkspaceTaskEscalationHistoryEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        events = WorkspaceTaskEscalationEvent.objects.filter(workspace__slug=slug).select_related(
            "issue", "notified_user"
        )[:50]
        return Response(
            [
                {
                    "id": str(e.id),
                    "issue_id": str(e.issue_id),
                    "level": e.level,
                    "notified_email": e.notified_user.email if e.notified_user else None,
                    "message": e.message,
                    "created_at": e.created_at,
                }
                for e in events
            ]
        )


class WorkspaceTasksReportEndpoint(BaseAPIView):
    permission_classes = [WorkspaceViewerPermission]

    def get(self, request, slug):
        qs = _task_queryset(request.user, slug)
        today = timezone.now().date()
        total_open = qs.count()
        completed = qs.filter(state__group=StateGroup.COMPLETED.value).count()
        overdue = qs.filter(target_date__lt=today, target_date__isnull=False).exclude(
            state__group=StateGroup.COMPLETED.value
        ).count()

        by_project = {
            row["project__identifier"]: row["c"]
            for row in qs.values("project__identifier").annotate(c=Count("id"))
        }

        by_assignee = defaultdict(int)
        for issue in qs.prefetch_related("assignees")[:500]:
            for a in issue.assignees.all():
                by_assignee[a.email] += 1

        return Response(
            {
                "open": total_open,
                "completed": completed,
                "overdue": overdue,
                "by_project": dict(by_project),
                "by_assignee": dict(by_assignee),
            }
        )