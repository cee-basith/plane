/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useEffect } from "react";
import { observer } from "mobx-react";
import { Controller, useForm } from "react-hook-form";
import { InputField } from "@makeplane/propel/components/input-field";
import { useTranslation } from "@plane/i18n";
import { setToast } from "@plane/blocks/toast";
import type { IProject, TProjectLifecycleStatus } from "@plane/types";
import { useProject } from "@/hooks/store/use-project";

const LIFECYCLE_OPTIONS: TProjectLifecycleStatus[] = ["planning", "active", "on_hold", "completed"];

type TProjectPortfolioSettingsProps = {
  workspaceSlug: string;
  projectId: string;
  isAdmin: boolean;
};

type TPortfolioForm = Pick<
  IProject,
  "lifecycle_status" | "portfolio_category" | "portfolio_department" | "portfolio_client" | "portfolio_priority"
>;

export const ProjectPortfolioSettings = observer(function ProjectPortfolioSettings(
  props: TProjectPortfolioSettingsProps
) {
  const { workspaceSlug, projectId, isAdmin } = props;
  const { t } = useTranslation();
  const { currentProjectDetails, updateProject } = useProject();
  const { control, reset, watch } = useForm<TPortfolioForm>({
    defaultValues: {
      lifecycle_status: "active",
      portfolio_category: "",
      portfolio_department: "",
      portfolio_client: "",
      portfolio_priority: null,
    },
  });

  useEffect(() => {
    if (!currentProjectDetails) return;
    reset({
      lifecycle_status: currentProjectDetails.lifecycle_status ?? "active",
      portfolio_category: currentProjectDetails.portfolio_category ?? "",
      portfolio_department: currentProjectDetails.portfolio_department ?? "",
      portfolio_client: currentProjectDetails.portfolio_client ?? "",
      portfolio_priority: currentProjectDetails.portfolio_priority ?? null,
    });
  }, [currentProjectDetails, reset]);

  const submit = async (patch: Partial<TPortfolioForm>) => {
    if (!currentProjectDetails) return;
    await updateProject(workspaceSlug, projectId, patch);
    setToast({ type: "success", title: t("toast.success"), message: t("project_settings.general.toast.success") });
  };

  if (!currentProjectDetails) return null;

  return (
    <div className="mt-8 rounded-lg border border-subtle bg-layer-1">
      <div className="border-b border-subtle px-4 py-3">
        <h3 className="text-body-sm-medium text-primary">{t("project_portfolio.settings.title")}</h3>
        <p className="text-body-2xs-regular text-tertiary">{t("project_portfolio.settings.description")}</p>
      </div>
      <div className="flex flex-col gap-4 p-4">
        <Controller
          control={control}
          name="lifecycle_status"
          render={({ field: { value, onChange } }) => (
            <label className="flex flex-col gap-1 text-caption-sm-regular text-tertiary">
              {t("project_portfolio.settings.lifecycle")}
              <select
                className="rounded-md border border-subtle bg-layer-1 px-2 py-2 text-body-xs-regular text-primary"
                value={value ?? "active"}
                disabled={!isAdmin}
                onChange={(e) => {
                  const v = e.target.value as TProjectLifecycleStatus;
                  onChange(v);
                  void submit({ lifecycle_status: v });
                }}
              >
                {LIFECYCLE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {t(`project_portfolio.status.${s}`)}
                  </option>
                ))}
              </select>
            </label>
          )}
        />
        <Controller
          control={control}
          name="portfolio_category"
          render={({ field: { value, onChange, onBlur } }) => (
            <InputField
              size="md"
              orientation="vertical"
              label={t("project_portfolio.settings.category")}
              value={value ?? ""}
              disabled={!isAdmin}
              onChange={onChange}
              onBlur={() => {
                if (watch("portfolio_category") !== currentProjectDetails.portfolio_category) {
                  void submit({ portfolio_category: watch("portfolio_category") });
                }
                onBlur();
              }}
            />
          )}
        />
        <Controller
          control={control}
          name="portfolio_department"
          render={({ field: { value, onChange, onBlur } }) => (
            <InputField
              size="md"
              orientation="vertical"
              label={t("project_portfolio.settings.team")}
              value={value ?? ""}
              disabled={!isAdmin}
              onChange={onChange}
              onBlur={() => {
                if (watch("portfolio_department") !== currentProjectDetails.portfolio_department) {
                  void submit({ portfolio_department: watch("portfolio_department") });
                }
                onBlur();
              }}
            />
          )}
        />
        <Controller
          control={control}
          name="portfolio_client"
          render={({ field: { value, onChange, onBlur } }) => (
            <InputField
              size="md"
              orientation="vertical"
              label={t("project_portfolio.settings.client")}
              value={value ?? ""}
              disabled={!isAdmin}
              onChange={onChange}
              onBlur={() => {
                if (watch("portfolio_client") !== currentProjectDetails.portfolio_client) {
                  void submit({ portfolio_client: watch("portfolio_client") });
                }
                onBlur();
              }}
            />
          )}
        />
        <Controller
          control={control}
          name="portfolio_priority"
          render={({ field: { value, onChange, onBlur } }) => (
            <InputField
              size="md"
              orientation="vertical"
              type="number"
              label={t("project_portfolio.settings.priority")}
              value={value?.toString() ?? ""}
              disabled={!isAdmin}
              onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
              onBlur={() => {
                if (watch("portfolio_priority") !== currentProjectDetails.portfolio_priority) {
                  void submit({ portfolio_priority: watch("portfolio_priority") });
                }
                onBlur();
              }}
            />
          )}
        />
      </div>
    </div>
  );
});