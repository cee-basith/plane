/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { set } from "lodash-es";
import { action, makeObservable, observable, runInAction } from "mobx";
import { PlatformInstanceService } from "@plane/services";
import type {
  IPlatformDashboard,
  IPlatformWorkspaceRow,
  TLoader,
  TPlatformPaginatedActivity,
  TPlatformPaginatedProjects,
  TPlatformPaginatedUsers,
} from "@plane/types";
import type { RootStore } from "@/store/root.store";

export interface IPlatformStore {
  loader: TLoader;
  dashboard: IPlatformDashboard | undefined;
  usersPagination: TPlatformPaginatedUsers | undefined;
  projectsPagination: TPlatformPaginatedProjects | undefined;
  activityPagination: TPlatformPaginatedActivity | undefined;
  fetchDashboard: () => Promise<IPlatformDashboard>;
  fetchUsers: (params?: { search?: string; workspace?: string; cursor?: string }) => Promise<void>;
  fetchProjects: (params?: { search?: string; workspace?: string; status?: string; cursor?: string }) => Promise<void>;
  fetchActivity: (params?: { workspace?: string; cursor?: string }) => Promise<void>;
  suspendWorkspace: (workspaceId: string) => Promise<IPlatformWorkspaceRow>;
  activateWorkspace: (workspaceId: string) => Promise<IPlatformWorkspaceRow>;
  setUserActive: (userId: string, isActive: boolean) => Promise<void>;
}

export class PlatformStore implements IPlatformStore {
  loader: TLoader = "init-loader";
  dashboard: IPlatformDashboard | undefined = undefined;
  usersPagination: TPlatformPaginatedUsers | undefined = undefined;
  projectsPagination: TPlatformPaginatedProjects | undefined = undefined;
  activityPagination: TPlatformPaginatedActivity | undefined = undefined;
  private service = new PlatformInstanceService();

  constructor(private _store: RootStore) {
    makeObservable(this, {
      loader: observable,
      dashboard: observable,
      usersPagination: observable,
      projectsPagination: observable,
      activityPagination: observable,
      fetchDashboard: action,
      fetchUsers: action,
      fetchProjects: action,
      fetchActivity: action,
      suspendWorkspace: action,
      activateWorkspace: action,
      setUserActive: action,
    });
  }

  fetchDashboard = async () => {
    try {
      this.loader = this.dashboard ? "mutation" : "init-loader";
      const data = await this.service.dashboard();
      runInAction(() => {
        this.dashboard = data;
      });
      return data;
    } finally {
      this.loader = "loaded";
    }
  };

  fetchUsers = async (params?: { search?: string; workspace?: string; cursor?: string }) => {
    try {
      this.loader = "mutation";
      const data = await this.service.listUsers(params);
      runInAction(() => {
        if (params?.cursor) {
          const prev = this.usersPagination?.results ?? [];
          set(this, "usersPagination", { ...data, results: [...prev, ...data.results] });
        } else {
          this.usersPagination = data;
        }
      });
    } finally {
      this.loader = "loaded";
    }
  };

  fetchProjects = async (params?: { search?: string; workspace?: string; status?: string; cursor?: string }) => {
    try {
      this.loader = "mutation";
      const data = await this.service.listProjects({
        ...params,
        status: params?.status as "active" | "archived" | undefined,
      });
      runInAction(() => {
        if (params?.cursor) {
          const prev = this.projectsPagination?.results ?? [];
          set(this, "projectsPagination", { ...data, results: [...prev, ...data.results] });
        } else {
          this.projectsPagination = data;
        }
      });
    } finally {
      this.loader = "loaded";
    }
  };

  fetchActivity = async (params?: { workspace?: string; cursor?: string }) => {
    try {
      this.loader = "mutation";
      const data = await this.service.listActivity(params);
      runInAction(() => {
        if (params?.cursor) {
          const prev = this.activityPagination?.results ?? [];
          set(this, "activityPagination", { ...data, results: [...prev, ...data.results] });
        } else {
          this.activityPagination = data;
        }
      });
    } finally {
      this.loader = "loaded";
    }
  };

  suspendWorkspace = async (workspaceId: string) => {
    const row = await this.service.suspendWorkspace(workspaceId);
    runInAction(() => {
      if (this.dashboard) {
        this.dashboard = {
          ...this.dashboard,
          workspaces: this.dashboard.workspaces.map((w) => (w.id === workspaceId ? row : w)),
        };
      }
    });
    return row;
  };

  activateWorkspace = async (workspaceId: string) => {
    const row = await this.service.activateWorkspace(workspaceId);
    runInAction(() => {
      if (this.dashboard) {
        this.dashboard = {
          ...this.dashboard,
          workspaces: this.dashboard.workspaces.map((w) => (w.id === workspaceId ? row : w)),
        };
      }
    });
    return row;
  };

  setUserActive = async (userId: string, isActive: boolean) => {
    await this.service.setUserActive(userId, isActive);
    runInAction(() => {
      if (this.usersPagination) {
        this.usersPagination = {
          ...this.usersPagination,
          results: this.usersPagination.results.map((u) => (u.id === userId ? { ...u, is_active: isActive } : u)),
        };
      }
    });
  };
}