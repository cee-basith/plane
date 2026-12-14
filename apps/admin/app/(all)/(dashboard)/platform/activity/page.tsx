/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { observer } from "mobx-react";
import useSWR from "swr";
import { Button } from "@makeplane/propel/components/button";
import { PageWrapper } from "@/components/common/page-wrapper";
import { usePlatform } from "@/hooks/store";
import type { Route } from "./+types/page";

const PlatformActivityPage = observer(function PlatformActivityPage(_props: Route.ComponentProps) {
  const { activityPagination, fetchActivity } = usePlatform();
  useSWR("PLATFORM_ACTIVITY", () => fetchActivity());

  const rows = activityPagination?.results ?? [];

  return (
    <PageWrapper
      header={{
        title: "Activity",
        description: "Platform administration events across workspaces.",
      }}
    >
      <ul className="divide-y divide-subtle rounded-lg border border-subtle">
        {rows.map((e) => (
          <li key={e.id} className="px-4 py-3 text-body-xs-regular">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium text-primary">{e.event_type}</span>
              <span className="text-caption-sm-regular text-tertiary">
                {new Date(e.created_at).toLocaleString()}
              </span>
            </div>
            <div className="mt-1 text-secondary">
              {e.actor_email && <span>By {e.actor_email}</span>}
              {e.workspace_slug && (
                <span>
                  {e.actor_email ? " · " : ""}
                  Workspace {e.workspace_slug}
                </span>
              )}
            </div>
          </li>
        ))}
        {rows.length === 0 && <li className="px-4 py-6 text-tertiary">No activity recorded yet.</li>}
      </ul>
      {activityPagination?.next_page_results && (
        <div className="mt-4 flex justify-center">
          <Button
            variant="secondary"
            size="md"
            stretch="auto"
            onClick={() => fetchActivity({ cursor: activityPagination.next_cursor })}
            label="Load more"
          />
        </div>
      )}
    </PageWrapper>
  );
});

export const meta: Route.MetaFunction = () => [{ title: "Platform Activity - God Mode" }];

export default PlatformActivityPage;