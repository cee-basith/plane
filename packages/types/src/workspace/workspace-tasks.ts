/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import type { TPaginationInfo } from "../common";

export interface IWorkspaceTaskRow {
  id: string;
  name: string;
  sequence_id: number;
  project_id: string;
  project_identifier: string;
  project_name: string;
  state_id: string | null;
  state_name: string | null;
  priority: string;
  start_date: string | null;
  target_date: string | null;
  created_at: string;
  updated_at: string;
  archived_at: string | null;
  assignee_ids: string[];
  label_ids: string[];
  blocked_by_count?: number;
  is_overdue: boolean;
}

export type TWorkspaceTasksPaginated = TPaginationInfo & {
  results: IWorkspaceTaskRow[];
};

export interface IWorkspaceTaskBulkAuditRow {
  id: string;
  action: string;
  actor_email: string | null;
  issue_ids: string[];
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface IWorkspaceTaskDependencyRow {
  id: string;
  relation_type: string;
  issue_id: string;
  issue_name: string;
  project: string;
  related_issue_id: string;
  related_name: string;
}

export interface IWorkspaceAutomationRule {
  id: string;
  workspace: string;
  project: string | null;
  name: string;
  enabled: boolean;
  trigger: string;
  conditions: Record<string, unknown>;
  actions: Record<string, unknown>[];
  created_at: string;
  updated_at: string;
}

export interface IWorkspaceAutomationRun {
  id: string;
  rule_name: string;
  issue_id: string | null;
  status: string;
  message: string;
  created_at: string;
}

export interface IWorkspaceMilestone {
  id: string;
  workspace: string;
  project: string;
  name: string;
  description: string;
  target_date: string | null;
  status: string;
  issue_ids: string[];
  completion_pct: number;
  created_at: string;
  updated_at: string;
}

export interface IWorkspaceTasksReport {
  open: number;
  completed: number;
  overdue: number;
  by_project: Record<string, number>;
  by_assignee: Record<string, number>;
}

export interface IWorkspaceTaskEscalationConfig {
  lead_escalate_days: number;
  admin_escalate_days: number;
  critical_priority: string;
}

export interface IWorkspaceTaskNotificationConfig {
  assignment: boolean;
  due_reminder_days: number;
  overdue: boolean;
  blocked: boolean;
}

export type TWorkspaceTasksBulkAction = "update_properties" | "archive" | "export";