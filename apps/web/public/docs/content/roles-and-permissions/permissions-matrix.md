---
title: Permissions matrix
description: Complete permissions reference for every role in Plane. Organized by the same permission groups used in the role builder so you can compare exactly what each role can and can't do.
---

# Permissions matrix

This is the exhaustive permissions reference for every system-defined role in Plane.

For conceptual background, see [Roles and permissions](/roles-and-permissions/overview). For the role catalog, see [Member roles](/roles-and-permissions/member-roles).

Plane has two sets of roles: workspace roles that control what someone can do across the entire workspace, and project roles that control what they can do inside a specific project. A person's project role is independent of their workspace role — you can be a workspace Member but a project Admin.

## Symbols used on this page

- ✓ - Permitted for any item
- Own - Permitted only on items the user created (creator condition)
- Lead - Permitted only when the user holds the Lead designation in that teamspace
- — - Not permitted
- \* - All actions permitted (wildcard grant in permission scheme)

## Workspace permissions

> **Owner and Admin bypass:** Workspace Owners have unconditional full access. Workspace Admins have full access to all workspace resources and all project resources — without needing project membership.

### Workspace settings

| Permission              | Owner | Admin | Member | Guest |
| ----------------------- | :---: | :---: | :----: | :---: |
| View workspace settings |   ✓   |   ✓   |   ✓    |   ✓   |
| Edit workspace settings |   ✓   |   ✓   |   —    |   —   |
| Delete workspace        |   ✓   |   —   |   —    |   —   |
| Transfer ownership      |   ✓   |   —   |   —    |   —   |

### Workspace members

| Permission                 | Owner | Admin | Member | Guest |
| -------------------------- | :---: | :---: | :----: | :---: |
| View member list           |   ✓   |   ✓   |   ✓    |   ✓   |
| Invite by email            |   ✓   |   ✓   |   —    |   —   |
| Import members (CSV / SSO) |   ✓   |   ✓   |   —    |   —   |
| Change a member's role     |   ✓   |   ✓   |   —    |   —   |
| Assign Owner role          |   ✓   |   —   |   —    |   —   |
| Assign Admin role          |   ✓   |   ✓   |   —    |   —   |
| Remove a member            |   ✓   |   ✓   |   —    |   —   |

### Custom Roles

Custom roles are workspace-defined role definitions extending the base system roles.

| Permission           | Owner | Admin | Member | Guest |
| -------------------- | :---: | :---: | :----: | :---: |
| View custom roles    |   ✓   |   ✓   |   —    |   —   |
| Create a custom role |   ✓   |   ✓   |   —    |   —   |
| Edit a custom role   |   ✓   |   ✓   |   —    |   —   |
| Delete a custom role |   ✓   |   ✓   |   —    |   —   |

### Projects (Workspace-level management)

