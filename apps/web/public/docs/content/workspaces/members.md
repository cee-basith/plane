---
title: Members and invitations
description: Invite people to your workspace, manage their roles, handle pending invitations, and remove members.
---

# Members and invitations

Go to **Workspace settings → Members** to manage who has access to your workspace. The page has two tabs:

- **People** - Your workspace members
- **Agents and apps** - AI agents and connected applications

Guests cannot open this page at all.

## The members list

The members list shows every person in your workspace as a row with these columns:

- **Full name** - Clickable to visit their profile
- **Display name**
- **Email** (not shown to guests)
- **Role** - The member's role
- **Effective permissions** - Shown only when your workspace uses custom roles and permission groups. The link reads, for example, **3 schemes**, and the number is how many permission groups the member's role has. Click it to open a dialog with the member's name, their role, the number of permission groups and permissions, and each permission group with its permissions. See [Custom roles](/roles-and-permissions/custom-roles).
- **Billing Status** - Not shown to guests. It reads **Active** for current members and **-** for suspended ones.
- **Authentication** - How they signed in (not shown to guests)
- **Joining date**

<!-- HOLD: The Effective permissions column depends on the GAC feature flag, and no plan map entry in plane-ee proves which plan includes it. Confirm the plan before adding a plan badge. -->

