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
import { setPromiseToast } from "@plane/blocks/toast";
import { usePlatform } from "@/hooks/store";
import type { Route } from "./+types/page";

const PlatformUsersPage = observer(function PlatformUsersPage(_props: Route.ComponentProps) {
  const { usersPagination, fetchUsers, setUserActive } = usePlatform();
  const [search, setSearch] = useState("");
  useSWR("PLATFORM_USERS", () => fetchUsers());

  const loadMore = () => {
    if (usersPagination?.next_cursor) fetchUsers({ cursor: usersPagination.next_cursor, search: search || undefined });
  };

  const toggleActive = (userId: string, next: boolean) => {
    setPromiseToast(setUserActive(userId, next), {
      loading: "Updating user",
      success: { title: "Saved", message: () => "User updated" },
      error: { title: "Error", message: () => "Could not update user" },
    });
  };

  const onSearch = () => fetchUsers({ search: search || undefined });

  const rows = usersPagination?.results ?? [];

  return (
    <PageWrapper
      header={{
        title: "Users",
        description: "Every user with workspace membership on this instance.",
      }}
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <Input
          size="md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by email or name"
        />
        <Button variant="primary" size="md" stretch="auto" onClick={onSearch} label="Search" />
      </div>
      <div className="overflow-x-auto rounded-lg border border-subtle">
        <table className="w-full min-w-[720px] text-left text-body-xs-regular">
          <thead className="bg-layer-2 text-tertiary">
            <tr>
              <th className="px-3 py-2 font-medium">User</th>
              <th className="px-3 py-2 font-medium">Workspaces</th>
              <th className="px-3 py-2 font-medium">Status</th>
              <th className="px-3 py-2 font-medium" />
            </tr>
          </thead>
          <tbody>
            {rows.map((u) => (
              <tr key={u.id} className="border-t border-subtle">
                <td className="px-3 py-2">
                  <div className="text-body-xs-medium text-primary">{u.display_name || u.email}</div>
                  <div className="text-caption-sm-regular text-tertiary">{u.email}</div>
                </td>
                <td className="max-w-xs px-3 py-2 text-secondary">
                  {u.workspaces.map((w) => w.slug).join(", ") || "—"}
                </td>
                <td className="px-3 py-2 capitalize text-secondary">{u.is_active ? "active" : "deactivated"}</td>
                <td className="px-3 py-2 text-right">
                  <Button
                    variant="secondary"
                    size="sm"
                    stretch="auto"
                    onClick={() => toggleActive(u.id, !u.is_active)}
                    label={u.is_active ? "Deactivate" : "Activate"}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {usersPagination?.next_page_results && (
        <div className="mt-4 flex justify-center">
          <Button variant="secondary" size="md" stretch="auto" onClick={loadMore} label="Load more" />
        </div>
      )}
    </PageWrapper>
  );
});

export const meta: Route.MetaFunction = () => [{ title: "Platform Users - God Mode" }];

export default PlatformUsersPage;