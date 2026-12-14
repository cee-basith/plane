/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import React from "react";
import { observer } from "mobx-react";
import type { TIssue } from "@plane/types";
import { projectUsesRoleAssignees } from "@plane/utils";
import { MemberSelect } from "@/components/dropdowns/member/member-select";
import { IssueRoleAssigneeFields } from "@/components/issues/issue-role-assignee-fields";
import { useProject } from "@/hooks/store/use-project";

type Props = {
  issue: TIssue;
  onClose: () => void;
  onChange: (issue: TIssue, data: Partial<TIssue>, updates: unknown) => void;
  disabled: boolean;
};

export const SpreadsheetAssigneeColumn = observer(function SpreadsheetAssigneeColumn(props: Props) {
  const { issue, onChange, disabled, onClose } = props;
  const { getProjectById } = useProject();
  const usesRole = projectUsesRoleAssignees(getProjectById(issue.project_id));

  if (usesRole) {
    return (
      <div className="clickable flex min-h-11 flex-col justify-center gap-1 border-b-[0.5px] border-subtle px-2 py-1">
        <IssueRoleAssigneeFields
          projectId={issue.project_id ?? ""}
          disabled={disabled}
          variant="pill-md"
          layout="inline"
          frontendId={issue.frontend_assignee_id}
          backendId={issue.backend_assignee_id}
          qaId={issue.qa_assignee_id}
          onChange={(field, value) => {
            onChange(
              issue,
              { [field]: value },
              {
                changed_property: field,
                change_details: value,
              }
            );
          }}
        />
      </div>
    );
  }

  return (
    <div className="h-11 border-b-[0.5px] border-subtle">
      <MemberSelect
        value={issue?.assignee_ids ?? []}
        onChange={(data) => {
          onChange(
            issue,
            { assignee_ids: data },
            {
              changed_property: "assignees",
              change_details: data,
            }
          );
        }}
        projectId={issue?.project_id ?? undefined}
        disabled={disabled}
        multiple
        placeholder="Assignees"
        className="clickable"
        variant="table-cell"
        onClose={onClose}
      />
    </div>
  );
});