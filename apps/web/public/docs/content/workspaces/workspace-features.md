---
title: Workspace features
description: Turn workspace features on and off, and understand why a feature might not be available in your workspace.
---

# Workspace features

Not every feature is switched on in a new workspace. This page explains why, and lists what an owner or admin can enable.

## Why a feature might not be available

Two separate things determine whether you can use a feature:

1. **Your plan.** Some features are included only on certain plans. If your plan does not include one, Plane shows an upgrade prompt where the feature would be.
2. **A workspace toggle.** Many features stay off until an owner or admin turns them on, even when your plan includes them. This is deliberate, so you can adopt features when your team is ready rather than all at once.

So if you cannot find a feature, check both: does your plan include it, and has an admin enabled it? Not every feature has a toggle, some are available as soon as your plan includes them.

> **Role:** Only owners and admins can turn features on or off. Feature changes are recorded in [audit logs](/workspaces-and-users/audit-logs).

## Features you can turn on

Each of these is a toggle in workspace settings.

| Feature                         | Default | Where to enable            | What it does                                                                              |
| ------------------------------- | ------- | -------------------------- | ----------------------------------------------------------------------------------------- |
| **Wiki**                        | On      | Settings → Wiki            | Workspace-wide documentation. Also manages page labels.                                   |
| **Plane AI**                    | On      | Settings → Plane AI        | AI features for everyone in the workspace.                                                |
| **Teamspaces**                  | Off     | Settings → Teamspaces      | Groups people with the projects they work in, and gives the team its own views and pages. |
| **Initiatives**                 | Off     | Settings → Initiatives     | Connects projects under a shared goal and tracks combined progress.                       |
| **Customers**                   | Off     | Settings → Customers       | Customer records and requests linked to delivery work.                                    |
| **Releases**                    | Off     | Settings → Releases        | Named versions that group work items across projects.                                     |
| **Project states**              | Off     | Settings → Project states  | Lifecycle states for projects themselves, so you can group and track projects.            |
| **Let members create projects** | Off     | Settings → Project states  | Lets members, not just owners and admins, create projects.                                |
| **Work item types**             | Off     | Settings → Work item types | Moves work item types to the workspace so they are shared across projects.                |
| **Work item hierarchy**         | Off     | Settings → Work item types | Defines which work item types can nest under which. Can't be turned off once on.          |
| **Native agents**               | Off     | Settings → Plane AI        | AI agents that work in your workspace. See [Agents](/ai/agents/overview).                 |
| **Applets**                     | Off     | Settings → Plane AI        | AI-generated live report pages.                                                           |

:::warning Some choices are one-way
Enabling **work item types** at the workspace level is not reversible: once types are workspace-managed, projects can no longer manage their own. **Work item hierarchy** and **workspace governance** are permanent too. Read those pages before enabling any of them.
:::

## Features enabled by your plan alone

These do not have a workspace toggle. When your plan includes them they simply appear, though you may still need the right role to use them:

- **Dashboards** and workspace **Analytics**
- **Workspace automations**
- **Audit logs**
- **Custom roles and permission groups**
- **Custom work item relations**
- **Group syncing** and **Identity (single sign-on)**

Plane Runner needs one more step once your plan includes it. Open **Workspace settings → Plane Runner** and click **Activate now** to install the Scripts app for the workspace. The **Scripts** and **Functions** tabs appear after that. If your plan doesn't include Plane Runner, the page shows an upgrade prompt instead.

## Workspace governance

**Workspace governance** is a separate, larger change. When enabled, configuration that normally lives in each project, including states, workflows, labels, templates, recurring work items, and automations, moves to the workspace so it can be standardized centrally.

Governance is **permanent once enabled** and involves a migration. See [Workspace governance](/workspace-administration/workspace-governance).

## Turning a feature off

Most toggles can be switched back off. Turning a feature off hides it rather than deleting your data, so the content is still there if you turn it back on.

The exceptions are the one-way changes noted above: workspace-level work item types, work item hierarchy, and workspace governance.

Turning **Teamspaces** off also takes away project access that members had only through a teamspace. Plane shows who would lose access and asks you to confirm before it turns teamspaces off. Teamspace pages and views are hidden, nothing is deleted, and turning teamspaces back on restores the access.

## Related

- [What is a workspace](/workspaces/overview)
- [What lives at the workspace level](/workspaces/overview#what-lives-at-the-workspace-level)
- [Workspace settings](/workspaces/workspace-settings)
- [Billing and plans](/workspaces-and-users/billing-and-plans)
