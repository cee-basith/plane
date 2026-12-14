---
title: Roles and permissions
description: Understand how roles, permissions, and access control work in Plane — including system roles, custom roles, conditional grants, and how access is evaluated across workspaces, projects, and teamspaces.
---

# Roles and permissions

Plane uses a layered access control system to determine what every user can see and do. This page explains how that system works conceptually so you can design role assignments confidently.

If you're looking for what a specific role can or can't do, see the [Permissions matrix](/roles-and-permissions/permissions-matrix). If you want a list of system roles, see [Member roles](/roles-and-permissions/member-roles). If you want to perform a task, see the how-to guides linked at the bottom of this page.

## Essential differences between RBAC and GAC

RBAC is the default inside Plane. GAC lets you define roles with fine-grained permissions.

**Role-Based Access Control (RBAC)**  
Every user holds a role—either a system-defined one like Owner, Admin, Member, Guest, Contributor, or Commenter or a [custom one](/roles-and-permissions/custom-roles)—and that role carries a defined set of permissions. All of our plans come with pre-set system-defined roles.

**Granular Access Control (GAC)**  
GAC unlocks custom roles, each composed of one or more [permission groups](/roles-and-permissions/permission-schemes). This lets you go beyond system-defined roles to create and control exactly what a role can and cannot do.

