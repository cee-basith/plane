# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.db.models import Q

from plane.db.models import Project, ProjectMember, User

ROLE_ASSIGNEE_FIELDS = ("frontend_assignee", "backend_assignee", "qa_assignee")
PROJECT_DEFAULT_ROLE_FIELDS = (
    "default_frontend_assignee",
    "default_backend_assignee",
    "default_qa_assignee",
)


def is_active_project_member(project_id, user_id) -> bool:
    if not user_id:
        return False
    return ProjectMember.objects.filter(
        project_id=project_id,
        member_id=user_id,
        role__gte=15,
        is_active=True,
        member__is_bot=False,
    ).exists()


def filter_role_assignees(attrs: dict, project_id: str) -> dict:
    for field in ROLE_ASSIGNEE_FIELDS:
        if field not in attrs:
            continue
        user = attrs.get(field)
        if user is None:
            continue
        if not is_active_project_member(project_id, user.pk):
            raise ValueError(field)
    return attrs


def project_has_role_default_assignees(project_id) -> bool:
    return Project.objects.filter(
        pk=project_id,
        role_assignees_enabled=True,
    ).filter(
        Q(default_frontend_assignee_id__isnull=False)
        | Q(default_backend_assignee_id__isnull=False)
        | Q(default_qa_assignee_id__isnull=False)
    ).exists()


def project_uses_role_assignees(project_id) -> bool:
    return Project.objects.filter(pk=project_id, role_assignees_enabled=True).exists()


def apply_project_role_defaults(validated_data: dict, project_id: str, initial_data: dict) -> dict:
    project = Project.objects.filter(pk=project_id).first()
    if not project or not project.role_assignees_enabled:
        return validated_data
    defaults = (
        ("frontend_assignee", project.default_frontend_assignee_id),
        ("backend_assignee", project.default_backend_assignee_id),
        ("qa_assignee", project.default_qa_assignee_id),
    )
    for field, user_id in defaults:
        if field in initial_data or f"{field}_id" in initial_data:
            continue
        if not user_id or not is_active_project_member(project_id, user_id):
            continue
        validated_data[field] = User.objects.get(pk=user_id)
    return validated_data