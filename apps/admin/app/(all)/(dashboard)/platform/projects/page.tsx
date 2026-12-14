/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useState } from "react";
import { observer } from "mobx-react";
import useSWR from "swr";
import { Button } from "@makeplane/propel/components/button";
import { Input } from "@makeplane/propel/components/input";
import { PageWrapper } from "@/components/common/page-wrapper";
import { usePlatform } from "@/hooks/store";
import type { Route } from "./+types/page";

const PlatformProjectsPage = observer(function PlatformProjectsPage(_props: Route.ComponentProps) {
  const { projectsPagination, fetchProjects } = usePlatform();
  const [search, setSearch] = useState("");
  useSWR("PLATFORM_PROJECTS", () => fetchProjects());

  const rows = projectsPagination?.results ?? [];

  return (
    <PageWrapper
      header={{
        title: "Projects",
        description: "Search and browse projects across all workspaces.",
      }}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <Input
          size="md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or identifier"
        />
        <Button
          variant="primary"
          size="md"
          stretch="auto"
          onClick={() => fetchProjects({ search: search || undefined })}
          label="Search"
        />
      </div>
      <div className="overflow-x-auto rounded-lg border border-subtle">
        <table className="w-full min-w-[720px] text-left text-body-xs-regular">
          <thead className="bg-layer-2 text-tertiary">
            <tr>
              <th className="px-3 py-2 font-medium">Project</th>
              <th className="px-3 py-2 font-medium">Workspace</th>
              <th className="px-3 py-2 font-medium">Lead</th>
              <th className="px-3 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="border-t border-subtle">
                <td className="px-3 py-2">
                  <div className="text-body-xs-medium text-primary">{p.name}</div>
                  <div className="text-caption-sm-regular text-tertiary">{p.identifier}</div>
                </td>
                <td className="px-3 py-2 text-secondary">{p.workspace_name}</td>
                <td className="px-3 py-2 text-secondary">{p.lead?.email ?? "—"}</td>
                <td className="px-3 py-2 capitalize text-secondary">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {projectsPagination?.next_page_results && (
        <div className="mt-4 flex justify-center">
          <Button
            variant="secondary"
            size="md"
            stretch="auto"
            onClick={() =>
              fetchProjects({ cursor: projectsPagination.next_cursor, search: search || undefined })
            }
            label="Load more"
          />
        </div>
      )}
    </PageWrapper>
  );
});

export const meta: Route.MetaFunction = () => [{ title: "Platform Projects - God Mode" }];

export default PlatformProjectsPage;