/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { Outlet } from "react-router";
import { AppHeader } from "@/components/core/app-header";
import { ContentWrapper } from "@/components/core/content-wrapper";
import { useTranslation } from "@plane/i18n";
import { Header } from "@plane/blocks/layout";

function WorkspaceInsightsHeader() {
  const { t } = useTranslation();
  return (
    <Header>
      <Header.LeftItem>
        <span className="text-body-sm-semibold text-primary">{t("workspace_insights.title")}</span>
      </Header.LeftItem>
    </Header>
  );
}

export default function WorkspaceInsightsLayout() {
  return (
    <>
      <AppHeader header={<WorkspaceInsightsHeader />} />
      <ContentWrapper>
        <Outlet />
      </ContentWrapper>
    </>
  );
}