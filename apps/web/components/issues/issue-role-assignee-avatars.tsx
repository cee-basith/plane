/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { observer } from "mobx-react";
import { Avatar } from "@makeplane/propel/components/avatar";
import { AvatarGroup } from "@makeplane/propel/components/avatar-group";
import { MembersOutline } from "@makeplane/propel/icons";
import type { TIssue } from "@plane/types";
import { getFileURL, getIssueRoleAssigneeUserIds } from "@plane/utils";
import { ButtonAvatars } from "@/components/dropdowns/member/avatar";
import { useMember } from "@/hooks/store/use-member";

type Props = {
  issue: Pick<TIssue, "frontend_assignee_id" | "backend_assignee_id" | "qa_assignee_id">;
  /** When set, used instead of role fields on `issue` (e.g. while project settings are still loading). */
  userIds?: string[];
  max?: number;
};

export const IssueRoleAssigneeAvatars = observer(function IssueRoleAssigneeAvatars(props: Props) {
  const { issue, userIds: userIdsOverride, max = 2 } = props;
  const { getUserDetails, memberMap } = useMember();
  const userIds = userIdsOverride ?? getIssueRoleAssigneeUserIds(issue);

  for (const userId of userIds) {
    void memberMap[userId];
  }

  if (!userIds.length) {
    return <ButtonAvatars showTooltip userIds={null} icon={MembersOutline} size="xs" max={max} />;
  }

  // Match `MemberSelect`'s avatar-group trigger: render a face per id even before the member map
  // resolves, instead of falling back to the outline icon.
  return (
    <AvatarGroup size="xs" max={max} total={userIds.length}>
      {userIds.slice(0, max + 1).map((userId) => {
        const userDetails = getUserDetails(userId);
        return (
          <Avatar
            key={userId}
            src={getFileURL(userDetails?.avatar_url ?? "")}
            alt={userDetails?.display_name ?? ""}
            tooltip={false}
          />
        );
      })}
    </AvatarGroup>
  );
});