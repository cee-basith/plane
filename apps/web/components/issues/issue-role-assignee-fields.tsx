/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import type { Control } from "react-hook-form";
import { Controller } from "react-hook-form";
import { useTranslation } from "@plane/i18n";
import type { TIssue } from "@plane/types";
import { MemberSelect } from "@/components/dropdowns/member/member-select";

type TIssueRoleAssigneeFieldsProps = {
  control?: Control<TIssue>;
  projectId: string;
  disabled?: boolean;
  frontendId?: string | null;
  backendId?: string | null;
  qaId?: string | null;
  onChange?: (field: "frontend_assignee_id" | "backend_assignee_id" | "qa_assignee_id", value: string | null) => void;
  variant?: "pill-md" | "select-ghost-lg";
  layout?: "stacked" | "inline";
  onDirty?: () => void;
};

export function IssueRoleAssigneeFields(props: TIssueRoleAssigneeFieldsProps) {
  const {
    control,
    projectId,
    disabled,
    frontendId,
    backendId,
    qaId,
    onChange,
    variant = "select-ghost-lg",
    layout = "stacked",
    onDirty,
  } = props;
  const isInline = layout === "inline";
  const { t } = useTranslation();

  const fields = [
    { key: "frontend_assignee_id" as const, label: t("issue.role_assignees.frontend"), value: frontendId },
    { key: "backend_assignee_id" as const, label: t("issue.role_assignees.backend"), value: backendId },
    { key: "qa_assignee_id" as const, label: t("issue.role_assignees.qa"), value: qaId },
  ];

  const fieldWrapperClass = isInline
    ? "flex min-w-0 flex-1 flex-col gap-0.5"
    : "flex min-w-36 flex-col gap-0.5";
  const containerClass = isInline ? "flex w-full min-w-0 flex-wrap gap-2" : "flex flex-wrap gap-2";

  if (control) {
    return (
      <div className={containerClass}>
        {fields.map((field) => (
          <Controller
            key={field.key}
            control={control}
            name={field.key}
            render={({ field: { value, onChange: onFieldChange } }) => (
              <div className={fieldWrapperClass}>
                <span className="text-caption text-tertiary">{field.label}</span>
                <MemberSelect
                  projectId={projectId}
                  value={value as string | null}
                  onChange={(val) => {
                    onFieldChange(val || null);
                    onDirty?.();
                  }}
                  disabled={disabled}
                  variant={variant}
                  placeholder={t("common.none")}
                  clearable
                  clearLabel={t("common.none")}
                />
              </div>
            )}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={isInline ? containerClass : "grid gap-3 sm:grid-cols-3"}>
      {fields.map((field) => (
        <div key={field.key} className={fieldWrapperClass}>
          <span className="text-caption text-tertiary">{field.label}</span>
          <MemberSelect
            projectId={projectId}
            value={field.value ?? null}
            onChange={(val) => onChange?.(field.key, val || null)}
            disabled={disabled}
            variant={variant}
            placeholder={t("common.none")}
            clearable
            clearLabel={t("common.none")}
          />
        </div>
      ))}
    </div>
  );
}