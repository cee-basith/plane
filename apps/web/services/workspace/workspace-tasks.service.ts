/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { API_BASE_URL } from "@plane/constants";
import type {
  IWorkspaceAutomationRule,
  IWorkspaceMilestone,
  IWorkspaceTaskEscalationConfig,
  IWorkspaceTaskNotificationConfig,
  IWorkspaceTasksReport,
  TWorkspaceTasksBulkAction,
  TWorkspaceTasksPaginated,
} from "@plane/types";
import { APIService } from "@/services/api.service";

export class WorkspaceTasksService extends APIService {
  constructor() {
    super(API_BASE_URL);
  }

  async listTasks(workspaceSlug: string, params?: Record<string, string | undefined>): Promise<TWorkspaceTasksPaginated> {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/`, { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async bulk(
    workspaceSlug: string,
    data: {
      issue_ids: string[];
      action?: TWorkspaceTasksBulkAction;
      properties?: Record<string, unknown>;
      confirm?: boolean;
    }
  ) {
    return this.post(`/api/workspaces/${workspaceSlug}/tasks/bulk/`, data)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async bulkExport(workspaceSlug: string, issueIds: string[]): Promise<Blob> {
    return this.post(
      `/api/workspaces/${workspaceSlug}/tasks/bulk/`,
      { issue_ids: issueIds, action: "export", confirm: true },
      { responseType: "blob" }
    )
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async bulkAudit(workspaceSlug: string) {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/bulk-audit/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async dependencies(workspaceSlug: string) {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/dependencies/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async milestones(workspaceSlug: string): Promise<IWorkspaceMilestone[]> {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/milestones/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async createMilestone(workspaceSlug: string, data: Partial<IWorkspaceMilestone>) {
    return this.post(`/api/workspaces/${workspaceSlug}/tasks/milestones/`, data)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async automationRules(workspaceSlug: string, project?: string): Promise<IWorkspaceAutomationRule[]> {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/automation-rules/`, {
      params: project ? { project } : undefined,
    })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async createAutomationRule(workspaceSlug: string, data: Partial<IWorkspaceAutomationRule>) {
    return this.post(`/api/workspaces/${workspaceSlug}/tasks/automation-rules/`, data)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async patchAutomationRule(workspaceSlug: string, ruleId: string, data: Partial<IWorkspaceAutomationRule>) {
    return this.patch(`/api/workspaces/${workspaceSlug}/tasks/automation-rules/${ruleId}/`, data)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async automationRuns(workspaceSlug: string) {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/automation-runs/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async report(workspaceSlug: string): Promise<IWorkspaceTasksReport> {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/reports/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async escalationConfig(workspaceSlug: string): Promise<IWorkspaceTaskEscalationConfig> {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/escalation-config/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async updateEscalationConfig(workspaceSlug: string, data: Partial<IWorkspaceTaskEscalationConfig>) {
    return this.patch(`/api/workspaces/${workspaceSlug}/tasks/escalation-config/`, data)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async notificationConfig(workspaceSlug: string): Promise<IWorkspaceTaskNotificationConfig> {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/notification-config/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async updateNotificationConfig(workspaceSlug: string, data: Partial<IWorkspaceTaskNotificationConfig>) {
    return this.patch(`/api/workspaces/${workspaceSlug}/tasks/notification-config/`, data)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async escalationHistory(workspaceSlug: string) {
    return this.get(`/api/workspaces/${workspaceSlug}/tasks/escalation-history/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }
}