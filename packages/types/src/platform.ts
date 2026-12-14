/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import type { TPaginationInfo } from "./common";
import type { IUserLite } from "./users";

export interface IPlatformDashboardTotals {
  workspaces: number;
  projects: number;
  unique_users: number;
  active_projects: number;
  archived_projects: number;
  inactive_projects: number;
}

export interface IPlatformWorkspaceRow {
  id: string;
  name: string;
  slug: string;
  owner: IUserLite;
  total_projects: number;
  total_members: number;
  is_suspended: boolean;
  status: "active" | "suspended";
  created_at: string;
  updated_at: string;
}

export interface IPlatformProjectRow {
  id: string;
  name: string;
  identifier: string;
  workspace_slug: string;
  workspace_name: string;
  lead: IUserLite | null;
  status: "active" | "archived";
  archived_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface IPlatformUserWorkspaceMembership {
  id: string;
  name: string;
  slug: string;
  role: number;
}

export interface IPlatformUserRow {
  id: string;
  email: string;
  display_name: string;
  first_name: string;
  last_name: string;
  is_active: boolean;
  is_email_verified: boolean;
  last_login: string | null;
  created_at: string;
  workspaces: IPlatformUserWorkspaceMembership[];
}

export interface IPlatformAuditEvent {
  id: string;
  event_type: string;
  workspace_name: string | null;
  workspace_slug: string | null;
  actor_email: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface IPlatformDashboard {
  totals: IPlatformDashboardTotals;
  workspaces: IPlatformWorkspaceRow[];
  recent_created_projects: IPlatformProjectRow[];
  recent_updated_projects: IPlatformProjectRow[];
}

export type TPlatformPaginatedUsers = TPaginationInfo & { results: IPlatformUserRow[] };
export type TPlatformPaginatedProjects = TPaginationInfo & { results: IPlatformProjectRow[] };
export type TPlatformPaginatedWorkspaces = TPaginationInfo & { results: IPlatformWorkspaceRow[] };
export type TPlatformPaginatedActivity = TPaginationInfo & { results: IPlatformAuditEvent[] };