:::tip
Owner, Member, and Guest are available on all plans. Other system-defined roles are exclusive to the Business plan and higher. See [Plan availability](/roles-and-permissions/overview#plan-availability).
:::

## What changed from earlier versions

Three things were renamed or restructured:

- **"Workspace Admin" is now called "Workspace Owner."**
- **"Project Member" is now called "Contributor."**
- **"Guest view access to Guests" is now the Commenter role.** Previously, you toggled "Grant guest users view access to all the project work items" on a Guest. Now, instead of toggling, you assign the user the Commenter role. The role gives view access to project content plus the ability to add comments.

If you've used Plane before, your existing assignments are mapped automatically — no action required.

## Scope hierarchy

Plane's permission system operates at three scopes:

```
Workspace
  ├── Project
  │     ├── Work items, Modules, Cycles
  │     ├── Pages, Views, Intake
  │     └── Labels, States, Estimates, ...
  ├── Teamspace ──(grants access to)──► Project
  ├── Wiki, Initiatives, Releases, Dashboards
  └── Integrations, Webhooks, Analytics, ...
```

Permissions inherit upward. If a user has Admin on a project, they have access to everything inside that project. If a user has Admin on the workspace, they have access to all projects and their content.

## Roles, permission groups, and how they fit together

A **role** is what you assign to a user. A **permission group** is a named bundle of permissions that a role is built from.

System roles ship with a single matching group. For example, the "Workspace Owner" role uses the "Workspace Owner" group. Custom roles can compose from one group or several. The role's effective permissions are the union of all groups attached to it.

This design exists so admins can build roles by combining focused, reusable bundles rather than ticking hundreds of individual checkboxes for every role.

You manage roles and permission groups in **Workspace settings** under **People and access**. Earlier versions of these docs called permission groups "permission schemes". The word "scheme" still appears in page addresses and in the API.

## Plan availability

Different roles and capabilities are available on different plans.

| Capability                                   | Free | Pro | Business | Enterprise |
| -------------------------------------------- | ---- | --- | -------- | ---------- |
| Workspace Owner, Member, Guest               | ✓    | ✓   | ✓        | ✓          |
| Project Admin, Contributor, Commenter, Guest | ✓    | ✓   | ✓        | ✓          |
| **Workspace Admin role**                     | —    | —   | ✓        | ✓          |
| **Custom roles**                             | —    | —   | —        | ✓          |
| **Custom permission groups**                 | —    | —   | —        | ✓          |

## Conditional grants

Some permissions only apply when a condition is met. In the permission group editor you set a condition in the **When** section under a permission. These are the conditions:

- **Creator** (**User is the creator**): the user must have created the resource. A Contributor can delete work items they created, but not work items created by others.
- **Lead** (**User is the lead**): the user must be the lead of the teamspace. A teamspace Member can edit teamspace settings only if they're the lead.
- **Members can create projects** (**The workspace allows members to create projects**): applies to **Create Projects**. The permission works only while the [Let members create projects](/roles-and-permissions/member-roles#let-members-create-projects) setting is on.

When permissions combine, an unconditional grant always wins over a conditional one. If a user holds **Delete Work Items** with no condition from one permission group and **Delete Work Items** limited to **User is the creator** from another, they can delete any work item. The unconditional grant takes effect and the condition is irrelevant.

To set conditions, see [Limit a permission with the When options](/roles-and-permissions/permission-schemes#limit-a-permission-with-the-when-options).

## How permission checks work

When a user attempts an action, the system evaluates access in a fixed order, starting at the most specific scope and walking upward.

1. **Role permissions** on this scope:
   - Unconditional match → allowed.
   - Conditional match → check the condition (creator, lead). If it's satisfied, allowed.
2. **Link relations** — does the user have access via a Teamspace linked to this project?
3. **Inherit from parent scope** — repeat the same checks one level up (project → workspace).
4. If nothing matched after walking the full chain → **denied by default**.

A few worked examples make this concrete.

**Can Bob edit work items?** Bob has the Contributor role on the project. The system finds Bob's Contributor role on the project, sees that Contributor includes permission to edit work items, and allows the edit.

**Can Carol delete modules?** Carol has the Contributor role on the project. Contributor can delete modules only when they created them. The system checks whether Carol created the module. If yes, allowed. If no, denied.

**Can Dave (a workspace Admin with no project membership) view work items?** No project-level grant exists for Dave. The system walks up to the workspace, finds Dave's Admin role, which includes wildcard access to all project resource types, and allows the view.

## How workspace, project, and teamspace roles interact

Permissions check from the most specific scope upward, which means workspace-level roles can grant project-level access without an explicit project membership.

**Workspace Owners and Admins** have wildcard grants over all project resource types. They can access any project's content without being added to it explicitly. Removing a workspace Owner or Admin from a project has no functional effect — their workspace role still grants access via inheritance.

**Auto-join role mapping.** When a workspace member joins a public project, their project role is derived from their workspace role:

| Workspace role        | → Project role |
| --------------------- | -------------- |
| Owner                 | Admin          |
| Admin                 | Admin          |
| Member or custom role | Contributor    |
| Guest                 | Guest          |

**Teamspace → project link relations.** A teamspace can be linked to one or more projects. The link always grants the Contributor role. All teamspace members get Contributor on the linked project without a separate project membership being created, and a direct project role is not rewritten. A user can have both a direct project membership and teamspace-derived access — both are evaluated, and access resolves to whichever permits the action.

**Guest ceiling.** Workspace Guests are restricted from receiving high-privilege project roles. When you add a workspace Guest to a project, you can only assign them the Guest or Commenter role — both default and custom project roles beyond these are blocked. Attempting to assign Admin, Contributor, or any custom project role returns an error. This prevents privilege escalation through project assignment.

## See your own permissions

To check what your own roles allow, open **Workspace settings** and, under **People and access**, click **Permissions**. The page shows only the roles assigned to you. It has two read-only tabs:

- **Workspace permissions** lists the permissions your workspace role grants.
- **Project permissions** lists your permissions in one project. Use the **Your role and permissions in** picker to choose the project. The picker lists the projects you've joined.

<!-- SCREENSHOT NEEDED: Workspace settings > Permissions on the Project permissions tab, with the "Your role and permissions in" picker showing a project, the elevation banner above the table, and the permissions table with ticks, crosses, and one Limited row. -->

Each table has a **Permissions** column and a column headed with your role name. A tick means your role grants the permission. A cross means it doesn't. **Limited** means the permission applies only in some cases. Hover over **Limited** to see the condition, for example "when user is the creator". Use the search box above the table to find a permission or a group of permissions.

If you're a workspace Owner or Admin and your role in the selected project is lower than Admin, a banner reads "As a Workspace Admin, your permissions in this project are elevated beyond your assigned role." It names your own workspace role, Owner or Admin. If you haven't joined any project, the **Project permissions** tab shows "You're not part of any project yet."

## Caching and timing

Permission decisions are cached per user for 5 minutes, and role definitions are cached for 24 hours. When an admin changes a user's role or modifies a role definition, the relevant caches are invalidated immediately. The user's next request fetches fresh permissions.

## Audit trail

Plane records role and permission changes in the workspace [audit log](/workspaces-and-users/audit-logs) under the **Permission** category. The log records:

- Creating, editing, and deleting custom workspace roles and custom project roles.
- Creating, editing, and deleting permission groups.
- Attaching a permission group to a role, and removing one.
- Changing a member's role in the workspace or in a project.

Each entry shows who made the change and when. Workspace Owners and Admins can use the log for compliance reporting and access troubleshooting.

## Where to go next

- For lookups about what a specific role can do, see the [Permissions matrix](/roles-and-permissions/permissions-matrix).
- For the system role catalog, see [Member roles](/roles-and-permissions/member-roles).
- To add and manage workspace members, see [Manage workspace members](/core-concepts/workspaces/members).
- To add and manage project members, see [Manage project members](/core-concepts/projects/manage-project-members).
- To create custom roles, see [Create custom roles](/roles-and-permissions/custom-roles).
- To build reusable permission bundles, see [Permission groups](/roles-and-permissions/permission-schemes).
- To see what your own roles allow, see [See your own permissions](#see-your-own-permissions).
- To hide sensitive work items from people outside a chosen group of roles and members, see [Work item security](/work-items/work-item-security).
