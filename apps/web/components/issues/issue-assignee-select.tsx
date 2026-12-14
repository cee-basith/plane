/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { observer } from "mobx-react";
import { useTranslation } from "@plane/i18n";
import type { TIssue } from "@plane/types";
import { getIssueRoleAssigneeUserIds, projectUsesRoleAssignees } from "@plane/utils";
import { MemberSelect } from "@/components/dropdowns/member/member-select";
import { IssueRoleAssigneeAvatars } from "@/components/issues/issue-role-assignee-avatars";
import { useProject } from "@/hooks/store/use-project";

type Props = {
  issue: Pick<
    TIssue,
    "project_id" | "assignee_ids" | "frontend_assignee_id" | "backend_assignee_id" | "qa_assignee_id"
  >;
  onChange: (ids: string[]) => void;
  disabled?: boolean;
  size?: "sm" | "md";
};

/**
 * Assignee chip for compact rows (relations, sub-work items). Projects using role assignees show the
 * frontend/backend/QA people (edited from the work item itself); others keep the classic picker.
 */
export const IssueAssigneeSelect = observer(function IssueAssigneeSelect(props: Props) {
  const { issue, onChange, disabled, size = "sm" } = props;
  const { t } = useTranslation();
  const { getProjectById } = useProject();

  const project = getProjectById(issue.project_id);
  const roleIds = getIssueRoleAssigneeUserIds(issue);
  const assigneeIds = issue.assignee_ids ?? [];
  // Partial project lists may lack the flag; treat that as "not loaded yet".
  const projectResolved =
    !issue.project_id || (project !== undefined && (project as { role_assignees_enabled?: boolean }).role_assignees_enabled !== undefined);

  if (projectUsesRoleAssignees(project) || !projectResolved) {
    const ids = projectResolved ? roleIds : [...new Set([...roleIds, ...assigneeIds])];
    return <IssueRoleAssigneeAvatars issue={issue} userIds={ids} max={2} />;
  }

  return (
    <MemberSelect
      value={assigneeIds}
      projectId={issue.project_id ?? undefined}
      onChange={onChange}
      disabled={disabled}
      multiple
      variant={assigneeIds.length ? `avatar-group-${size}` : `pill-${size}`}
      tooltip={{ heading: t("common.assignees") }}
    />
  );
});
