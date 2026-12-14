/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { DocumentationOutline } from "@makeplane/propel/icons";
import type { TPowerKCommandConfig } from "@/components/power-k/core/types";
import { openStandaloneDocumentation } from "@/helpers/documentation.helper";

export const usePowerKHelpCommands = (): TPowerKCommandConfig[] => [
  {
    id: "open_plane_documentation",
    type: "action",
    group: "help",
    i18n_title: "power_k.help_actions.open_plane_documentation",
    icon: DocumentationOutline,
    action: () => openStandaloneDocumentation(),
    isEnabled: () => true,
    isVisible: () => true,
    closeOnSelect: true,
  },
];