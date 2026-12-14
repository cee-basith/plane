/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useContext } from "react";
import { StoreContext } from "@/providers/store-context";
import type { IPlatformStore } from "@/store/platform.store";

export const usePlatform = (): IPlatformStore => {
  const context = useContext(StoreContext);
  if (context === undefined) throw new Error("usePlatform must be used within StoreProvider");
  return context.platform;
};