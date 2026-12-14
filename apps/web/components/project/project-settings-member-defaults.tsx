/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import type { ReactNode } from "react";
import { useEffect } from "react";
import { observer } from "mobx-react";
import { Controller, useForm } from "react-hook-form";
import useSWR from "swr";
// plane imports
import { EUserPermissions, EUserPermissionsLevel } from "@plane/constants";
import { useTranslation } from "@plane/i18n";
import { setToast } from "@plane/blocks/toast";
import type { IProject, IUserLite, IWorkspace } from "@plane/types";
import { Switch } from "@makeplane/propel/components/switch";
import { Loader } from "@plane/blocks/skeleton";
// constants
import { PROJECT_DETAILS } from "@plane/constants";
// hooks
import { useProject } from "@/hooks/store/use-project";
import { useUserPermissions } from "@/hooks/store/user";
// components
import { MemberSelect } from "@/components/dropdowns/member/member-select";

const defaultValues: Partial<IProject> = {
  project_lead: null,
  default_assignee: null,
  role_assignees_enabled: false,
  default_frontend_assignee: null,
  default_backend_assignee: null,
  default_qa_assignee: null,
};

type TDefaultSettingItemProps = {
  title: string;
  description: string;
  children: ReactNode;
};

function DefaultSettingItem({ title, description, children }: TDefaultSettingItemProps) {
  return (
    <div className="flex items-center justify-between gap-x-2 px-4 py-3">
      <div className="flex flex-col gap-0.5">
        <h4 className="text-body-sm-medium">{title}</h4>
        <p className="text-body-2xs-regular text-tertiary">{description}</p>
      </div>
      <div className="w-full max-w-48 sm:max-w-72">{children}</div>
    </div>
  );
}

type TProjectSettingsMemberDefaultsProps = {
  workspaceSlug: string;
  projectId: string;
};

