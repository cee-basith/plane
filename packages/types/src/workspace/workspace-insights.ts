/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

export interface IWorkspaceBiDashboard {
  date_range: { start: string; end: string };
  widgets: {
    project_status_distribution: Record<string, unknown>;
    task_status_distribution: Record<string, number>;
    completed_vs_pending: { completed: number; pending: number };
    overdue_tasks: number;
    project_health_overview: Record<string, number>;
    delivery_trend: { date: string; completed: number }[];
    recent_activity: {
      id: string;
      verb: string;
      field: string | null;
      actor: string | null;
      issue_id: string | null;
      project: string | null;
      created_at: string;
    }[];
    issues_created_in_range: number;
  };
  layout: string[];
}

export interface IWorkspaceBiProjectAnalytics {
  completion_pct: number;
  open: number;
  completed: number;
  overdue: number;
  blocked_relations: number;
  completion_trend: { date: string; count: number }[];
  milestones: { id: string; name: string; status: string; target_date: string | null; completion_pct: number }[];
  health: Record<string, unknown> | null;
  period_comparison: { current_completed: number; previous_completed: number };
  date_range: { start: string; end: string };
}

export interface IWorkspaceBiTeamAnalytics {
  by_user: Record<string, { assigned: number; completed: number; pending: number; overdue: number }>;
  by_priority: Record<string, number>;
  completed_in_range: number;
  date_range: { start: string; end: string };
}

export interface IWorkspaceBiCrossProjectRow {
  id: string;
  identifier: string;
  name: string;
  lifecycle_status: string;
  health: string;
  open_issues: number;
  overdue_issues: number;
  blocked_issues: number;
  completion_rate: number;
  category: string;
  department: string;
}

export interface IWorkspaceCustomReport {
  id: string;
  workspace: string;
  name: string;
  definition: Record<string, unknown>;
  is_shared: boolean;
  created_at: string;
  updated_at: string;
}

export interface IWorkspaceScheduledReport {
  id: string;
  workspace: string;
  report: string | null;
  name: string;
  schedule: string;
  day_of_week: number | null;
  hour_utc: number;
  recipient_ids: string[];
  report_format: string;
  enabled: boolean;
  last_run_at: string | null;
}