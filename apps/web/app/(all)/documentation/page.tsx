/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { PageHead } from "@/components/core/page-title";
import { DocumentationRoot } from "@/components/documentation/documentation-root";
import type { Route } from "./+types/page";

export default function DocumentationPage(_props: Route.ComponentProps) {
  return (
    <>
      <PageHead title="Documentation" />
      <DocumentationRoot />
    </>
  );
}
