---
title: Workspace settings
description: A complete guide to every page in workspace settings, what each one does, and who can access it.
---

# Workspace settings

Workspace settings hold everything that applies across your whole workspace: its details, its people, its features, and the tools it connects to.

Open them from the workspace switcher or by going to **Settings**. The pages you see depend on your role, your plan, and which features are enabled, so your list may be shorter than the one below.

![Acme workspace settings on the General page, with the settings menu listing General, Members, Billing and plans and other pages](/images/workspaces/workspace-settings/workspace-settings-window.webp#border)

<!-- SCREENSHOT NEEDED: Workspace settings General page with the full sidebar visible, showing the group headings People and access, Work, Wiki, Plane AI, Connections, Security and Developers. The current image shows an older sidebar layout. -->

Project settings live separately, inside each project.

The sidebar groups pages by job. General and Billing and plans sit at the top without a heading.

## General and billing

| Page                  | What it does                                                                                          | Who can use it                                                           |
| --------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **General**           | Workspace name, logo, company size, timezone. Shows the workspace URL, and holds the delete option.   | Everyone can view; owners and admins can edit; only the owner can delete |
| **Billing and plans** | Your plan, subscription, and seats. See [How billing works](/workspaces-and-users/billing-and-plans). | Owner and admin                                                          |

## People and access

| Page                                      | What it does                                                                                                                            | Who can use it          |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| **Members**                               | Invite people, manage roles, handle pending invites, and view agents and apps. See [Members and invitations](/workspaces/members).      | Not guests              |
| **Workspace roles and permission groups** | Create and manage custom workspace roles and the permission groups they are built from. <Badge type="warning" text="Enterprise Grid" /> | Where available         |
| **Project roles and permission groups**   | The same for project-level roles. <Badge type="warning" text="Enterprise Grid" />                                                       | Where available         |
| **Permissions**                           | A read-only view of the permissions your own roles carry.                                                                               | Anyone, where available |

See [Roles and permissions](/roles-and-permissions/overview).

## Work

Some of these pages appear only when the matching feature is enabled. **States**, **Workflows**, and **Labels** at the workspace level require [workspace governance](/workspace-administration/workspace-governance).

| Page                     | What it does                                                                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Workspace Governance** | Centralize configuration at the workspace level. Permanent once enabled. See [Workspace governance](/workspace-administration/workspace-governance). |
| **Projects**             | Two tabs, **Project states** and **Project labels**, that apply to every project, plus the option to let members create projects.                    |
| **Teamspaces**           | Turn teamspaces on or off.                                                                                                                           |
| **Initiatives**          | Turn initiatives on or off, and manage initiative labels.                                                                                            |
| **Customers**            | Turn customers on or off.                                                                                                                            |
| **Releases**             | Turn releases on or off. See [Releases](/releases).                                                                                                  |
| **Worklogs**             | Review and download time logged across all projects.                                                                                                 |
| **Work item types**      | Workspace-level work item types, their properties, hierarchy, and governance. See [Work item types](/work-items/workspace-work-item-types).          |
| **States**               | The states shared by every governed project. See [States](/core-concepts/issues/states).                                                             |
| **Workflows**            | Workspace-level workflows and approvals. See [Workflows](/workflows-and-approvals/workflows).                                                        |
| **Labels**               | Create and manage workspace labels used to categorize and organize work items across projects.                                                       |
| **Templates**            | Manage project, work item, and page templates in one place.                                                                                          |
| **Relations**            | Create custom relation types for connecting work items.                                                                                              |
| **Automations**          | Workspace automations that apply across projects. See [Automations](/automations/overview).                                                          |
| **Plane Runner**         | Manage scripts and functions used by automations and workflows.                                                                                      |

Worklogs is limited to roles with worklog access.

## Wiki

| Page            | What it does             |
| --------------- | ------------------------ |
| **Wiki**        | Turn the wiki on or off. |
| **Page labels** | Manage page labels.      |

## Plane AI

| Page         | What it does                                                                                                            |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| **Plane AI** | Enable Plane AI. See [Plane AI](/ai/plane-ai).                                                                          |
| **Agents**   | Enable native agents. See [Agents](/ai/agents/overview).                                                                |
| **Applets**  | Enable applets, AI-generated live report pages.                                                                         |
| **Memory**   | Let Plane AI remember context from your workspace, its projects, and each member's own chats. See [Memory](/ai/memory). |

## Desk

**Desk** has its own group with a single page, where you turn the Desk app on for the workspace.

## Connections

| Page             | What it does                                                                                                                                                                         | Who can use it           |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ |
| **Integrations** | Browse and install integrations: GitHub, GitLab, Bitbucket, Slack, Sentry, HubSpot, and more. Its **Connectors** tab connects MCP servers so Plane AI can use tools from your stack. | Depends on your role     |
| **Imports**      | Bring work in from Jira, Jira Server, Linear, Asana, ClickUp, Notion, Confluence, and CSV.                                                                                           | Owner and admin          |
| **Exports**      | Export project data as CSV, Excel, or JSON, and download past exports.                                                                                                               | Roles with export access |

The group also holds **External connections** and **External queries**, which appear only when the Plane Connect feature is on.

## Security

| Page              | What it does                                                                                                                                           | Who can use it  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------- |
| **Identity**      | Domain verification and single sign-on (SAML, OIDC). Plane Cloud only. See [Single sign-on](/authentication/sso).                                      | Owner           |
| **Group syncing** | Map identity provider groups to roles and projects. See [IdP Group Sync](/authentication/group-sync).                                                  | Owner and admin |
| **Audit logs**    | Security-relevant activity across the workspace. See [Audit logs](/workspaces-and-users/audit-logs).                                                   | Owner and admin |
| **Argus**         | Find exposed credentials, PII, and sensitive data across your workspace. See [Sensitive data scanning](/workspaces-and-users/sensitive-data-scanning). | Where available |

## Developers

| Page              | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| **Webhooks**      | Send events from Plane to external services.                        |
| **Access Tokens** | Create tokens to authenticate API requests from external systems.   |
| **Secrets**       | Store sensitive values securely for use in scripts and automations. |

Webhooks and access tokens are limited to owners and admins. On self-hosted deployments, an instance administrator can disable access tokens entirely.

## Imports and exports

**Imports** bring work from another tool into your workspace. Each importer is listed on the Imports page and available according to your plan. Import only what your team still needs; old backlogs rarely need to follow you.

**Exports** produce a file of your project data in CSV, Excel, or JSON. An export covers the projects you have access to, not necessarily every project in the workspace, and past exports remain available to download.

## If a settings page is missing

A page you expect might be absent because:

- **Your role does not allow it.** Billing, webhooks, tokens, and audit logs are limited to owners and admins, and guests cannot open the members page.
- **Your plan does not include it.** Custom roles, audit logs, group syncing, identity, and several others depend on your plan.
- **The feature is switched off.** Many pages only appear once the feature is enabled. See [Workspace features](/workspaces/workspace-features).
- **It does not apply to your deployment.** Identity is Plane Cloud only; on self-hosted, authentication is configured for the whole instance.

## Related

- [What is a workspace](/workspaces/overview)
- [Workspace features](/workspaces/workspace-features)
- [Roles and permissions](/roles-and-permissions/overview)
- [Single sign-on](/authentication/sso)
- [IdP Group Sync](/authentication/group-sync)
- [Billing and plans](/workspaces-and-users/billing-and-plans)
