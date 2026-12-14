/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useEffect } from "react";
import { observer } from "mobx-react";
import useSWR from "swr";
import { useForm } from "react-hook-form";
import { Button } from "@makeplane/propel/components/button";
import { InputField } from "@makeplane/propel/components/input-field";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@makeplane/propel/components/alert-dialog";
import { useTranslation } from "@plane/i18n";
import { setPromiseToast } from "@plane/blocks/toast";
import type { IProjectPortfolioHealthConfig } from "@plane/types";
import { ProjectService } from "@/services/project/project.service";

const service = new ProjectService();

type TProps = {
  workspaceSlug: string;
  isOpen: boolean;
  onClose: () => void;
};

export const PortfolioHealthConfigModal = observer(function PortfolioHealthConfigModal(props: TProps) {
  const { workspaceSlug, isOpen, onClose } = props;
  const { t } = useTranslation();
  const { data, mutate } = useSWR(
    isOpen && workspaceSlug ? `PORTFOLIO_HEALTH_${workspaceSlug}` : null,
    () => service.getProjectPortfolioHealthConfig(workspaceSlug)
  );
  const { register, handleSubmit, reset } = useForm<IProjectPortfolioHealthConfig>();

  useEffect(() => {
    if (data) reset(data);
  }, [data, reset]);

  const onSave = (values: IProjectPortfolioHealthConfig) => {
    setPromiseToast(
      service.updateProjectPortfolioHealthConfig(workspaceSlug, values).then(() => {
        mutate();
        onClose();
      }),
      {
        loading: t("project_portfolio.bulk.loading"),
        success: { title: t("toast.success"), message: () => t("project_portfolio.health_config.saved") },
        error: { title: t("toast.error"), message: () => t("project_portfolio.bulk.error") },
      }
    );
  };

  return (
    <AlertDialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("project_portfolio.health_config.title")}</AlertDialogTitle>
          <AlertDialogClose />
        </AlertDialogHeader>
        <AlertDialogBody>
          <p className="mb-4 text-body-xs-regular text-tertiary">
            {t("project_portfolio.health_config.description")}
          </p>
          <form className="flex flex-col gap-3" onSubmit={handleSubmit(onSave)}>
            <InputField
              size="md"
              orientation="vertical"
              type="number"
              label={t("project_portfolio.health_config.inactive_days")}
              {...register("inactive_days", { valueAsNumber: true })}
            />
            <InputField
              size="md"
              orientation="vertical"
              type="number"
              label={t("project_portfolio.health_config.at_risk_days")}
              {...register("at_risk_days", { valueAsNumber: true })}
            />
            <InputField
              size="md"
              orientation="vertical"
              type="number"
              label={t("project_portfolio.health_config.critical_days")}
              {...register("critical_days", { valueAsNumber: true })}
            />
            <InputField
              size="md"
              orientation="vertical"
              type="number"
              label={t("project_portfolio.health_config.at_risk_overdue_pct")}
              {...register("at_risk_overdue_pct", { valueAsNumber: true })}
            />
            <InputField
              size="md"
              orientation="vertical"
              type="number"
              label={t("project_portfolio.health_config.critical_overdue_pct")}
              {...register("critical_overdue_pct", { valueAsNumber: true })}
            />
            <InputField
              size="md"
              orientation="vertical"
              label={t("project_portfolio.health_config.blocked_label")}
              {...register("blocked_label")}
            />
            <Button variant="primary" size="md" stretch="full" type="submit" label={t("project_portfolio.health_config.save")} />
          </form>
        </AlertDialogBody>
      </AlertDialogContent>
    </AlertDialog>
  );
});