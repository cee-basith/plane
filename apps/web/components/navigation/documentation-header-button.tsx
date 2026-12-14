/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { observer } from "mobx-react";
import { PagesOutline } from "@makeplane/propel/icons";
import { useTranslation } from "@plane/i18n";
import { Tooltip } from "@makeplane/propel/components/tooltip";
import { IconButton } from "@makeplane/propel/elements/icon-button";
import { openStandaloneDocumentation } from "@/helpers/documentation.helper";

export const DocumentationHeaderButton = observer(function DocumentationHeaderButton() {
  const { t } = useTranslation();

  return (
    <Tooltip label={t("documentation")} side="bottom">
      <IconButton
        variant="ghost"
        size="md"
        type="button"
        aria-label={t("documentation")}
        onClick={() => openStandaloneDocumentation()}
      >
        <PagesOutline className="size-4.5" />
      </IconButton>
    </Tooltip>
  );
});