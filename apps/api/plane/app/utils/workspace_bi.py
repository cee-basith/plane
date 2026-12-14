# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from collections import defaultdict
from datetime import datetime, timedelta

from django.db.models import Count
from django.db.models.functions import TruncDate
from django.utils import timezone

from plane.db.models import Issue, IssueActivity, IssueRelation, IssueRelationChoices, Project, WorkspaceMilestone
from plane.db.models.state import StateGroup

DEFAULT_BI_WIDGETS = [
    "project_status",
    "task_status",
    "completed_vs_pending",
    "overdue_tasks",
    "project_health",
    "delivery_trend",
    "recent_activity",
]


def parse_date_range(params, default_days=30):
    end = timezone.now().date()
    start = end - timedelta(days=default_days)
    if params.get("start_date"):
        start = datetime.strptime(params["start_date"], "%Y-%m-%d").date()
    if params.get("end_date"):
        end = datetime.strptime(params["end_date"], "%Y-%m-%d").date()
    if start > end:
        start, end = end, start
    return start, end


def _issues_in_range(qs, start, end):
    return qs.filter(created_at__date__gte=start, created_at__date__lte=end)


def _portfolio_helpers():
    from plane.app.views.project.portfolio import _attach_health, _portfolio_queryset

    return _attach_health, _portfolio_queryset


def workspace_dashboard(slug, user, visible_q, health_config, start, end, layout=None):
    _attach_health, _portfolio_queryset = _portfolio_helpers()
    today = timezone.now().date()
    issues = Issue.issue_objects.filter(visible_q, workspace__slug=slug, archived_at__isnull=True)
    issues_in_range = _issues_in_range(issues, start, end)

    open_groups = [
        StateGroup.BACKLOG.value,
        StateGroup.UNSTARTED.value,
        StateGroup.STARTED.value,
        StateGroup.TRIAGE.value,
    ]
    task_by_state = {
        row["state__group"]: row["c"]
        for row in issues.values("state__group").annotate(c=Count("id"))
        if row["state__group"]
    }
    completed = issues.filter(state__group=StateGroup.COMPLETED.value).count()
    pending = issues.filter(state__group__in=open_groups).count()
    overdue = issues.filter(target_date__lt=today, target_date__isnull=False).exclude(
        state__group=StateGroup.COMPLETED.value
    ).count()

    projects = Project.objects.filter(workspace__slug=slug, deleted_at__isnull=True)
    project_status = {
        "active": projects.filter(archived_at__isnull=True).count(),
        "archived": projects.filter(archived_at__isnull=False).count(),
    }
    lifecycle = defaultdict(int)
    for row in projects.values("lifecycle_status").annotate(c=Count("id")):
        key = row["lifecycle_status"] or "active"
        lifecycle[key] += row["c"]

    portfolio = _attach_health(list(_portfolio_queryset(slug, health_config)[:200]), health_config)
    health_dist = defaultdict(int)
    for p in portfolio:
        health_dist[p._portfolio_health.get("health_status", "healthy")] += 1

    trend_qs = (
        issues.filter(state__group=StateGroup.COMPLETED.value, updated_at__date__gte=start, updated_at__date__lte=end)
        .annotate(day=TruncDate("updated_at"))
        .values("day")
        .annotate(completed=Count("id"))
        .order_by("day")
    )
    delivery_trend = [{"date": str(r["day"]), "completed": r["completed"]} for r in trend_qs]

    activity = (
        IssueActivity.objects.filter(workspace__slug=slug, created_at__date__gte=start, created_at__date__lte=end)
        .select_related("actor", "issue", "issue__project")
        .order_by("-created_at")[:25]
    )
    recent_activity = [
        {
            "id": str(a.id),
            "verb": a.verb,
            "field": a.field,
            "actor": a.actor.email if a.actor else None,
            "issue_id": str(a.issue_id) if a.issue_id else None,
            "project": a.issue.project.identifier if a.issue and a.issue.project else None,
            "created_at": a.created_at,
        }
        for a in activity
    ]

    return {
        "date_range": {"start": str(start), "end": str(end)},
        "widgets": {
            "project_status_distribution": {**project_status, "lifecycle": dict(lifecycle)},
            "task_status_distribution": task_by_state,
            "completed_vs_pending": {"completed": completed, "pending": pending},
            "overdue_tasks": overdue,
            "project_health_overview": dict(health_dist),
            "delivery_trend": delivery_trend,
            "recent_activity": recent_activity,
            "issues_created_in_range": issues_in_range.count(),
        },
        "layout": layout or DEFAULT_BI_WIDGETS,
    }


