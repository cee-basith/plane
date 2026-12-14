/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import type { TPaginationInfo } from "../common";
import type { IUserLite } from "../users";

export type TProjectLifecycleStatus = "planning" | "active" | "on_hold" | "completed";
export type TProjectPortfolioHealth = "healthy" | "at_risk" | "critical" | "inactive" | "archived";
export type TProjectPortfolioStatus = TProjectLifecycleStatus | "archived" | "completed";

export interface IProjectPortfolioSummary {
  total: number;
  active: number;
  completed: number;
  archived: number;
  planning: number;
  on_hold: number;
  healthy: number;
  at_risk: number;
  critical: number;
  inactive: number;
  categories: { name: string; count: number }[];
}

export interface IProjectPortfolioRow {
  id: string;
  name: string;
  identifier: string;
  created_at: string;
  updated_at: string;
  archived_at: string | null;
  lifecycle_status: TProjectLifecycleStatus;
  portfolio_category: string;
  portfolio_department: string;
  portfolio_client: string;
  portfolio_priority: number | null;
  portfolio_metadata: Record<string, unknown>;
  project_lead: string | null;
  project_lead_detail: IUserLite | null;
  last_activity_at: string | null;
  open_issue_count: number;
  completed_issue_count: number;
  overdue_issue_count: number;
  blocked_issue_count: number;
  member_count: number;
  status: TProjectPortfolioStatus;
  health_status: TProjectPortfolioHealth;
  days_since_last_activity: number | null;
  overdue_task_percentage: number;
  progress_percentage: number;
}

export type TProjectPortfolioPaginated = TPaginationInfo & {
  results: IProjectPortfolioRow[];
  extra_stats?: { summary: IProjectPortfolioSummary };
};

export interface IProjectPortfolioHealthConfig {
  inactive_days: number;
  at_risk_days: number;
  critical_days: number;
  at_risk_overdue_pct: number;
  critical_overdue_pct: number;
  blocked_label: string;
}

export interface IProjectPortfolioBulkAuditRow {
  id: string;
  action: string;
  actor_email: string | null;
  project_ids: string[];
  metadata: Record<string, unknown>;
  created_at: string;
}

export type TProjectPortfolioBulkAction =
  | "assign_lead"
  | "add_members"
  | "remove_members"
  | "update_status"
  | "update_dates"
  | "archive"
  | "export";