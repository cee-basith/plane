/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import type { IPartialProject, IUserLite, TIssue } from "@plane/types";

export const memberIdFromProjectField = (value: IUserLite | string | null | undefined): string | null => {
  if (!value) return null;
  if (typeof value === "string") return value || null;
  return value.id ?? null;
};

export const projectRoleDefaultAssigneeIds = (project: IPartialProject | undefined | null) => ({
  frontend_assignee_id: memberIdFromProjectField(project?.default_frontend_assignee),
  backend_assignee_id: memberIdFromProjectField(project?.default_backend_assignee),
  qa_assignee_id: memberIdFromProjectField(project?.default_qa_assignee),
});

export const projectUsesRoleAssignees = (project: IPartialProject | undefined | null): boolean =>
  Boolean((project as { role_assignees_enabled?: boolean } | undefined)?.role_assignees_enabled);

export const projectHasRoleDefaults = (project: IPartialProject | undefined | null): boolean => {
  if (!projectUsesRoleAssignees(project)) return false;
  const d = projectRoleDefaultAssigneeIds(project);
  return Boolean(d.frontend_assignee_id || d.backend_assignee_id || d.qa_assignee_id);
};

export const getIssueRoleAssigneeUserIds = (issue: {
  frontend_assignee_id?: string | IUserLite | null;
  backend_assignee_id?: string | IUserLite | null;
  qa_assignee_id?: string | IUserLite | null;
}): string[] => {
  const ids = [
    memberIdFromProjectField(issue.frontend_assignee_id),
    memberIdFromProjectField(issue.backend_assignee_id),
    memberIdFromProjectField(issue.qa_assignee_id),
  ].filter((id): id is string => Boolean(id));
  return [...new Set(ids)];
};

export const mergeRoleDefaultsIntoIssue = (
  project: IPartialProject | undefined | null,
  formData: Partial<TIssue>
): Partial<TIssue> => {
  const defaults = projectRoleDefaultAssigneeIds(project);
  return {
    ...formData,
    frontend_assignee_id: formData.frontend_assignee_id ?? defaults.frontend_assignee_id,
    backend_assignee_id: formData.backend_assignee_id ?? defaults.backend_assignee_id,
    qa_assignee_id: formData.qa_assignee_id ?? defaults.qa_assignee_id,
  };
};