export const ProjectSettingsMemberDefaults = observer(function ProjectSettingsMemberDefaults(
  props: TProjectSettingsMemberDefaultsProps
) {
  const { workspaceSlug, projectId } = props;
  // plane hooks
  const { t } = useTranslation();
  // store hooks
  const { allowPermissions } = useUserPermissions();

  const { currentProjectDetails, fetchProjectDetails, updateProject } = useProject();
  // derived values
  const isAdmin = allowPermissions(
    [EUserPermissions.ADMIN],
    EUserPermissionsLevel.PROJECT,
    workspaceSlug,
    currentProjectDetails?.id
  );
  // form info
  const { reset, control } = useForm<IProject>({ defaultValues });
  // fetching user members
  useSWR(
    workspaceSlug && projectId ? PROJECT_DETAILS(workspaceSlug, projectId) : null,
    workspaceSlug && projectId ? () => fetchProjectDetails(workspaceSlug, projectId) : null
  );

  useEffect(() => {
    if (!currentProjectDetails) return;

    const idOf = (v: IUserLite | string | null | undefined) =>
      (v as IUserLite)?.id ?? (typeof v === "string" ? v : null);

    reset({
      ...currentProjectDetails,
      default_assignee:
        (currentProjectDetails.default_assignee as IUserLite)?.id ?? currentProjectDetails.default_assignee,
      project_lead: (currentProjectDetails.project_lead as IUserLite)?.id ?? currentProjectDetails.project_lead,
      role_assignees_enabled: Boolean(currentProjectDetails.role_assignees_enabled),
      default_frontend_assignee: idOf(currentProjectDetails.default_frontend_assignee),
      default_backend_assignee: idOf(currentProjectDetails.default_backend_assignee),
      default_qa_assignee: idOf(currentProjectDetails.default_qa_assignee),
      workspace: (currentProjectDetails.workspace as IWorkspace).id,
    });
  }, [currentProjectDetails, reset]);

  const submitChanges = async (formData: Partial<IProject>) => {
    if (!workspaceSlug || !projectId) return;

    reset({
      ...currentProjectDetails,
      default_assignee:
        (currentProjectDetails?.default_assignee as IUserLite)?.id ?? currentProjectDetails?.default_assignee,
      project_lead: (currentProjectDetails?.project_lead as IUserLite)?.id ?? currentProjectDetails?.project_lead,
      ...formData,
    });

    const nullIfNone = (val: unknown) => (val === "none" ? null : val);

    await updateProject(workspaceSlug, projectId, {
      default_assignee: nullIfNone(formData.default_assignee ?? currentProjectDetails?.default_assignee),
      project_lead: nullIfNone(formData.project_lead ?? currentProjectDetails?.project_lead),
      role_assignees_enabled:
        formData.role_assignees_enabled ?? currentProjectDetails?.role_assignees_enabled ?? false,
      default_frontend_assignee: nullIfNone(
        formData.default_frontend_assignee ?? currentProjectDetails?.default_frontend_assignee
      ),
      default_backend_assignee: nullIfNone(
        formData.default_backend_assignee ?? currentProjectDetails?.default_backend_assignee
      ),
      default_qa_assignee: nullIfNone(formData.default_qa_assignee ?? currentProjectDetails?.default_qa_assignee),
    })
      .then(() => {
        setToast({
          title: `${t("success")}!`,
          type: "success",
          message: t("project_settings.general.toast.success"),
        });
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const roleAssigneesEnabled = Boolean(currentProjectDetails?.role_assignees_enabled);

  const toggleRoleAssignees = async (value: boolean) => {
    if (!workspaceSlug || !projectId) return;

    reset({
      ...currentProjectDetails,
      role_assignees_enabled: value,
    });

    updateProject(workspaceSlug, projectId, { role_assignees_enabled: value })
      .then(() => {
        setToast({
          title: `${t("success")}!`,
          type: "success",
          message: t("project_settings.general.toast.success"),
        });
      })
      .catch((err) => {
        console.error(err);
      });
  };

  const toggleGuestViewAllIssues = async (value: boolean) => {
    if (!workspaceSlug || !projectId) return;

    updateProject(workspaceSlug, projectId, {
      guest_view_all_features: value,
    })
      .then(() => {
        setToast({
          title: `${t("success")}!`,
          type: "success",
          message: t("project_settings.general.toast.success"),
        });
      })
      .catch((err) => {
        console.error(err);
      });
  };

  return (
    <div className="mt-6 mb-10 flex flex-col divide-y divide-subtle overflow-hidden rounded-lg border border-subtle bg-layer-2">
      <DefaultSettingItem title="Project Lead" description="Select the project lead for the project.">
        {currentProjectDetails ? (
          <Controller
            control={control}
            name="project_lead"
            render={({ field: { value } }) => (
              <MemberSelect
                value={value as string | null}
                // The clear row emits "", which `submitChanges` stores as null through its "none" branch.
                onChange={(val: string) => {
                  void submitChanges({ project_lead: val || "none" });
                }}
                variant="select-md"
                projectId={projectId}
                disabled={!isAdmin}
                placeholder={t("common.none")}
                clearable
                clearLabel={t("common.none")}
              />
            )}
          />
        ) : (
          <Loader className="h-9 w-full">
            <Loader.Item width="100%" height="100%" />
          </Loader>
        )}
      </DefaultSettingItem>
      {currentProjectDetails && (
        <DefaultSettingItem
          title={t("project_settings.role_assignees.enable_title")}
          description={t("project_settings.role_assignees.enable_description")}
        >
          <div className="flex items-center justify-end">
            <Switch
              size="sm"
              checked={roleAssigneesEnabled}
              onCheckedChange={toggleRoleAssignees}
              disabled={!isAdmin}
              aria-label={t("project_settings.role_assignees.enable_title")}
            />
          </div>
        </DefaultSettingItem>
      )}
      {!roleAssigneesEnabled && (
        <DefaultSettingItem
          title={t("project_settings.members.default_assignee")}
          description={t("project_settings.members.default_assignee_description")}
        >
          {currentProjectDetails ? (
            <Controller
              control={control}
              name="default_assignee"
              render={({ field: { value } }) => (
                <MemberSelect
                  value={value as string | null}
                  onChange={(val: string) => {
                    void submitChanges({ default_assignee: val || "none" });
                  }}
                  variant="select-md"
                  projectId={projectId}
                  disabled={!isAdmin}
                  placeholder={t("common.none")}
                  clearable
                  clearLabel={t("common.none")}
                />
              )}
            />
          ) : (
            <Loader className="h-9 w-full">
              <Loader.Item width="100%" height="100%" />
            </Loader>
          )}
        </DefaultSettingItem>
      )}
      {roleAssigneesEnabled && (
        <>
          <div className="px-4 py-3 text-body-xs-semibold text-secondary">
            {t("project_settings.role_assignees.section")}
          </div>
      <DefaultSettingItem
        title={t("project_settings.role_assignees.frontend_title")}
        description={t("project_settings.role_assignees.frontend_description")}
      >
        {currentProjectDetails ? (
          <Controller
            control={control}
            name="default_frontend_assignee"
            render={({ field: { value } }) => (
              <MemberSelect
                value={value as string | null}
                onChange={(val: string) => void submitChanges({ default_frontend_assignee: val || "none" })}
                variant="select-md"
                projectId={projectId}
                disabled={!isAdmin}
                placeholder={t("common.none")}
                clearable
                clearLabel={t("common.none")}
              />
            )}
          />
        ) : (
          <Loader className="h-9 w-full">
            <Loader.Item width="100%" height="100%" />
          </Loader>
        )}
      </DefaultSettingItem>
      <DefaultSettingItem
        title={t("project_settings.role_assignees.backend_title")}
        description={t("project_settings.role_assignees.backend_description")}
      >
        {currentProjectDetails ? (
          <Controller
            control={control}
            name="default_backend_assignee"
            render={({ field: { value } }) => (
              <MemberSelect
                value={value as string | null}
                onChange={(val: string) => void submitChanges({ default_backend_assignee: val || "none" })}
                variant="select-md"
                projectId={projectId}
                disabled={!isAdmin}
                placeholder={t("common.none")}
                clearable
                clearLabel={t("common.none")}
              />
            )}
          />
        ) : (
          <Loader className="h-9 w-full">
            <Loader.Item width="100%" height="100%" />
          </Loader>
        )}
      </DefaultSettingItem>
      <DefaultSettingItem
        title={t("project_settings.role_assignees.qa_title")}
        description={t("project_settings.role_assignees.qa_description")}
      >
        {currentProjectDetails ? (
          <Controller
            control={control}
            name="default_qa_assignee"
            render={({ field: { value } }) => (
              <MemberSelect
                value={value as string | null}
                onChange={(val: string) => void submitChanges({ default_qa_assignee: val || "none" })}
                variant="select-md"
                projectId={projectId}
                disabled={!isAdmin}
                placeholder={t("common.none")}
                clearable
                clearLabel={t("common.none")}
              />
            )}
          />
        ) : (
          <Loader className="h-9 w-full">
            <Loader.Item width="100%" height="100%" />
          </Loader>
        )}
      </DefaultSettingItem>
        </>
      )}
      {currentProjectDetails && (
        <DefaultSettingItem
          title="Guest access"
          description="This will allow guests to have view access to all the project work items."
        >
          <div className="flex items-center justify-end">
            <Switch
              size="sm"
              checked={!!currentProjectDetails?.guest_view_all_features}
              onCheckedChange={toggleGuestViewAllIssues}
              disabled={!isAdmin}
              aria-label="Guest access"
            />
          </div>
        </DefaultSettingItem>
      )}
    </div>
  );
});