This covers project creation, discovery, and admin operations from the workspace level. For content access inside a project, see [Project permissions](#project-permissions).

| Permission                    | Owner | Admin |   Member    | Guest |
| ----------------------------- | :---: | :---: | :---------: | :---: |
| Browse / list all projects    |   ✓   |   ✓   |      ✓      |   —   |
| Create a project              |   ✓   |   ✓   | If enabled¹ |   —   |
| Self-join a public project    |   ✓   |   ✓   |      ✓      |   —   |
| Self-join a private project   |   ✓   |   ✓   |      —      |   —   |
| Edit project settings         |   ✓   |   ✓   |      —      |   —   |
| Archive a project             |   ✓   |   ✓   |      —      |   —   |
| Delete a project              |   ✓   |   ✓   |      —      |   —   |
| Publish project (make public) |   ✓   |   ✓   |      —      |   —   |

> ¹ A Workspace Member can create a project only when an Owner or Admin has turned on **Let members create projects** in workspace settings. Without it, Members can't. See [Who can create a project](/core-concepts/projects/overview#who-can-create-a-project).

> Workspace Owners and Admins have full access to all project content without needing explicit project membership.

**Auto-join project role mapping** (when a workspace member self-joins a project):

| Workspace role | Project role assigned |
| -------------- | --------------------- |
| Owner          | Admin                 |
| Admin          | Admin                 |
| Member         | Contributor           |
| Guest          | — (cannot self-join)  |
| Custom role    | Contributor           |

### Initiatives

| Permission                       | Owner | Admin | Member | Guest |
| -------------------------------- | :---: | :---: | :----: | :---: |
| View initiatives                 |   ✓   |   ✓   |   ✓    |   —   |
| Create                           |   ✓   |   ✓   |   —    |   —   |
| Edit                             |   ✓   |   ✓   |   —    |   —   |
| Delete                           |   ✓   |   ✓   |   —    |   —   |
| React                            |   ✓   |   ✓   |   ✓    |   —   |
| Add / remove work items in scope |   ✓   |   ✓   |   —    |   —   |
| Add / remove projects in scope   |   ✓   |   ✓   |   —    |   —   |
| Drag and drop (reorder)          |   ✓   |   ✓   |   —    |   —   |

#### Initiative links

| Permission    | Owner | Admin | Member | Guest |
| ------------- | :---: | :---: | :----: | :---: |
| View links    |   ✓   |   ✓   |   ✓    |   —   |
| Add a link    |   ✓   |   ✓   |   —    |   —   |
| Edit a link   |   ✓   |   ✓   |   —    |   —   |
| Delete a link |   ✓   |   ✓   |   —    |   —   |

#### Initiative attachments

| Permission            | Owner | Admin | Member | Guest |
| --------------------- | :---: | :---: | :----: | :---: |
| View                  |   ✓   |   ✓   |   ✓    |   —   |
| Add attachment        |   ✓   |   ✓   |   —    |   —   |
| Edit attachment       |   ✓   |   ✓   |   —    |   —   |
| Delete any attachment |   ✓   |   ✓   |   —    |   —   |

#### Initiative comments

| Permission               | Owner | Admin | Member | Guest |
| ------------------------ | :---: | :---: | :----: | :---: |
| View comments            |   ✓   |   ✓   |   ✓    |   —   |
| Create a comment         |   ✓   |   ✓   |   ✓    |   —   |
| Edit own comment         |   ✓   |   ✓   |  Own   |   —   |
| Delete own comment       |   ✓   |   ✓   |  Own   |   —   |
| Delete any comment       |   ✓   |   ✓   |   —    |   —   |
| Hide or unhide a comment |   ✓   |   ✓   |   —    |   —   |
| React to a comment       |   ✓   |   ✓   |   ✓    |   —   |

#### Initiative updates

| Permission                 | Owner | Admin | Member | Guest |
| -------------------------- | :---: | :---: | :----: | :---: |
| View updates               |   ✓   |   ✓   |   ✓    |   —   |
| Create an update           |   ✓   |   ✓   |   —    |   —   |
| Edit an update             |   ✓   |   ✓   |   —    |   —   |
| Delete an update           |   ✓   |   ✓   |   —    |   —   |
| React to an update         |   ✓   |   ✓   |   ✓    |   —   |
| Comment on an update       |   ✓   |   ✓   |   ✓    |   —   |
| Edit own update comment    |   ✓   |   ✓   |   —    |   —   |
| Delete own update comment  |   ✓   |   ✓   |   —    |   —   |
| React to an update comment |   ✓   |   ✓   |   ✓    |   —   |

> Members can react and comment on initiative updates but cannot edit or delete those comments.

### Teamspaces (Workspace-level management)

This covers workspace-admin operations over teamspaces. For actions taken by teamspace members inside a teamspace, see [Teamspace permissions](#teamspace-permissions).

| Permission                      | Owner | Admin |    Member     | Guest |
| ------------------------------- | :---: | :---: | :-----------: | :---: |
| Browse / list teamspaces        |   ✓   |   ✓   | Members only¹ |   —   |
| Create a teamspace              |   ✓   |   ✓   |       —       |   —   |
| View a teamspace                |   ✓   |   ✓   | Members only¹ |   —   |
| Edit teamspace settings         |   ✓   |   ✓   |       —       |   —   |
| Delete a teamspace              |   ✓   |   ✓   |       —       |   —   |
| Add members to teamspace        |   ✓   |   ✓   |       —       |   —   |
| Remove members from teamspace   |   ✓   |   ✓   |       —       |   —   |
| Assign Lead designation         |   ✓   |   ✓   |       —       |   —   |
| Link a project to teamspace     |   ✓   |   ✓   |       —       |   —   |
| Unlink a project from teamspace |   ✓   |   ✓   |       —       |   —   |

> ¹ Workspace Members see and open only the teamspaces they belong to. Owners and Admins see every teamspace and bypass membership.

### Wiki

| Permission                 | Owner | Admin | Member | Guest |
| -------------------------- | :---: | :---: | :----: | :---: |
| Open the wiki              |   ✓   |   ✓   |   ✓    |   —   |
| View a public page         |   ✓   |   ✓   |   ✓    |   —   |
| Create a page              |   ✓   |   ✓   |   ✓    |   —   |
| Edit a public page         |   ✓   |   ✓   |   ✓    |   —   |
| Comment on a page          |   ✓   |   ✓   |   ✓    |   —   |
| Lock / unlock a page       |   ✓   |   ✓   |  Own   |   —   |
| Make page public / private |  Own  |  Own  |  Own   |   —   |
| Share a private page       |  Own  |  Own  |  Own   |   —   |
| Archive / restore a page   |   ✓   |   ✓   |  Own   |   —   |
| Delete a page              |   ✓   |   ✓   |  Own   |   —   |
| Move a page                |   ✓   |   ✓   |  Own   |   —   |
| Publish a page             |   ✓   |   ✓   |  Own   |   —   |
| Duplicate a page           |   ✓   |   ✓   |   ✓    |   —   |
| Change a page's labels     |   ✓   |   ✓   |  Own   |   —   |
| Restore a version          |   ✓   |   ✓   |   ✓    |   —   |
| View page analytics        |   ✓   |   ✓   |   ✓    |   —   |
| Hide comments              |   ✓   |   ✓   |   —    |   —   |

> "Own" means pages the person owns. Private pages are visible only to their owner and the people they're shared with, with no Owner or Admin override. Only the owner can duplicate a private page. See [Access and sharing](/pages/access-and-sharing).

### Wiki Collections

| Permission                                 |    Owner    |    Admin    |       Member       | Guest |
| ------------------------------------------ | :---------: | :---------: | :----------------: | :---: |
| **Collections**                            |             |             |                    |       |
| View public collections                    |      ✓      |      ✓      |         ✓          |   —   |
| View private collections                   | If invited¹ | If invited¹ |    If invited¹     |   —   |
| Create a public collection                 |      ✓      |      ✓      |         ✓          |   —   |
| Create a private collection                |      ✓      |      ✓      |         —          |   —   |
| Edit a collection (rename, icon)           |      ✓      |      ✓      |        Own         |   —   |
| Delete a collection                        |      ✓      |      ✓      |        Own         |   —   |
| **Pages in a public collection**           |             |             |                    |       |
| View pages                                 |      ✓      |      ✓      |         ✓          |   —   |
| Create a new page                          |      ✓      |      ✓      |         ✓          |   —   |
| Add existing pages                         |      ✓      |      ✓      |         ✓          |   —   |
| Remove pages                               |      ✓      |      ✓      |         ✓          |   —   |
| Reorder pages                              |      ✓      |      ✓      |         ✓          |   —   |
| Move a page to another collection          |      ✓      |      ✓      |         ✓          |   —   |
| **Pages in a private collection**          |             |             |                    |       |
| View pages                                 | If invited¹ | If invited¹ |    If invited¹     |   —   |
| Create a new page                          |    Edit²    |    Edit²    |       Edit²        |   —   |
| Add existing pages                         |      ✓      |      ✓      |    Own or Edit³    |   —   |
| Remove pages                               |      ✓      |      ✓      | Edit + page owner⁴ |   —   |
| Reorder pages                              |    Edit²    |    Edit²    |       Edit²        |   —   |
| Move a page out                            |      ✓      |      ✓      | Edit + page owner⁴ |   —   |
| **Private collection - member management** |             |             |                    |       |
| View member list                           | If invited¹ | If invited¹ |    If invited¹     |   —   |
| Invite members                             |      ✓      |      ✓      |        Own         |   —   |
| Change a member's access level             |      ✓      |      ✓      |        Own         |   —   |
| Remove a member                            |      ✓      |      ✓      |        Own         |   —   |

¹ The collection's owner, or a member at any level (View, Comment, or Edit). Workspace Owners and Admins don't see a private collection unless they own it or are added to it.  
² Must be the collection owner, or have Edit-level membership.  
³ Must be the collection owner, or have Edit-level membership **and** own the root page being added.  
⁴ Must have Edit-level membership **and** own the root page.

### Workspace Views

| Permission               | Owner | Admin | Member | Guest |
| ------------------------ | :---: | :---: | :----: | :---: |
| View all workspace views |   ✓   |   ✓   |   ✓    |  ✓¹   |
| Create a view            |   ✓   |   ✓   |   ✓    |   —   |
| Edit own view            |   ✓   |   ✓   |  Own   |   —   |
| Edit any view            |   ✓   |   ✓   |   —    |   —   |
| Delete own view          |   ✓   |   ✓   |  Own   |   —   |
| Delete any view          |   ✓   |   ✓   |   —    |   —   |
| Share / make public      |   ✓   |   ✓   |  Own   |   —   |
| Publish externally       |   ✓   |   ✓   |   —    |   —   |
| Export                   |   ✓   |   ✓   |   ✓    |   —   |
| Favourite / pin          |   ✓   |   ✓   |   ✓    |   —   |

> ¹ Guests can view workspace views but only see work items from projects they have explicit access to.

### Workspace Drafts

| Permission                      | Owner | Admin | Member | Guest |
| ------------------------------- | :---: | :---: | :----: | :---: |
| View drafts                     |   ✓   |   ✓   |   ✓    |   —   |
| Create a draft                  |   ✓   |   ✓   |   ✓    |   —   |
| Edit a draft                    |   ✓   |   ✓   |   ✓    |   —   |
| Delete own draft                |   ✓   |   ✓   |  Own   |   —   |
| Delete any draft                |   ✓   |   ✓   |   —    |   —   |
| Duplicate a draft               |   ✓   |   ✓   |   ✓    |   —   |
| Move draft to a project         |   ✓   |   ✓   |   ✓    |   —   |
| Manage drafts (bulk operations) |   ✓   |   ✓   |   ✓    |   —   |

### Releases

| Permission                       | Owner | Admin | Member | Guest |
| -------------------------------- | :---: | :---: | :----: | :---: |
| View releases                    |   ✓   |   ✓   |   ✓    |   —   |
| Create a release                 |   ✓   |   ✓   |   —    |   —   |
| Edit a release                   |   ✓   |   ✓   |   —    |   —   |
| Delete a release                 |   ✓   |   ✓   |   —    |   —   |
| Add work items to a release      |   ✓   |   ✓   |   —    |   —   |
| Remove work items from a release |   ✓   |   ✓   |   —    |   —   |
| Add / edit / delete links        |   ✓   |   ✓   |   —    |   —   |
| Add attachment                   |   ✓   |   ✓   |   —    |   —   |
| Delete attachment                |   ✓   |   ✓   |   —    |   —   |
| Edit changelog                   |   ✓   |   ✓   |   —    |   —   |
| Manage tags                      |   ✓   |   ✓   |   —    |   —   |
| Add a comment                    |   ✓   |   ✓   |   —    |   —   |
| Edit own comment                 |   ✓   |   ✓   |   —    |   —   |
| Delete own comment               |   ✓   |   ✓   |   —    |   —   |
| React to a comment               |   ✓   |   ✓   |   —    |   —   |
| View activity                    |   ✓   |   ✓   |   ✓    |   —   |

### Customers

| Permission        | Owner | Admin | Member | Guest |
| ----------------- | :---: | :---: | :----: | :---: |
| View customers    |   ✓   |   ✓   |   —    |   —   |
| Create a customer |   ✓   |   ✓   |   —    |   —   |
| Edit a customer   |   ✓   |   ✓   |   —    |   —   |
| Delete a customer |   ✓   |   ✓   |   —    |   —   |
| Add attachment    |   ✓   |   ✓   |   —    |   —   |
| Delete attachment |   ✓   |   ✓   |   —    |   —   |

### Workspace Analytics

| Permission    | Owner | Admin | Member | Guest |
| ------------- | :---: | :---: | :----: | :---: |
| View          |   ✓   |   ✓   |   ✓    |   —   |
| Export        |   ✓   |   ✓   |   ✓    |   —   |
| Apply filters |   ✓   |   ✓   |   ✓    |   —   |

### Dashboards

| Permission                          | Owner | Admin | Member | Guest |
| ----------------------------------- | :---: | :---: | :----: | :---: |
| View dashboards                     |   ✓   |   ✓   |   ✓    |   —   |
| Create a dashboard                  |   ✓   |   ✓   |   ✓    |   —   |
| Edit a dashboard (rename, settings) |   ✓   |   ✓   |  Own   |   —   |
| Delete a dashboard                  |   ✓   |   ✓   |  Own   |   —   |
| Add a widget                        |   ✓   |   ✓   |  Own   |   —   |
| Edit a widget                       |   ✓   |   ✓   |  Own   |   —   |
| Delete a widget                     |   ✓   |   ✓   |  Own   |   —   |
| Rearrange widgets                   |   ✓   |   ✓   |  Own   |   —   |
| Apply quick filters (view only)     |   ✓   |   ✓   |   ✓    |   —   |
| Favourite a dashboard               |   ✓   |   ✓   |   ✓    |   —   |

### Worklogs

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   —    |   —   |
| Export     |   ✓   |   ✓   |   —    |   —   |

### Workspace Activity Logs

Audit trail of all changes made across the workspace.

| Permission                | Owner | Admin | Member | Guest |
| ------------------------- | :---: | :---: | :----: | :---: |
| View workspace activity   |   ✓   |   ✓   |   —    |   —   |
| Export workspace activity |   ✓   |   ✓   |   —    |   —   |

### User Activity Logs

Per-member activity history showing what a specific workspace member has done.

| Permission           | Owner | Admin | Member | Guest |
| -------------------- | :---: | :---: | :----: | :---: |
| View user activity   |   ✓   |   ✓   |   ✓    |   —   |
| Export user activity |   ✓   |   ✓   |   ✓    |   —   |

### Workspace Automations

| Permission       | Owner | Admin | Member | Guest |
| ---------------- | :---: | :---: | :----: | :---: |
| View             |   ✓   |   ✓   |   —    |   —   |
| Create           |   ✓   |   ✓   |   —    |   —   |
| Edit             |   ✓   |   ✓   |   —    |   —   |
| Enable / disable |   ✓   |   ✓   |   —    |   —   |
| Delete           |   ✓   |   ✓   |   —    |   —   |

### Workspace Assets

Files and images uploaded at workspace scope (logos, avatars, rich-text embeds not tied to a specific project).

| Permission      | Owner | Admin | Member | Guest |
| --------------- | :---: | :---: | :----: | :---: |
| View / download |   ✓   |   ✓   |   ✓    |   ✓   |
| Upload          |   ✓   |   ✓   |   ✓    |   —   |
| Edit            |   ✓   |   ✓   |  Own   |   —   |
| Delete          |   ✓   |   ✓   |  Own   |   —   |
| Manage (bulk)   |   ✓   |   ✓   |   —    |   —   |

### Workspace Project States

Workspace-level project status definitions used for project grouping (Enterprise).

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   ✓   |
| Create     |   ✓   |   ✓   |   ✓    |   —   |
| Edit       |   ✓   |   ✓   |   ✓    |   —   |
| Delete     |   ✓   |   ✓   |   ✓    |   —   |

### Workspace Features

Controls for toggling workspace-level features on or off.

| Permission                | Owner | Admin | Member | Guest |
| ------------------------- | :---: | :---: | :----: | :---: |
| View feature settings     |   ✓   |   ✓   |   —    |   —   |
| Enable / disable features |   ✓   |   ✓   |   —    |   —   |

### Workspace Work Item Types

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Workspace Custom Properties

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Custom Relations

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   ✓   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Favorites

| Permission               | Owner | Admin | Member | Guest |
| ------------------------ | :---: | :---: | :----: | :---: |
| View own favorites       |   ✓   |   ✓   |   ✓    |   —   |
| Add a favorite           |   ✓   |   ✓   |   ✓    |   —   |
| Edit (rename) a favorite |   ✓   |   ✓   |   ✓    |   —   |
| Remove a favorite        |   ✓   |   ✓   |   ✓    |   —   |

### Trash

See [Trash](/workspaces/trash). Each person only sees items they could open if the items weren't deleted.

| Permission                            | Owner | Admin | Member | Guest | Notes                                                |
| ------------------------------------- | :---: | :---: | :----: | :---: | ---------------------------------------------------- |
| Open Trash                            |   ✓   |   ✓   |   ✓    |   —   |                                                      |
| Restore or permanently delete an item |   ✓   |   ✓   |  Own   |   —   | Member: items they moved to Trash and pages they own |

### Integrations

Third-party integration connections (GitHub, Slack, Jira, Linear, etc.).

| Permission                                           | Owner | Admin | Member | Guest |
| ---------------------------------------------------- | :---: | :---: | :----: | :---: |
| View integrations                                    |   ✓   |   ✓   |   ✓    |   —   |
| Install an integration in the workspace              |   ✓   |   ✓   |   —    |   —   |
| Connect your own account to an installed integration |   ✓   |   ✓   |   ✓    |   —   |
| Configure an integration                             |   ✓   |   ✓   |   —    |   —   |
| Disconnect an integration                            |   ✓   |   ✓   |   —    |   —   |
| Admin-only operations (manage)                       |   ✓   |   ✓   |   —    |   —   |
| Create integration                                   |   ✓   |   ✓   |   —    |   —   |
| Delete integration                                   |   ✓   |   ✓   |   —    |   —   |

> Members can connect and disconnect their own account on an integration that an Owner or Admin has already installed. Installing the integration and all workspace-level settings stay with Owners and Admins.

### Webhooks

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   —    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Workspace API Tokens

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   —    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Billing

| Permission     | Owner | Admin | Member | Guest |
| -------------- | :---: | :---: | :----: | :---: |
| View billing   |   ✓   |   ✓   |   —    |   —   |
| Manage billing |   ✓   |   ✓   |   —    |   —   |

### Plane AI

| Permission      | Owner | Admin | Member | Guest |
| --------------- | :---: | :---: | :----: | :---: |
| Use AI features |   ✓   |   ✓   |   ✓    |   —   |

### Work Item Templates

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Page Templates

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Project Templates

| Permission              | Owner | Admin | Member | Guest |
| ----------------------- | :---: | :---: | :----: | :---: |
| View                    |   ✓   |   ✓   |   ✓    |   —   |
| Use to create a project |   ✓   |   ✓   |   ✓    |   —   |
| Publish                 |   ✓   |   ✓   |   —    |   —   |
| Create                  |   ✓   |   ✓   |   —    |   —   |
| Edit                    |   ✓   |   ✓   |   —    |   —   |
| Delete                  |   ✓   |   ✓   |   —    |   —   |

### Workspace Labels

The workspace label catalog used across projects.

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   ✓   |
| Create     |   ✓   |   ✓   |   ✓    |   —   |
| Edit       |   ✓   |   ✓   |   ✓    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Workspace States

The state catalog shared across projects in a workspace with [workspace governance](/workspace-administration/workspace-governance).

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Workspace Workflows

The workflow catalog shared across projects in a workspace with [workspace governance](/workspace-administration/workspace-governance).

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   ✓    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |

### Work Item Security

Audiences that restrict who can see work items. See [Work item security](/work-items/work-item-security).

| Permission       | Owner | Admin | Member | Guest |
| ---------------- | :---: | :---: | :----: | :---: |
| View audiences   |   ✓   |   ✓   |   ✓    |   ✓   |
| Create audiences |   ✓   |   ✓   |   —    |   —   |
| Edit audiences   |   ✓   |   ✓   |   —    |   —   |
| Delete audiences |   ✓   |   ✓   |   —    |   —   |

### Applets

AI-generated report pages built from workspace data. Only Owners and Admins can view, build, edit, delete, or publish them.

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   —    |   —   |
| Create     |   ✓   |   ✓   |   —    |   —   |
| Edit       |   ✓   |   ✓   |   —    |   —   |
| Delete     |   ✓   |   ✓   |   —    |   —   |
| Publish    |   ✓   |   ✓   |   —    |   —   |

### MCP Connectors

MCP server connectors for Plane AI. See [MCP connectors](/ai/mcp-connectors).

| Permission             | Owner | Admin | Member | Guest |
| ---------------------- | :---: | :---: | :----: | :---: |
| Browse connectors      |   ✓   |   ✓   |   ✓    |   —   |
| Add a custom connector |   ✓   |   ✓   |   ✓    |   —   |
| Edit a connector       |  Own  |  Own  |  Own   |   —   |
| Delete a connector     |  Own  |  Own  |  Own   |   —   |
| Connect to a connector |   ✓   |   ✓   |   ✓    |   —   |

> "Own" means connectors the person added. Only the person who added a custom connector can edit or delete it, whatever their role.

### Importers

| Permission               | Owner | Admin | Member | Guest |
| ------------------------ | :---: | :---: | :----: | :---: |
| Run and manage importers |   ✓   |   ✓   |   —    |   —   |

### Group Sync

Identity provider group sync configuration and mappings. See [Group sync](/authentication/group-sync).

| Permission                 | Owner | Admin | Member | Guest |
| -------------------------- | :---: | :---: | :----: | :---: |
| View group sync settings   |   ✓   |   ✓   |   —    |   —   |
| Manage group sync settings |   ✓   |   ✓   |   —    |   —   |

### Workspace Audit Logs

See [Audit logs](/workspaces-and-users/audit-logs).

| Permission | Owner | Admin | Member | Guest |
| ---------- | :---: | :---: | :----: | :---: |
| View       |   ✓   |   ✓   |   —    |   —   |
| Export     |   ✓   |   ✓   |   —    |   —   |

## Project permissions

> **Workspace Owner / Admin bypass:** Workspace Owners and Admins have full access to all content in every project in their workspace without holding explicit project membership.

### Project Settings

| Permission                    | Admin | Contributor | Commenter | Guest |
| ----------------------------- | :---: | :---------: | :-------: | :---: |
| View project settings         |   ✓   |      ✓      |     ✓     |   ✓   |
| Edit project settings         |   ✓   |      —      |     —     |   —   |
| Archive project               |   ✓   |      —      |     —     |   —   |
| Restore project               |   ✓   |      —      |     —     |   —   |
| Delete project                |   ✓   |      —      |     —     |   —   |
| Publish project (make public) |   ✓   |      —      |     —     |   —   |

### Project Members

| Permission                       | Admin | Contributor | Commenter | Guest |
| -------------------------------- | :---: | :---------: | :-------: | :---: |
| View member list                 |   ✓   |      ✓      |     ✓     |   ✓   |
| Invite by email                  |   ✓   |      —      |     —     |   —   |
| Invite existing workspace member |   ✓   |      —      |     —     |   —   |
| Change a member's role           |   ✓   |      —      |     —     |   —   |
| Remove a member                  |   ✓   |      —      |     —     |   —   |
| Leave project                    |   ✓   |      ✓      |     ✓     |   ✓   |

### Work Items

#### Core actions

| Permission              | Admin | Contributor | Commenter | Guest | Notes                                                                    |
| ----------------------- | :---: | :---------: | :-------: | :---: | ------------------------------------------------------------------------ |
| View work items         |   ✓   |      ✓      |     ✓     |  Own  | Guest: own intake submissions only                                       |
| Create a work item      |   ✓   |      ✓      |     —     |   —   |                                                                          |
| Edit a work item        |   ✓   |      ✓      |    Own    |  Own  | Commenter, Guest: own intake submissions only. Blocked on archived items |
| Delete a work item      |   ✓   |     Own     |    Own    |  Own  | Commenter, Guest: own intake submissions only                            |
| Bulk edit               |   ✓   |      ✓      |     —     |   —   |                                                                          |
| Assign to a user        |   ✓   |      ✓      |     —     |   —   |                                                                          |
| Duplicate a work item   |   ✓   |      ✓      |     —     |   —   |                                                                          |
| Archive a work item     |   ✓   |      ✓      |     —     |   —   |                                                                          |
| Restore from archive    |   ✓   |      ✓      |     —     |   —   |                                                                          |
| Export work items       |   ✓   |      ✓      |     —     |   —   |                                                                          |
| Import work items       |   ✓   |      ✓      |     —     |   —   | Contributor: CSV import only                                             |
| Mark as draft           |   ✓   |      ✓      |     —     |   —   |                                                                          |
| React                   |   ✓   |      ✓      |     ✓     |   —   |                                                                          |
| Subscribe / unsubscribe |   ✓   |      ✓      |    Own    |   —   | Tied to edit permission                                                  |
| Vote                    |   ✓   |      ✓      |     ✓     |   —   |                                                                          |

#### Property changes (all require edit permission)

| Property                    | Admin | Contributor | Commenter | Guest |
| --------------------------- | :---: | :---------: | :-------: | :---: |
| State                       |   ✓   |      ✓      |     —     |   —   |
| Priority                    |   ✓   |      ✓      |     —     |   —   |
| Assignees                   |   ✓   |      ✓      |     —     |   —   |
| Labels                      |   ✓   |      ✓      |     —     |   —   |
| Work item type              |   ✓   |      ✓      |     —     |   —   |
| Parent (sub-task of)        |   ✓   |      ✓      |     —     |   —   |
| Start date                  |   ✓   |      ✓      |     —     |   —   |
| Due date                    |   ✓   |      ✓      |     —     |   —   |
| Estimate                    |   ✓   |      ✓      |     —     |   —   |
| Cycle                       |   ✓   |      ✓      |     —     |   —   |
| Module                      |   ✓   |      ✓      |     —     |   —   |
| Milestone                   |   ✓   |      ✓      |     —     |   —   |
| Drag and drop / reorder     |   ✓   |      ✓      |     —     |   —   |
| Restore description version |   ✓   |      ✓      |     —     |   —   |

#### Conversion and structure

| Permission            | Admin | Contributor | Commenter | Guest | Notes                     |
| --------------------- | :---: | :---------: | :-------: | :---: | ------------------------- |
| Add sub-work item     |   ✓   |      ✓      |     —     |   —   | Blocked on archived items |
| Convert to sub-task   |   ✓   |      ✓      |     —     |   —   |                           |
| Switch work item type |   ✓   |      ✓      |     —     |   —   | Blocked on archived items |

#### Work Item Relations

| Permission        | Admin | Contributor | Commenter | Guest | Notes |
| ----------------- | :---: | :---------: | :-------: | :---: | ----- |
| Add relation      |   ✓   |      ✓      |     —     |   —   |       |
| Edit a relation   |   ✓   |      ✓      |     —     |   —   |       |
| Remove a relation |   ✓   |      ✓      |     —     |   —   |       |
| View relations    |   ✓   |      ✓      |     ✓     |  Own  |       |

#### Work Item Links

| Permission    | Admin | Contributor | Commenter | Guest | Notes |
| ------------- | :---: | :---------: | :-------: | :---: | ----- |
| Add a link    |   ✓   |      ✓      |     —     |   —   |       |
| Edit a link   |   ✓   |      ✓      |     —     |   —   |       |
| Delete a link |   ✓   |      ✓      |     —     |   —   |       |
| View links    |   ✓   |      ✓      |     ✓     |   —   |       |

#### Work Item Attachments

| Permission            | Admin | Contributor | Commenter | Guest | Notes                                  |
| --------------------- | :---: | :---------: | :-------: | :---: | -------------------------------------- |
| View attachments      |   ✓   |      ✓      |     ✓     |  Own  | Guest: only on work items they created |
| Add attachment        |   ✓   |      ✓      |     ✓     |  Own  | Guest: only on work items they created |
| Edit own attachment   |   ✓   |     Own     |    Own    |  Own  |                                        |
| Delete own attachment |   ✓   |     Own     |    Own    |  Own  |                                        |
| Delete any attachment |   ✓   |      —      |     —     |   —   | Admin only                             |

#### Worklogs

| Permission              | Admin | Contributor | Commenter | Guest | Notes                        |
| ----------------------- | :---: | :---------: | :-------: | :---: | ---------------------------- |
| Log work (add work log) |   ✓   |      ✓      |     —     |   —   | Blocked on intake work items |
| Edit own work log       |   ✓   |     Own     |     —     |   —   |                              |
| Delete own work log     |   ✓   |     Own     |     —     |   —   |                              |

### Comments

| Permission               | Admin | Contributor | Commenter | Guest | Notes                                                                           |
| ------------------------ | :---: | :---------: | :-------: | :---: | ------------------------------------------------------------------------------- |
| Create comment           |   ✓   |      ✓      |     ✓     |   —   | Blocked on archived work items                                                  |
| Edit own comment         |  Own  |     Own     |    Own    |   —   | Only the author can edit. Blocked on archived work items                        |
| Delete own comment       |  Own  |     Own     |    Own    |   —   | Not blocked by archived status                                                  |
| Delete any comment       |   —   |      —      |     —     |   —   | Only the author can delete a comment, including admins                          |
| Hide or unhide a comment |   ✓   |      —      |     —     |   —   | See [Comments moderation](/communication-and-collaboration/comments-moderation) |
| React to comment         |   ✓   |      ✓      |     ✓     |   ✓   |                                                                                 |
| Resolve a comment        |   ✓   |      ✓      |     ✓     |   —   |                                                                                 |

### Project Updates

| Permission           | Admin | Contributor | Commenter | Guest |
| -------------------- | :---: | :---------: | :-------: | :---: |
| View updates         |   ✓   |      ✓      |     ✓     |   ✓   |
| Create an update     |   ✓   |      ✓      |     —     |   —   |
| Edit own update      |   ✓   |     Own     |     —     |   —   |
| Delete own update    |   ✓   |     Own     |     —     |   —   |
| React to an update   |   ✓   |      ✓      |     ✓     |   ✓   |
| Comment on an update |   ✓   |      ✓      |     —     |   —   |
| Edit own comment     |   ✓   |     Own     |     —     |   —   |
| Delete own comment   |   ✓   |     Own     |     —     |   —   |
| React to a comment   |   ✓   |      ✓      |     ✓     |   ✓   |

### Cycles

| Permission                        | Admin | Contributor | Commenter | Guest |
| --------------------------------- | :---: | :---------: | :-------: | :---: |
| View cycles                       |   ✓   |      ✓      |     ✓     |   —   |
| Create a cycle                    |   ✓   |      ✓      |     —     |   —   |
| Edit a cycle                      |   ✓   |     Own     |     —     |   —   |
| Archive a cycle                   |   ✓   |     Own     |     —     |   —   |
| Restore (unarchive)               |   ✓   |     Own     |     —     |   —   |
| Delete a cycle                    |   ✓   |     Own     |     —     |   —   |
| Manage cycle (admin operations)   |   ✓   |      —      |     —     |   —   |
| Add work items to cycle           |   ✓   |      ✓      |     —     |   —   |
| Remove work items from cycle      |   ✓   |      ✓      |     —     |   —   |
| Transfer work items to next cycle |   ✓   |     Own     |     —     |   —   |
| Edit cycle filters                |   ✓   |      ✓      |     —     |   —   |
| Export cycle                      |   ✓   |      ✓      |     —     |   —   |
| Favourite a cycle                 |   ✓   |      ✓      |     ✓     |   —   |

### Modules

| Permission                       | Admin | Contributor | Commenter | Guest |
| -------------------------------- | :---: | :---------: | :-------: | :---: |
| View modules                     |   ✓   |      ✓      |     ✓     |   —   |
| Create a module                  |   ✓   |      ✓      |     —     |   —   |
| Edit a module                    |   ✓   |     Own     |     —     |   —   |
| Archive a module                 |   ✓   |     Own     |     —     |   —   |
| Restore (unarchive)              |   ✓   |     Own     |     —     |   —   |
| Delete a module                  |   ✓   |     Own     |     —     |   —   |
| Manage module (admin operations) |   ✓   |      —      |     —     |   —   |
| Add work items to module         |   ✓   |      ✓      |     —     |   —   |
| Remove work items from module    |   ✓   |      ✓      |     —     |   —   |
| Add members to module            |   ✓   |     Own     |     —     |   —   |
| Remove members from module       |   ✓   |     Own     |     —     |   —   |
| Export module                    |   ✓   |      ✓      |     —     |   —   |

### Milestones

| Permission                       | Admin | Contributor | Commenter | Guest |
| -------------------------------- | :---: | :---------: | :-------: | :---: |
| View milestones                  |   ✓   |      ✓      |     ✓     |   —   |
| Create a milestone               |   ✓   |      ✓      |     —     |   —   |
| Edit a milestone                 |   ✓   |      ✓      |     —     |   —   |
| Delete a milestone               |   ✓   |      ✓      |     —     |   —   |
| Add work items to milestone      |   ✓   |      ✓      |     —     |   —   |
| Remove work items from milestone |   ✓   |      ✓      |     —     |   —   |

### Project Releases

Project-scoped version of [Releases](#releases) above (Business) — each release belongs to a single project rather than the whole workspace.

| Permission                                                 | Admin | Contributor | Commenter | Guest | Notes                                                                                                                                      |
| ---------------------------------------------------------- | :---: | :---------: | :-------: | :---: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| View releases                                              |   ✓   |      ✓      |     —     |   —   |                                                                                                                                            |
| Create a release                                           |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Edit a release                                             |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Delete a release                                           |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Add / remove work items from the release's Scope tab       |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Add / remove releases from a work item's Releases property |   ✓   |      ✓      |     —     |   —   | Contributor: follows work-item edit permission, not release permission — see [Project Releases](/projects/project-releases#add-work-items) |
| Add / edit / delete links                                  |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Add attachment                                             |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Delete attachment                                          |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Edit changelog                                             |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Manage tags and labels                                     |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Add a comment                                              |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Edit own comment                                           |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| Delete own comment                                         |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| React to a comment                                         |   ✓   |      —      |     —     |   —   |                                                                                                                                            |
| View activity                                              |   ✓   |      ✓      |     —     |   —   |                                                                                                                                            |

### Intake

| Permission                       | Admin | Contributor | Commenter | Guest | Notes                           |
| -------------------------------- | :---: | :---------: | :-------: | :---: | ------------------------------- |
| Submit a new intake item         |   ✓   |      ✓      |     ✓     |   ✓   | All roles can submit            |
| View all submissions             |   ✓   |      ✓      |     ✓     |  Own  | Guest: own only                 |
| Edit own submission              |   ✓   |     Own     |    Own    |  Own  |                                 |
| Delete own submission            |   ✓   |     Own     |    Own    |  Own  |                                 |
| Add attachment to own submission |   ✓   |     Own     |    Own    |  Own  |                                 |
| Accept a submission              |   ✓   |      —      |     —     |   —   | Only while in actionable status |
| Decline a submission             |   ✓   |      —      |     —     |   —   | Only while in actionable status |
| Snooze a submission              |   ✓   |      —      |     —     |   —   |                                 |
| Mark as duplicate                |   ✓   |      —      |     —     |   —   |                                 |
| Mark as spam                     |   ✓   |      —      |     —     |   —   |                                 |
| React to a submission            |   ✓   |      ✓      |     ✓     |   —   |                                 |
| Comment on a submission          |   ✓   |      ✓      |     ✓     |   —   |                                 |
| Export intake                    |   ✓   |      ✓      |     —     |   —   |                                 |
| Configure intake settings        |   ✓   |      —      |     —     |   —   |                                 |
| Manage intake                    |   ✓   |      —      |     —     |   —   |                                 |

### Pages

| Permission                 | Admin | Contributor | Commenter | Guest | Notes                                        |
| -------------------------- | :---: | :---------: | :-------: | :---: | -------------------------------------------- |
| View a public page         |   ✓   |      ✓      |     ✓     |   —   | Guests only see pages they own               |
| Create a page              |   ✓   |      ✓      |     —     |   —   |                                              |
| Edit page content / title  |   ✓   |      ✓      |    Own    |  Own  | Blocked if archived or locked                |
| Lock / unlock a page       |   ✓   |     Own     |    Own    |  Own  |                                              |
| Archive / restore a page   |   ✓   |     Own     |    Own    |  Own  |                                              |
| Delete a page              |   ✓   |     Own     |    Own    |  Own  | Moves the page to Trash                      |
| Duplicate a page           |   ✓   |      ✓      |     —     |   —   | Only the owner can duplicate a private page  |
| Make page public / private |  Own  |     Own     |    Own    |  Own  | Only the page owner, whatever their role     |
| Publish a page             |   ✓   |     Own     |     —     |   —   |                                              |
| Move a page                |   ✓   |     Own     |     —     |   —   | To another project, a teamspace, or the wiki |
| Favourite a page           |   ✓   |      ✓      |    Own    |  Own  |                                              |
| Add comment on page        |   ✓   |      ✓      |    Own    |  Own  | Uses page edit permission                    |
| Hide comments              |   ✓   |      —      |     —     |   —   |                                              |
| Export / download          |   ✓   |      ✓      |     ✓     |  Own  | Anyone who can view                          |

> "Own" means pages the person owns. Private project pages are visible only to their owner, with no Admin override. See [Access and sharing](/pages/access-and-sharing).

### Views

| Permission              | Admin | Contributor | Commenter | Guest | Notes              |
| ----------------------- | :---: | :---------: | :-------: | :---: | ------------------ |
| View all views          |   ✓   |      ✓      |     ✓     |   ✓   |                    |
| Create a view           |   ✓   |      ✓      |     —     |   —   |                    |
| Edit own view           |   ✓   |     Own     |     —     |   —   |                    |
| Edit any view           |   ✓   |      —      |     —     |   —   | Admin only         |
| Delete own view         |   ✓   |     Own     |     —     |   —   |                    |
| Delete any view         |   ✓   |      —      |     —     |   —   | Admin only         |
| Share / make public     |   ✓   |     Own     |     —     |   —   |                    |
| Publish externally      |   ✓   |     Own     |     —     |   —   |                    |
| Export                  |   ✓   |      ✓      |     —     |   —   |                    |
| Favourite / pin         |   ✓   |      ✓      |     ✓     |   —   | Personal favourite |
| Configure views (admin) |   ✓   |      —      |     —     |   —   |                    |

### States

| Permission      | Admin | Contributor | Commenter | Guest |
| --------------- | :---: | :---------: | :-------: | :---: |
| View            |   ✓   |      ✓      |     ✓     |   ✓   |
| Create          |   ✓   |      —      |     —     |   —   |
| Edit            |   ✓   |      —      |     —     |   —   |
| Delete          |   ✓   |      —      |     —     |   —   |
| Reorder         |   ✓   |      —      |     —     |   —   |
| Mark as default |   ✓   |      —      |     —     |   —   |

### Labels

| Permission | Admin | Contributor | Commenter | Guest |
| ---------- | :---: | :---------: | :-------: | :---: |
| View       |   ✓   |      ✓      |     ✓     |   ✓   |
| Create     |   ✓   |      —      |     —     |   —   |
| Edit       |   ✓   |      —      |     —     |   —   |
| Delete     |   ✓   |      —      |     —     |   —   |
| Reorder    |   ✓   |      —      |     —     |   —   |

### Estimates

| Permission | Admin | Contributor | Commenter | Guest |
| ---------- | :---: | :---------: | :-------: | :---: |
| View       |   ✓   |      ✓      |     ✓     |   ✓   |
| Create     |   ✓   |      —      |     —     |   —   |
| Edit       |   ✓   |      —      |     —     |   —   |
| Delete     |   ✓   |      —      |     —     |   —   |

### Workflows

| Permission             | Admin | Contributor | Commenter | Guest |
| ---------------------- | :---: | :---------: | :-------: | :---: |
| View                   |   ✓   |      ✓      |     ✓     |   ✓   |
| Create / edit / delete |   ✓   |      —      |     —     |   —   |
| Manage                 |   ✓   |      —      |     —     |   —   |

### Automations

| Permission       | Admin | Contributor | Commenter | Guest |
| ---------------- | :---: | :---------: | :-------: | :---: |
| View automations |   ✓   |      ✓      |     —     |   —   |
| Create           |   ✓   |      —      |     —     |   —   |
| Edit             |   ✓   |      —      |     —     |   —   |
| Enable / disable |   ✓   |      —      |     —     |   —   |
| Delete           |   ✓   |      —      |     —     |   —   |
| View run history |   ✓   |      ✓      |     —     |   —   |

### Recurring Work Items

| Permission | Admin | Contributor | Commenter | Guest |
| ---------- | :---: | :---------: | :-------: | :---: |
| View       |   ✓   |      ✓      |     —     |   —   |
| Create     |   ✓   |      ✓      |     —     |   —   |
| Edit       |   ✓   |      ✓      |     —     |   —   |
| Delete     |   ✓   |      ✓      |     —     |   —   |

### Work Item Types and Custom Properties

| Permission | Admin | Contributor | Commenter | Guest |
| ---------- | :---: | :---------: | :-------: | :---: |
| View       |   ✓   |      ✓      |     ✓     |   ✓   |
| Create     |   ✓   |      —      |     —     |   —   |
| Edit       |   ✓   |      —      |     —     |   —   |
| Delete     |   ✓   |      —      |     —     |   —   |

### Work Item Templates

| Permission | Admin | Contributor | Commenter | Guest |
| ---------- | :---: | :---------: | :-------: | :---: |
| View       |   ✓   |      ✓      |     —     |   —   |
| Create     |   ✓   |      —      |     —     |   —   |
| Edit       |   ✓   |      —      |     —     |   —   |
| Delete     |   ✓   |      —      |     —     |   —   |

### Page Templates

| Permission | Admin | Contributor | Commenter | Guest |
| ---------- | :---: | :---------: | :-------: | :---: |
| View       |   ✓   |      ✓      |     —     |   —   |
| Create     |   ✓   |      —      |     —     |   —   |
| Edit       |   ✓   |      —      |     —     |   —   |
| Delete     |   ✓   |      —      |     —     |   —   |

### Project Analytics

| Permission | Admin | Contributor | Commenter | Guest |
| ---------- | :---: | :---------: | :-------: | :---: |
| View       |   ✓   |      ✓      |     ✓     |   —   |
| Export     |   ✓   |      ✓      |     —     |   —   |

### Project Links

| Permission    | Admin | Contributor | Commenter | Guest |
| ------------- | :---: | :---------: | :-------: | :---: |
| View          |   ✓   |      ✓      |     ✓     |   —   |
| Add a link    |   ✓   |      ✓      |     —     |   —   |
| Edit a link   |   ✓   |      ✓      |     —     |   —   |
| Delete a link |   ✓   |      —      |     —     |   —   |

### Project Assets

Files and images uploaded within project scope — includes images embedded in pages or comments, and project-scoped uploads. Commenters can upload because they need to embed images in comments.

| Permission        | Admin | Contributor | Commenter | Guest |
| ----------------- | :---: | :---------: | :-------: | :---: |
| View / download   |   ✓   |      ✓      |     ✓     |   ✓   |
| Upload            |   ✓   |      ✓      |     ✓     |   —   |
| Edit own upload   |   ✓   |     Own     |    Own    |   —   |
| Delete own upload |   ✓   |     Own     |    Own    |   —   |
| Delete any upload |   ✓   |      —      |     —     |   —   |

### Project Activity Logs

Audit trail for all changes within the project.

| Permission            | Admin | Contributor | Commenter | Guest |
| --------------------- | :---: | :---------: | :-------: | :---: |
| View project activity |   ✓   |      ✓      |     ✓     |   ✓   |

#### Project Member Activity

Per-member activity scoped to this project — who changed what.

| Permission           | Admin | Contributor | Commenter | Guest |
| -------------------- | :---: | :---------: | :-------: | :---: |
| View member activity |   ✓   |      —      |     —     |   —   |

### Project Audit Logs

See [Project audit logs](/projects/project-audit-logs).

| Permission | Admin | Contributor | Commenter | Guest |
| ---------- | :---: | :---------: | :-------: | :---: |
| View       |   ✓   |      —      |     —     |   —   |
| Export     |   ✓   |      —      |     —     |   —   |

## Teamspace Permissions

> Workspace Owners and Admins have full access to all teamspace content without being teamspace members — they effectively hold wildcard grants on all teamspace resources.  
> In the app, workspace Guests cannot be added to a teamspace.

The tables below apply to users who are explicit **teamspace members**. Lead is a designation (condition), not a separate role level.

### Teamspace management (within a Teamspace)

| Permission                                        | Member | Lead |
| ------------------------------------------------- | :----: | :--: |
| View teamspace                                    |   ✓    |  ✓   |
| Edit teamspace settings (name, logo, description) |   —    |  ✓   |
| Delete teamspace                                  |   —    |  ✓   |
| Manage teamspace                                  |   —    |  ✓   |
| Add members                                       |   —    |  ✓   |
| Remove members                                    |   —    |  ✓   |
| Assign Lead designation                           |   —    |  ✓   |
| Link a project to teamspace                       |   —    |  ✓   |
| Unlink a project from teamspace                   |   —    |  ✓   |
| Create a work item in teamspace context           |   —    |  ✓   |

### Teamspace entity comments

Comments posted directly on the teamspace entity (not on a page or view within it).

<!-- HOLD: Edit any comment and Delete any comment for a teamspace Lead. The teamspace comment API lets a Lead or workspace Owner or Admin edit and delete other people's comments, but the permission scheme and the app's UI check grant edit and delete on the creator's own comments only. Confirm which is intended before changing these rows. -->

| Permission               | Member | Lead | Notes                         |
| ------------------------ | :----: | :--: | ----------------------------- |
| View comments            |   ✓    |  ✓   | Also: Workspace Owner / Admin |
| Create a comment         |   ✓    |  ✓   |                               |
| Edit own comment         |  Own   | Own  |                               |
| Edit any comment         |   —    |  ✓   | Also: Workspace Owner / Admin |
| Delete own comment       |  Own   | Own  |                               |
| Delete any comment       |   —    |  ✓   | Also: Workspace Owner / Admin |
| Hide or unhide a comment |   —    |  ✓   | Also: Workspace Owner / Admin |
| React to a comment       |   ✓    |  ✓   |                               |

### Teamspace Views

| Permission               | Member | Lead |
| ------------------------ | :----: | :--: |
| View all teamspace views |   ✓    |  ✓   |
| Create a view            |   ✓    |  ✓   |
| Edit own view            |  Own   | Own  |
| Edit any view            |   —    |  —   |
| Delete own view          |  Own   | Own  |
| Delete any view          |   —    |  ✓   |
| Favourite / pin a view   |   ✓    |  ✓   |

> Only the creator can edit a teamspace view. The lead can delete any view but not edit it. Workspace Owners and Admins can edit any view.

### Teamspace Pages

| Permission                 | Member | Lead | Notes                                                |
| -------------------------- | :----: | :--: | ---------------------------------------------------- |
| View a page                |   ✓    |  ✓   | All teamspace pages are public to the teamspace      |
| Create a page              |   ✓    |  ✓   |                                                      |
| Edit page content / title  |   ✓    |  ✓   | Blocked if archived or locked                        |
| Lock a page                |  Own   |  ✓   | Member: own pages only; also Workspace Owner / Admin |
| Unlock a page              |  Own   |  ✓   | Member: own pages only; also Workspace Owner / Admin |
| Duplicate a page           |   ✓    |  ✓   |                                                      |
| Move a page (reparent)     |   ✓    |  ✓   |                                                      |
| Update page icon / logo    |   ✓    |  ✓   |                                                      |
| Archive a page             |  Own   |  ✓   | Member: own pages only                               |
| Restore (unarchive)        |  Own   |  ✓   |                                                      |
| Delete a page              |  Own   |  ✓   | Member: own pages only                               |
| Export / download          |   ✓    |  ✓   |                                                      |
| Favourite a page           |   ✓    |  ✓   |                                                      |
| Make page public / private |   —    |  —   | Not supported for teamspace pages                    |

> Making a teamspace page public or private is hardcoded off — it is not a role restriction, the feature simply does not exist for teamspace pages.

### Teamspace Page Comments

| Permission               | Member | Lead |
| ------------------------ | :----: | :--: |
| Create a comment         |   ✓    |  ✓   |
| Edit own comment         |   ✓    |  ✓   |
| Delete own comment       |   ✓    |  ✓   |
| Delete any comment       |   —    |  ✓   |
| Hide or unhide a comment |   —    |  ✓   |
| React to a comment       |   ✓    |  ✓   |
| Resolve a comment        |   ✓    |  ✓   |

## See also

- [Roles and permissions](/roles-and-permissions/overview)
- [Member roles](/roles-and-permissions/member-roles)
- [Manage workspace members](/core-concepts/workspaces/members)
- [Manage project members](/core-concepts/projects/manage-project-members)
- [Create custom roles](/roles-and-permissions/custom-roles)
- [Releases](/releases)
- [Project Releases](/projects/project-releases)
