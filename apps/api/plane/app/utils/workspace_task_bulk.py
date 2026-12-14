# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.utils import timezone

from plane.db.models import Issue, IssueLabel


def apply_issue_bulk_properties(issue: Issue, properties: dict, actor):
    updated_fields = []
    if "state_id" in properties and properties["state_id"]:
        issue.state_id = properties["state_id"]
        updated_fields.append("state_id")
    if "priority" in properties:
        issue.priority = properties["priority"]
        updated_fields.append("priority")
    if "start_date" in properties:
        issue.start_date = properties["start_date"]
        updated_fields.append("start_date")
    if "target_date" in properties:
        issue.target_date = properties["target_date"]
        updated_fields.append("target_date")
    if updated_fields:
        issue.save(update_fields=updated_fields + ["updated_at"])
    if "assignee_ids" in properties:
        issue.assignees.set(properties["assignee_ids"] or [])
    if "label_ids_add" in properties:
        for lid in properties["label_ids_add"] or []:
            IssueLabel.objects.get_or_create(
                issue=issue, label_id=lid, project=issue.project, workspace=issue.workspace
            )
    if "label_ids_remove" in properties:
        IssueLabel.objects.filter(issue=issue, label_id__in=properties["label_ids_remove"] or []).delete()
    if properties.get("archive"):
        issue.archived_at = timezone.now().date()
        issue.save(update_fields=["archived_at"])