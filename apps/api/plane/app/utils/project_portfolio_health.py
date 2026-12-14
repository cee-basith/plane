# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.utils import timezone

DEFAULT_PORTFOLIO_HEALTH_CONFIG = {
    "inactive_days": 30,
    "at_risk_days": 7,
    "critical_days": 14,
    "at_risk_overdue_pct": 25,
    "critical_overdue_pct": 50,
    "blocked_label": "Blocked",
}


def merge_health_config(raw: dict | None) -> dict:
    merged = {**DEFAULT_PORTFOLIO_HEALTH_CONFIG}
    if raw:
        merged.update({k: raw[k] for k in DEFAULT_PORTFOLIO_HEALTH_CONFIG if k in raw})
    return merged


def compute_project_health(
    *,
    archived_at,
    last_activity_at,
    open_issue_count: int,
    overdue_issue_count: int,
    blocked_issue_count: int,
    config: dict | None = None,
) -> dict:
    cfg = merge_health_config(config)
    inactive_days = int(cfg["inactive_days"])
    at_risk_days = int(cfg["at_risk_days"])
    critical_days = int(cfg["critical_days"])
    at_risk_pct = float(cfg["at_risk_overdue_pct"])
    critical_pct = float(cfg["critical_overdue_pct"])

    now = timezone.now()
    if archived_at:
        return {
            "health_status": "archived",
            "days_since_last_activity": None,
            "overdue_task_percentage": 0,
            "blocked_task_count": blocked_issue_count,
            "progress_percentage": 100,
        }

    last_activity = last_activity_at or now
    days_since = (now - last_activity).days if last_activity else 0
    overdue_pct = round((overdue_issue_count / open_issue_count) * 100, 1) if open_issue_count > 0 else 0

    if open_issue_count == 0 and days_since >= inactive_days:
        status = "inactive"
    elif overdue_pct >= critical_pct or (days_since >= critical_days and open_issue_count > 0):
        status = "critical"
    elif overdue_pct >= at_risk_pct or (days_since >= at_risk_days and open_issue_count > 0):
        status = "at_risk"
    elif days_since >= inactive_days:
        status = "inactive"
    else:
        status = "healthy"

    return {
        "health_status": status,
        "days_since_last_activity": days_since,
        "overdue_task_percentage": overdue_pct,
        "blocked_task_count": blocked_issue_count,
        "progress_percentage": 0,
    }


def annotate_progress(completed_count: int, total_count: int) -> int:
    if total_count <= 0:
        return 0
    return round((completed_count / total_count) * 100)