![Members settings on the People tab with search and filter icons and Activity, Import and Add member buttons, above the eight Acme members with their email, role, effective permissions, billing status, authentication and joining date, and two pending invites below](/images/workspaces/members/members-list.webp#border)

You can search by name or email, filter by role, and sort by any column. The list shows 25 members per page by default; you can change this to 10, 50, 75, or 100.

Removed members stay in the list marked **Suspended**, so you can still see the history of who was in the workspace.

### Search members

Use the search box at the top to find members by name or email address. The search is case-insensitive and filters both the members list and pending invitations.

### Filter by role

Click **Filters** to show or hide members by role. You can also filter to show only **Suspended** members (those who have been removed but stay in the history).

### Sort

Click the **Full name**, **Display name**, **Email**, **Role**, or **Joining date** header to open a menu with two sort directions. Names and email use **A → Z** and **Z → A**, **Role** uses **Guest → Admin** and **Admin → Guest**, and **Joining date** uses **Old → New** and **New → Old**. Once a column is sorted, the menu also offers **Clear sorting**, which returns the list to its default order. The other columns can't be sorted.

## Invite users

> **Role:** Owner or admin, or a role with the invite permission.

Click **Add member** to invite people to your workspace.

1. Enter one or more email addresses.
2. For each person, select their **role**.
3. Click **Send invitations**.

![Invite people to collaborate dialog with lena.fischer@acme.test as Member and omar.haddad@acme.test as Guest, above Add more, Cancel and Send invitations](/images/workspaces/members/invite-members-dialog.webp#border)

They receive an email invitation. You can invite several people at once, each with their own role.

A few things that can stop an invite:

- **You are out of seats.** Plane tells you and offers to add more seats. See [Billing and plans](/workspaces-and-users/billing-and-plans).
- **You cannot assign a role above your own.** Owners can assign any role. Admins can assign any role except Owner. Someone with a custom role that allows inviting can't assign Owner or Admin.
- **The email domain is blocked** by your instance's settings.

### Import members from a CSV <Badge type="info" text="Pro" />

For a larger group, click **Import** and upload a CSV file.

**CSV column requirements:**

- **Email** (required) - Must be a valid email address
- **Display Name**, **First Name**, **Last Name** (optional)
- **Role** (optional) - Use numeric values: `5` for Guest, `15` for Member (default), `20` for Admin

Columns can be in any order; Plane matches them by header name (case-insensitive). Extra columns are ignored, and missing optional columns default as empty.

**Important notes:**

- Importing adds people directly to the workspace without sending them an invitation email.
- New user accounts are created automatically if the email doesn't exist in the system.
- The CSV role applies only to people who aren't in the workspace yet. If someone is already a member, the import leaves their role as it is. If someone was removed and shows as **Suspended**, the import doesn't reactivate them.
- Each imported member consumes a seat according to their role, so the import will fail if it exceeds your seat limit.
- If any import fails (e.g., exceeds seats), the entire batch is rejected.

**Results:**
When the import finishes, Plane shows **Import Complete** with a **Successful** count and a **Failed** count. If any rows failed, click **Download errors** to see what went wrong, fix them in your CSV, and try importing again.

## Pending invitations

Invitations that have not been accepted appear below the members list in a **Pending invites** section with a count.

- **Change the role** on a pending invitation if you picked the wrong one.
- **Remove** an invitation to revoke it.
- **Copy the link** if you want to send the invitation link directly instead of the email.

Important: **pending invitations count against your seats**, so revoke any you no longer need. There is no resend option - if someone lost their invitation, remove it and invite them again.

## Manage members

### Change someone's role

Find the member in the list. In the **Role** column, click the role dropdown and pick a new role.

![Role dropdown open on daniel.kim@acme.test's row in the members table, with Owner, Admin, Member (checked), Guest and Billing administrator](/images/workspaces/members/member-role-dropdown.webp#border)

Constraints to know:

- **You cannot change your own role.** Someone else with sufficient access has to do it.
- **You cannot manage a role above your own.** Owners can change anyone's role, including promoting others to owner. Admins can change the role of anyone except an owner, and can assign any role except Owner. Only owners can assign Owner or change an owner's role. Someone with a custom role that allows changing roles can't assign Owner or Admin, and can't change the role of an owner or an admin.
- **Owner and Admin roles depend on your plan.** On Free and Pro plans, there is no separate Admin role - everyone with full workspace access is an Owner. On Business and Enterprise Grid plans, Admin becomes available as a distinct role.
- **Seats matter.** Promoting a guest to a paid role can be blocked if you are out of seats.
- **Demoting someone to Guest has side effects.** Their access in every project drops to guest, and they are removed from all teamspaces.

### Remove a member

Find the member's row. The three-dot menu is in the last column of the row. Click it and choose **Remove**.

Plane asks you to confirm. The dialog is titled **Remove** followed by the member's name, and says they will lose access to the workspace and everything in it, and that you can invite them back later. Click **Remove**. You don't type anything.

Plane blocks removal if the person is the only member of a project and is also that project's admin. Resolve that project first, for example by adding another member to it.

What happens when you remove someone:

- Their access is revoked immediately, in the workspace and in every project.
- They are removed from teamspaces, from pages shared directly with them, and from views shared with them.
- **Their work stays.** Work items they created or were assigned, their comments, and their pages are untouched. Nothing is reassigned or deleted.
- Their row remains in the members list marked **Suspended**, so history stays readable. If they are invited back and accept, their access is restored.

You cannot remove yourself. On your own row the same menu shows **Leave** instead of **Remove**. Plane asks you to type the workspace name to confirm. Suspended rows have no menu. See [Create and manage a workspace](/workspaces/manage-workspaces#leave-a-workspace) for the full leave flow.

### Workspace member activity <Badge type="warning" text="Enterprise Grid" />

Click the **Activity** button on the toolbar to open a timeline showing all membership changes in the workspace: who was invited, whose invitation was deleted, who accepted an invitation, whose role changed, who was removed, who left, and when seats were added or removed, along with when each action happened and who performed it. The button appears only if your role can view member activity.

The activity sidebar slides open from the right side of the screen. You can sort the timeline by oldest-first or newest-first, and close it by clicking the X.

![Activity sidebar with sort and close icons, newest first: Alex Morgan invited omar.haddad and lena.fischer, changed Aisha Bello's role to Billing administrator, added 2 seats, changed Priya Shah's role to Admin, and Sara Lindqvist accepted her invitation](/images/workspaces/members/member-activity-panel.webp#border)

For a broader security record of all workspace activity beyond just membership, see [Audit logs](/workspaces-and-users/audit-logs).

## Agents and apps

The **Agents and apps** tab lists AI agents and connected applications that act in your workspace, with their type, who created them, when they joined, and when they were last used.

The table has the columns **Name**, **Type** (**Agent** or **App**), **Last used**, **Created by**, and **Joined on**. The search box searches this tab too. Use **Filters** to show **All**, **Agents**, or **Apps**.

If you can invite members, an **Add agent** button opens **Workspace settings → Integrations**. If nothing is installed, the tab shows **No agents or apps installed**. If your role can't view members, it shows "You don't have permission to view agents and apps."

Agents and apps do **not** consume a paid seat. See [Agents](/ai/agents/overview).

## Related

- [Roles and permissions](/roles-and-permissions/overview)
- [Create and manage a workspace](/workspaces/manage-workspaces)
- [Billing and plans](/workspaces-and-users/billing-and-plans)
- [Single sign-on](/authentication/sso)
