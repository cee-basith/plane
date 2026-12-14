/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

// plane imports
import {
  AiStarFourOutline,
  AnalyticsOutline,
  ImageOutline,
  LockOutline,
  MailOutline,
  ProjectsOutline,
  SettingsOutline,
  SubscribeOutline,
  UserOutline,
  WorkspaceOutline,
} from "@makeplane/propel/icons";
// types
import type { TSidebarMenuItem } from "./types";

export type TCoreSidebarMenuKey =
  | "platform"
  | "platformUsers"
  | "platformProjects"
  | "platformActivity"
  | "general"
  | "email"
  | "workspace"
  | "authentication"
  | "ai"
  | "image";

export const coreSidebarMenuLinks: Record<TCoreSidebarMenuKey, TSidebarMenuItem> = {
  platform: {
    Icon: AnalyticsOutline,
    name: "Dashboard",
    description: "Overview of this Plane instance.",
    href: `/platform/`,
  },
  platformUsers: {
    Icon: UserOutline,
    name: "Users",
    description: "All users across workspaces.",
    href: `/platform/users/`,
  },
  platformProjects: {
    Icon: ProjectsOutline,
    name: "Projects",
    description: "All projects across workspaces.",
    href: `/platform/projects/`,
  },
  platformActivity: {
    Icon: SubscribeOutline,
    name: "Activity",
    description: "Platform administration activity.",
    href: `/platform/activity/`,
  },
  general: {
    Icon: SettingsOutline,
    name: "General",
    description: "Identify your instances and get key details.",
    href: `/general/`,
  },
  email: {
    Icon: MailOutline,
    name: "Email",
    description: "Configure your SMTP controls.",
    href: `/email/`,
  },
  workspace: {
    Icon: WorkspaceOutline,
    name: "Workspaces",
    description: "Manage all workspaces on this instance.",
    href: `/workspace/`,
  },
  authentication: {
    Icon: LockOutline,
    name: "Authentication",
    description: "Configure authentication modes.",
    href: `/authentication/`,
  },
  ai: {
    Icon: AiStarFourOutline,
    name: "Artificial intelligence",
    description: "Configure your OpenAI creds.",
    href: `/ai/`,
  },
  image: {
    Icon: ImageOutline,
    name: "Images in Plane",
    description: "Allow third-party image libraries.",
    href: `/image/`,
  },
};
