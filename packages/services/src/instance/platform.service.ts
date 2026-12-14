/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { API_BASE_URL } from "@plane/constants";
import type {
  IPlatformDashboard,
  IPlatformUserRow,
  IPlatformWorkspaceRow,
  TPlatformPaginatedActivity,
  TPlatformPaginatedProjects,
  TPlatformPaginatedUsers,
  TPlatformPaginatedWorkspaces,
} from "@plane/types";
import { APIService } from "../api.service";

export class PlatformInstanceService extends APIService {
  constructor(BASE_URL?: string) {
    super(BASE_URL || API_BASE_URL);
  }

  async dashboard(): Promise<IPlatformDashboard> {
    return this.get("/api/instances/platform/dashboard/")
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async listWorkspaces(params?: {
    cursor?: string;
    search?: string;
    status?: "active" | "suspended";
  }): Promise<TPlatformPaginatedWorkspaces> {
    return this.get("/api/instances/platform/workspaces/", { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async suspendWorkspace(workspaceId: string): Promise<IPlatformWorkspaceRow> {
    return this.post(`/api/instances/platform/workspaces/${workspaceId}/suspend/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async activateWorkspace(workspaceId: string): Promise<IPlatformWorkspaceRow> {
    return this.post(`/api/instances/platform/workspaces/${workspaceId}/activate/`)
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async listUsers(params?: {
    cursor?: string;
    search?: string;
    workspace?: string;
  }): Promise<TPlatformPaginatedUsers> {
    return this.get("/api/instances/platform/users/", { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async setUserActive(userId: string, is_active: boolean): Promise<IPlatformUserRow> {
    return this.post(`/api/instances/platform/users/${userId}/status/`, { is_active })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async listProjects(params?: {
    cursor?: string;
    search?: string;
    workspace?: string;
    status?: "active" | "archived";
  }): Promise<TPlatformPaginatedProjects> {
    return this.get("/api/instances/platform/projects/", { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }

  async listActivity(params?: { cursor?: string; workspace?: string }): Promise<TPlatformPaginatedActivity> {
    return this.get("/api/instances/platform/activity/", { params })
      .then((r) => r?.data)
      .catch((e) => {
        throw e?.response?.data;
      });
  }
}