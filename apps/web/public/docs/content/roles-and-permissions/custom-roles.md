---
title: Custom roles
description: Create custom workspace and project roles tailored to your organization. Compose roles from permission groups, base them on system roles, and assign them to members.
---

# Custom roles <Badge type="warning" text="Enterprise Grid" />

Custom roles let you define exactly what users in your workspace can do.

Build a "Release Manager" role that can publish but not delete, a "QA Reviewer" who can comment and edit but not create, or anything else your organization needs.

For background, see [Roles and permissions](/roles-and-permissions/overview). To understand permission groups (the building blocks of custom roles), see [Permission groups](/roles-and-permissions/permission-schemes).

![Workspace roles & permission groups settings on the Roles tab, with the system roles Owner, Admin, Member and Guest and the custom role Billing administrator, each with its member and permission group counts](/images/roles-and-permissions/custom-roles/workspace-roles-list.webp#border)

## Where to find roles

Open **Workspace settings** and, under **People and access**, choose one of two pages:

- **Workspace roles & permission groups** for workspace roles.
- **Project roles & permission groups** for project roles.

The **Roles** tab lists every role. Each role card shows its name and description, a **System** badge on roles that ship with Plane, an **Active** or **Inactive** badge, and how many members and permission groups the role has.

On the workspace page, an **Audience** tab also appears when [Work item security](/work-items/work-item-security) is on.

## Create a custom workspace role

Custom workspace roles control access to workspace-level resources: settings, members, integrations, the wiki, and more.

1. Go to **Workspace settings > People and access > Workspace roles & permission groups**.
2. Click the **Roles** tab.
3. Click **Create Role** in the top right.
4. In the **Create new role** dialog:
   - Enter a **Role title** (for example, "Billing Administrator"). Required, up to 100 characters.
   - Add an optional **Description** to clarify the role's purpose.

   ![Create new role dialog with the role title Security auditor and a description, and Cancel and Create role buttons](/images/roles-and-permissions/custom-roles/create-role-dialog.webp#border)

5. Click **Create role**.

The role is created with no permissions attached. Plane opens the role's detail page, where you can attach permission groups.

## Create a custom project role

Custom project roles control access within projects.

1. Go to **Workspace settings > People and access > Project roles & permission groups**.
2. Click the **Roles** tab.
3. Click **Create Role**.
4. Enter the **Role title** and **Description**.
5. Click **Create role**.

## Attach permission groups to a role

A role's effective permissions are the combined set of all permission groups attached to it.

1. Open the role from the **Roles** tab.
2. In the **Permission Groups** section, click **Manage permission group**. This button appears only on custom roles.
3. In the **Permission Groups** panel on the right, check one or more groups. Use **Search** to find a group by name:
   - System groups (for example, **Workspace Member**, **Workspace Admin**, **Project Contributor**) come pre-built and can't be modified.
   - Custom groups can be created and edited. See [Permission groups](/roles-and-permissions/permission-schemes).

   ![Release manager role with Project Contributor and Release publishing under Permission Groups, and the Permission Groups panel open on the right with both checked](/images/roles-and-permissions/custom-roles/role-permission-groups.webp#border)

4. Click **Save**. It stays disabled until you change the selection. **Discard** resets the selection.

The role now has all permissions from the selected groups. If one group lets people edit work items and another lets them edit only the work items they created, the unconditional permission wins. The role can edit any work item.

## Edit a custom role

1. Go to **Workspace roles & permission groups** or **Project roles & permission groups** under **People and access**.
2. Click the **…** menu next to the role.
3. Select **Edit role**.
4. In the **Edit role details** dialog, update the **Role title** or **Description**.
5. Click **Save changes**.

To change which permission groups the role has, open the role and click **Manage permission group**. See [Attach permission groups to a role](#attach-permission-groups-to-a-role).

Changes take effect immediately for all members assigned the role.

## Disable and enable a custom role

Disable a role when you want to stop using it without deleting it. A disabled role shows an **Inactive** badge and no longer appears in the role pickers when you invite people or change someone's role.

To disable a role:

1. Click the **…** menu next to the role.
2. Select **Disable role**.
3. In the **Disable "role name"?** dialog:
   - If the role has members, Plane asks you to reassign them. Choose a role in **Reassign members to**, then click **Reassign and Disable**. The list shows active roles only.
   - If the role has no members, click **Disable**.

To enable a role again, open the **…** menu on the inactive role, select **Enable role**, and click **Enable**. The role becomes active and can be assigned to members.

## Delete a custom role

1. Click the **…** menu next to the role.
2. Select **Delete role**.
3. If members are assigned the role, choose a replacement in **Reassign members to**. All affected members are reassigned to it. Then click **Reassign and Delete**. If no members have the role, click **Delete**.

Deleting a role is permanent and can't be undone.

::: warning System roles can't be changed
System roles (the ones with a **System** badge) have no **…** menu, so you can't edit, disable, or delete them.
:::

## Constraints on custom roles

A few rules govern what custom roles can and cannot do:

- **No full access.** A custom role gets its permissions from permission groups, and a permission group can't grant full access.
- **Workspace-scoped.** Custom roles are defined per workspace. They don't propagate to other workspaces.
- **Counted as paid seats.** Members assigned custom roles count as paid seats for billing.

<!-- HOLD: The previous text said custom roles cannot grant Delete Workspace or Transfer Ownership because those are reserved for Owner. Code at origin/preview does not support that: the permission group editor lists both as ordinary permissions and the app API does not reject them in a custom group. The v2 API only stops callers from granting permissions they do not hold themselves. Confirm the intended rule with the permissions team before documenting either way. -->

## Base a custom role on a system role

A common pattern is to create a custom role that's "system role X plus extra permissions." For example, a "Senior Contributor" role that has all Contributor permissions plus the ability to manage labels and states.

1. Create the new role with a title and description.
2. Attach the system permission group (for example, **Project Contributor**) to inherit those permissions.
3. Create or attach a custom group that adds the extra permissions you want.

::: info
The custom role inherits the system group's permissions at the moment of attachment. If the system group changes later, your custom role automatically reflects the changes (since it references the same group).
:::

## See also

- [Permission groups](/roles-and-permissions/permission-schemes)
- [Roles and permissions](/roles-and-permissions/overview)
- [Permissions matrix](/roles-and-permissions/permissions-matrix)