def project_analytics(slug, project_id, visible_q, health_config, start, end):
    _attach_health, _portfolio_queryset = _portfolio_helpers()
    today = timezone.now().date()
    issues = Issue.issue_objects.filter(
        visible_q, workspace__slug=slug, project_id=project_id, archived_at__isnull=True
    )
    open_groups = [
        StateGroup.BACKLOG.value,
        StateGroup.UNSTARTED.value,
        StateGroup.STARTED.value,
        StateGroup.TRIAGE.value,
    ]
    open_count = issues.filter(state__group__in=open_groups).count()
    completed_count = issues.filter(state__group=StateGroup.COMPLETED.value).count()
    total = open_count + completed_count
    overdue = issues.filter(target_date__lt=today, target_date__isnull=False).exclude(
        state__group=StateGroup.COMPLETED.value
    ).count()
    blocked = IssueRelation.objects.filter(
        workspace__slug=slug, issue__project_id=project_id, relation_type=IssueRelationChoices.BLOCKED_BY
    ).count()

    trend = (
        issues.filter(state__group=StateGroup.COMPLETED.value, updated_at__date__gte=start, updated_at__date__lte=end)
        .annotate(day=TruncDate("updated_at"))
        .values("day")
        .annotate(c=Count("id"))
        .order_by("day")
    )
    milestones = WorkspaceMilestone.objects.filter(workspace__slug=slug, project_id=project_id)
    ms_rows = []
    for m in milestones:
        ids = m.issue_ids or []
        total = len(ids)
        done = (
            Issue.issue_objects.filter(id__in=ids, state__group=StateGroup.COMPLETED.value).count() if ids else 0
        )
        pct = round((done / total) * 100) if total else 0
        ms_rows.append(
            {
                "id": str(m.id),
                "name": m.name,
                "status": m.status,
                "target_date": str(m.target_date) if m.target_date else None,
                "completion_pct": pct,
            }
        )

    project = Project.objects.filter(id=project_id, workspace__slug=slug).first()
    health_row = None
    if project:
        enriched = _attach_health(
            list(_portfolio_queryset(slug, health_config).filter(id=project_id)), health_config
        )
        if enriched:
            p = enriched[0]
            health_row = p._portfolio_health

    prev_start = start - (end - start) - timedelta(days=1)
    prev_end = start - timedelta(days=1)
    prev_completed = issues.filter(
        state__group=StateGroup.COMPLETED.value,
        updated_at__date__gte=prev_start,
        updated_at__date__lte=prev_end,
    ).count()
    cur_completed = issues.filter(
        state__group=StateGroup.COMPLETED.value,
        updated_at__date__gte=start,
        updated_at__date__lte=end,
    ).count()

    return {
        "completion_pct": round((completed_count / total) * 100, 1) if total else 0,
        "open": open_count,
        "completed": completed_count,
        "overdue": overdue,
        "blocked_relations": blocked,
        "completion_trend": [{"date": str(r["day"]), "count": r["c"]} for r in trend],
        "milestones": ms_rows,
        "health": health_row,
        "period_comparison": {"current_completed": cur_completed, "previous_completed": prev_completed},
        "date_range": {"start": str(start), "end": str(end)},
    }


