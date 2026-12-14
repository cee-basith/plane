/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { API_BASE_URL } from "@plane/constants";
import type {
  IWorkspaceBiCrossProjectRow,
  IWorkspaceBiDashboard,
  IWorkspaceBiProjectAnalytics,
  IWorkspaceBiTeamAnalytics,
  IWorkspaceCustomReport,
  IWorkspaceScheduledReport,
} from "@plane/types";
import { APIService } from "@/services/api.service";

export class WorkspaceInsightsService extends APIService {
  constructor() {
    super(API_BASE_URL);
  }

  async dashboard(workspaceSlug: string, params?: Record<string, string | undefined>): Promise<IWorkspaceBiDashboard> {
    return this.get(`/api/workspaces/${workspaceSlug}/insights/dashboard/`, { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async projectAnalytics(
    workspaceSlug: string,
    projectId: string,
    params?: Record<string, string | undefined>
  ): Promise<IWorkspaceBiProjectAnalytics> {
    return this.get(`/api/workspaces/${workspaceSlug}/insights/projects/${projectId}/`, { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async team(workspaceSlug: string, params?: Record<string, string | undefined>): Promise<IWorkspaceBiTeamAnalytics> {
    return this.get(`/api/workspaces/${workspaceSlug}/insights/team/`, { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async crossProject(
    workspaceSlug: string,
    params?: Record<string, string | undefined>
  ): Promise<{ projects: IWorkspaceBiCrossProjectRow[]; count: number }> {
    return this.get(`/api/workspaces/${workspaceSlug}/insights/cross-project/`, { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async listReports(workspaceSlug: string): Promise<IWorkspaceCustomReport[]> {
    return this.get(`/api/workspaces/${workspaceSlug}/insights/reports/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async saveReport(workspaceSlug: string, data: Partial<IWorkspaceCustomReport>) {
    return this.post(`/api/workspaces/${workspaceSlug}/insights/reports/`, data)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async deleteReport(workspaceSlug: string, reportId: string) {
    return this.delete(`/api/workspaces/${workspaceSlug}/insights/reports/${reportId}/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async runReport(workspaceSlug: string, reportId: string, format: string) {
    return this.post(`/api/workspaces/${workspaceSlug}/insights/reports/${reportId}/run/`, { format })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async exportReport(workspaceSlug: string, reportId: string, format: "csv" | "excel" | "pdf"): Promise<Blob> {
    return this.post(
      `/api/workspaces/${workspaceSlug}/insights/reports/${reportId}/run/`,
      { format },
      { responseType: "blob" }
    )
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async listSchedules(workspaceSlug: string): Promise<IWorkspaceScheduledReport[]> {
    return this.get(`/api/workspaces/${workspaceSlug}/insights/scheduled-reports/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async saveSchedule(workspaceSlug: string, data: Partial<IWorkspaceScheduledReport>) {
    return this.post(`/api/workspaces/${workspaceSlug}/insights/scheduled-reports/`, data)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async deliveryHistory(workspaceSlug: string) {
    return this.get(`/api/workspaces/${workspaceSlug}/insights/scheduled-deliveries/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }
}