/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { observer } from "mobx-react";
import useSWR from "swr";
import { PageWrapper } from "@/components/common/page-wrapper";
import { Skeleton } from "@plane/blocks/skeleton";
import { usePlatform } from "@/hooks/store";
import type { Route } from "./+types/page";

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg border border-subtle bg-layer-2 px-4 py-3">
      <div className="text-heading-md-semibold text-primary">{value}</div>
      <div className="text-body-xs-regular text-tertiary">{label}</div>
    </div>
  );
}

const PlatformDashboardPage = observer(function PlatformDashboardPage(_props: Route.ComponentProps) {
  const { dashboard, loader, fetchDashboard } = usePlatform();
  useSWR("PLATFORM_DASHBOARD", () => fetchDashboard());

  const loading = loader === "init-loader" && !dashboard;

  return (
    <PageWrapper
      header={{
        title: "Dashboard",
        description: "Monitor every workspace, project, and user on this Plane instance.",
      }}
    >
      {loading ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-16 rounded-lg">
              <Skeleton.Item height="100%" />
            </Skeleton>
          ))}
        </div>
      ) : dashboard ? (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Total workspaces" value={dashboard.totals.workspaces} />
          <StatCard label="Total projects" value={dashboard.totals.projects} />
          <StatCard label="Unique users" value={dashboard.totals.unique_users} />
          <StatCard label="Active projects" value={dashboard.totals.active_projects} />
        </div>
      ) : null}
    </PageWrapper>
  );
});

export const meta: Route.MetaFunction = () => [{ title: "Dashboard - God Mode" }];

export default PlatformDashboardPage;