def team_analytics(slug, visible_q, start, end):
    today = timezone.now().date()
    issues = Issue.issue_objects.filter(visible_q, workspace__slug=slug, archived_at__isnull=True)
    open_groups = [
        StateGroup.BACKLOG.value,
        StateGroup.UNSTARTED.value,
        StateGroup.STARTED.value,
        StateGroup.TRIAGE.value,
    ]

    by_user = defaultdict(lambda: {"assigned": 0, "completed": 0, "pending": 0, "overdue": 0})
    for issue in issues.prefetch_related("assignees").iterator(chunk_size=200):
        assignees = list(issue.assignees.all())
        if not assignees:
            continue
        for user in assignees:
            by_user[user.email]["assigned"] += 1
            if issue.state and issue.state.group == StateGroup.COMPLETED.value:
                by_user[user.email]["completed"] += 1
            elif issue.state and issue.state.group in open_groups:
                by_user[user.email]["pending"] += 1
            if issue.target_date and issue.target_date < today and (
                not issue.state or issue.state.group != StateGroup.COMPLETED.value
            ):
                by_user[user.email]["overdue"] += 1

    by_priority = {
        row["priority"]: row["c"] for row in issues.values("priority").annotate(c=Count("id"))
    }

    completed_in_range = issues.filter(
        state__group=StateGroup.COMPLETED.value, updated_at__date__gte=start, updated_at__date__lte=end
    ).count()

    return {
        "by_user": dict(by_user),
        "by_priority": by_priority,
        "completed_in_range": completed_in_range,
        "date_range": {"start": str(start), "end": str(end)},
    }


def cross_project_analytics(slug, visible_q, health_config, params):
    _attach_health, _portfolio_queryset = _portfolio_helpers()
    qs = _portfolio_queryset(slug, health_config)
    if category := params.get("category"):
        qs = qs.filter(portfolio_category__iexact=category)
    if department := params.get("department"):
        qs = qs.filter(portfolio_department__iexact=department)
    if lead := params.get("lead"):
        qs = qs.filter(project_lead_id=lead)
    if status := params.get("status"):
        qs = qs.filter(lifecycle_status=status)

    rows = []
    for p in _attach_health(list(qs[:100]), health_config):
        total = (p.open_issue_count or 0) + (p.completed_issue_count or 0)
        completion_rate = round(((p.completed_issue_count or 0) / total) * 100, 1) if total else 0
        rows.append(
            {
                "id": str(p.id),
                "identifier": p.identifier,
                "name": p.name,
                "lifecycle_status": p.lifecycle_status,
                "health": p._portfolio_health.get("health_status"),
                "open_issues": p.open_issue_count,
                "overdue_issues": p.overdue_issue_count,
                "blocked_issues": p.blocked_issue_count,
                "completion_rate": completion_rate,
                "category": p.portfolio_category,
                "department": p.portfolio_department,
            }
        )
    rows.sort(key=lambda x: (-x["overdue_issues"], -x["blocked_issues"]))
    return {"projects": rows, "count": len(rows)}


def run_custom_report(slug, visible_q, definition):
    entity = definition.get("entity", "issues")
    group_by = definition.get("group_by")
    order_by = definition.get("order_by", "-updated_at")
    filters = definition.get("filters") or {}

    if entity == "projects":
        hc = filters.get("health_config")
        data = cross_project_analytics(slug, visible_q, hc, filters).get("projects", [])
        if order_by.lstrip("-") in data[0] if data else {}:
            reverse = order_by.startswith("-")
            key = order_by.lstrip("-")
            data.sort(key=lambda x: x.get(key) or 0, reverse=reverse)
        return data

    qs = Issue.issue_objects.filter(visible_q, workspace__slug=slug, archived_at__isnull=True)
    if pid := filters.get("project"):
        qs = qs.filter(project_id=pid)
    if priority := filters.get("priority"):
        qs = qs.filter(priority=priority)
    if state_group := filters.get("state_group"):
        qs = qs.filter(state__group=state_group)

    rows = []
    for issue in qs.select_related("project", "state").prefetch_related("assignees")[:500]:
        rows.append(
            {
                "project": issue.project.identifier,
                "sequence": issue.sequence_id,
                "name": issue.name,
                "priority": issue.priority,
                "state": issue.state.name if issue.state else "",
                "state_group": issue.state.group if issue.state else "",
                "target_date": str(issue.target_date) if issue.target_date else "",
                "assignees": ",".join(u.email for u in issue.assignees.all()),
                "updated_at": issue.updated_at.isoformat(),
            }
        )

    if group_by:
        grouped = defaultdict(list)
        for row in rows:
            grouped[row.get(group_by, "unknown")].append(row)
        return {"grouped": {k: v for k, v in grouped.items()}}

    return rows