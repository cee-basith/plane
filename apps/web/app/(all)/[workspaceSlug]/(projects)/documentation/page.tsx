/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useTranslation } from "@plane/i18n";
import { PageHead } from "@/components/core/page-title";
import { DocumentationRoot } from "@/components/documentation/documentation-root";
import type { Route } from "./+types/page";

export default function WorkspaceDocumentationPage(_props: Route.ComponentProps) {
  const { t } = useTranslation();

  return (
    <>
      <PageHead title={t("documentation")} />
      <DocumentationRoot />
    </>
  );
}
