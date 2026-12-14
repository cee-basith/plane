---
title: Permission groups
description: Build reusable bundles of permissions, called permission groups, and attach them to custom roles. Groups let you manage access in modular pieces.
---

# Permission groups <Badge type="warning" text="Enterprise Grid" />

A **permission group** is a named bundle of permissions that you can attach to one or more custom roles. Permission groups are the building blocks of custom roles. Instead of defining every permission individually for each role, you create reusable groups and combine them.

::: info Permission groups and permission schemes
Permission groups were previously called permission schemes in these docs. They are the same thing. The word "scheme" still appears in page addresses and in the API.
:::

For background, see [Roles and permissions](/roles-and-permissions/overview). To create roles that use groups, see [Create custom roles](/roles-and-permissions/custom-roles).

## Why use permission groups

Permission groups give you three advantages:

- **Reuse.** The same group can power multiple roles. Update the group once, and every role using it picks up the change.
- **Modularity.** Build focused groups that do one thing well, then combine them. A "Release Manager" role might combine **Project Contributor** + a custom **Release Publishing** group.
- **Clarity.** Groups have descriptive names and clear scopes, making role definitions easier to read and audit.

## Where to find permission groups

Open **Workspace settings** and, under **People and access**, choose one of two pages:

- **Workspace roles & permission groups** for groups that apply to the workspace.
- **Project roles & permission groups** for groups that apply to projects.

Each page has a **Roles** tab and a **Permission Groups** tab. Each group on the **Permission Groups** tab shows its name, its description, and how many permissions it holds. Groups that ship with Plane carry a **System** badge.

![Permission Groups tab of Workspace roles & permission groups, listing the System groups Workspace Owner, Workspace Admin, Workspace Member and Workspace Guest with their permission counts, and the custom Billing permissions group with 4 permissions](/images/roles-and-permissions/permission-schemes/workspace-permission-groups-list.webp#border)

## Create a workspace permission group

Workspace groups can contain workspace-level permissions and project-level permissions. Project-level permissions in a workspace group apply to all current and future projects in the workspace.

1. Go to **Workspace settings > People and access > Workspace roles & permission groups**.
2. Click the **Permission Groups** tab.
3. Click **Create Permission Group** in the top right. The **Create permission group** page opens.
4. Fill in the group details:
   - **Group name**: a short, descriptive name. Required, up to 100 characters.
   - **Description**: an optional explanation of the group's purpose.
5. Check the boxes for the permissions this group should grant. The page has two sections, **Workspace level permissions** and **Project level permissions**.
6. Use **Select All** within a section to enable every permission in it, or **Search permissions** at the top to find specific permissions.

   ![Create permission group form with the group name Audit and compliance and a description filled in, an empty Search permissions box, and the Workspace Settings group with View Billing checked and Select All partly selected](/images/roles-and-permissions/permission-schemes/create-permission-group-form.webp#border)

7. Click **Create permission group**.

Plane shows **Permission group created** and returns you to the **Permission Groups** tab. Attach the group to a role to start granting members the access you defined.

A group needs at least one permission. Until you check one, Plane shows "Select at least one permission to save this group." Every group also includes view access to its own scope, so you don't need to check it.

To leave the page without saving, click **Discard**. If you made changes, Plane asks you to confirm in a **Discard changes?** dialog.

## Create a project permission group

Project groups contain permissions that apply within projects. They can't contain workspace-level permissions.

1. Go to **Workspace settings > People and access > Project roles & permission groups**.
2. Click the **Permission Groups** tab.
3. Click **Create Permission Group**.
4. Fill in the **Group name** and **Description**.
5. Check the permissions you want from the project-level sections.
6. Click **Create permission group**.

## Limit a permission with the When options

Some permissions can apply only in certain cases. When you check one of these permissions, a **When** section opens under it with a choice of one option:

- **User is part of the workspace** or **User is part of the project**: no extra condition. Which one appears depends on whether the permission is workspace-level or project-level. The permission applies to everything it covers.
- **User is the creator**: the permission applies only to items the person created. For example, the person can delete only the work items they created.
- **User is the lead**: the permission applies only when the person is the lead. This option appears on teamspace permissions that edit, delete, or manage a teamspace.
- **The workspace allows members to create projects**: appears on **Create Projects**. The permission works only while the [Let members create projects](/roles-and-permissions/member-roles#let-members-create-projects) setting is on.

You can choose only one option for each permission. When you open a group you can't edit, such as a System group, a limited permission shows its condition, for example "when user is the creator".

## Edit a permission group

1. Go to the **Permission Groups** tab.
2. Click the group, or click the **…** menu next to it and select **Edit group**. The **Permission Group details** page opens.
3. Update the **Group name**, **Description**, or the checked permissions.
4. Click **Save changes**.

**Save changes** stays disabled until you change something and the group has at least one permission. To undo your edits, click **Discard**. When the changes save, Plane shows "Roles using this group now reflect the updated permissions."

If a permission in the group is missing a permission it depends on, Plane turns the missing one on and shows a **Required prerequisites added** banner. Click **Save changes** to keep it.

::: warning Changes propagate to roles
Editing a group immediately updates the effective permissions of every role that has it attached. Members assigned those roles will have their permissions refreshed on their next request.
:::

## Delete a permission group

1. Go to the **Permission Groups** tab.
2. Click the **…** menu next to the group.
3. Select **Delete group**.
4. In the **Delete Permission Group?** dialog, click **Confirm**.

::: warning Groups attached to roles can't be deleted
You can't delete a group that is attached to any role. Plane shows "Remove this group from all roles before deleting." Open each role that uses the group and remove it with **Manage permission group**, then delete the group.
:::

::: info System groups can't be edited or deleted
System groups (for example **Workspace Owner**, **Workspace Admin**, **Workspace Member**, and **Workspace Guest**) carry a **System** badge and have no **…** menu. You can open one to see its permissions, but you can't change or delete it.
:::

## Attach a permission group to a role

1. Open the role from the **Roles** tab.
2. In the **Permission Groups** section, click **Manage permission group**. This button appears only on custom roles.
3. In the **Permission Groups** panel on the right, check the groups you want. Use **Search** to find a group by name. Each group shows how many permissions it holds.
4. Click **Save**.

**Save** stays disabled until you change the selection. Click **Discard** to reset the selection to what the role has now.

The role's effective permissions become the union of all attached groups.

## How permissions combine

When a role has multiple groups attached, the effective permission set is the union of all of them. The combination rules are:

- **Unconditional grants win over conditional ones.** If one group grants **Delete Work Items** with no condition and another grants it only when **User is the creator**, the role can delete any work item.
- **More permissive wins.** If groups grant the same permission, it's still granted. Combining groups is union-only. You can't subtract permissions by adding another group.
- **Permission dependencies are auto-managed.** Checking a permission also checks the permissions it depends on (for example, checking an edit permission checks the matching view permission). Unchecking a permission also unchecks the permissions that depend on it.

## See also

- [Create custom roles](/roles-and-permissions/custom-roles)
- [Roles and permissions](/roles-and-permissions/overview)
- [Permissions matrix](/roles-and-permissions/permissions-matrix)
