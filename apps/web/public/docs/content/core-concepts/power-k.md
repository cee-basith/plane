---
title: Power K
description: Use the Power K command palette to search across your workspace, take actions on the cycle, module, page, initiative or work item you have open, create new items, change preferences, and navigate with keyboard shortcuts.
---

# Power K

<Clip src="/images/core-concepts/power-k/power-k-search.mp4" poster="/images/core-concepts/power-k/power-k-search.poster.webp" alt="Typing push into the Power K palette lists matching work items, the Push notifications v2 module and a page, then clearing the search brings back the commands" />

Power K is the command palette. Press `⌘ + K` (Mac) or `Ctrl + K` (Windows and Linux) to open it from anywhere in Plane, or click the **Search** field in the top bar. Type to search, or pick a command from the list.

`⌘` is Command on Mac and Ctrl on Windows and Linux. `⇧` is Shift.

## The power of Power K

### Search

- Remember just a few words from the title of something in Plane? Power-K it. As you type, matching results appear in groups:
  - **Work items**, found by title, by number, or by project identifier
  - **Cycles**, **Modules**, **Views** and **Pages**, found by name
  - **Projects**, found by name or identifier
  - **Workspaces** you belong to
  - **Epics**, **Teamspaces** and **Initiatives**, when your workspace uses them

  Power K lists only what you have permission to see. Archived projects are left out.

- Inside a project, the search covers that project's work items, epics, cycles, modules, views and pages. Turn on **Workspace level** to search every project you can access. Projects, workspaces, teamspaces and initiatives are always searched across the workspace. Outside a project, search is always workspace-wide and the toggle is on and locked.

  The **Workspace level** toggle sits next to the search field in the Power K window. In the dropdown under the top bar **Search** field, it sits at the bottom.

  The **Open a cycle**, **Open a module** and **Open a view** commands also respond to the toggle, so you can open one from any project.

![Power K with email typed and Workspace level on, listing matching work items from the WEB, GRO and MOB projects](/images/core-concepts/power-k/power-k-workspace-search.webp#border)

- When nothing matches, Power K shows **No results found**. If advanced search is available for your workspace, the row also offers **Go to advanced search**, which opens the search page with your query filled in. Without advanced search, selecting the row clears your search. See [Search your workspace](/workspaces-and-users/search-workspace) for the search page.

<!-- HOLD: Confirm which plans include advanced search (the ADVANCED_SEARCH flag has no plan entry in packages/constants/src/feature-flag.ts). -->

- Settings pages are searchable too. Matching workspace and project settings appear below the commands.

::: info
🎯
Roadmap item
Search profiles, comments, and work item descriptions
:::

### Actions for what you have open

When you open a work item, cycle, module, page or initiative, Power K adds a chip above the search field, such as **Work item** or **Cycle**, and lists actions for that item first. Press `Backspace` with the search field empty, or click the x on the chip, to hide the chip and its actions and see the general commands.

Most actions have a keyboard shortcut. These work when Power K is closed and you are not typing in an editor or text field. See [Keyboard shortcuts](/support/keyboard-shortcuts) for the full list.

A command appears only when you can use it. For example, **Change state** appears on a work item only if you can edit that work item.

![Power K opened on work item MOB-35, with the Work item MOB-35 chip above the search field and Work item actions such as Change state, Change priority, Assign to and Assign to me](/images/core-concepts/power-k/power-k-work-item-actions.webp#border)

#### Work item actions

| Command                    | Shortcut    | Appears when                                                                                        |
| -------------------------- | ----------- | --------------------------------------------------------------------------------------------------- |
| Change state               | `S`         | You can edit the work item                                                                          |
| Change priority            | `P`         | You can edit the work item                                                                          |
| Assign to                  | `A`         | You can edit the work item. Pick several people one at a time.                                      |
| Assign to me               | `I`         | You can edit the work item. Reads **Un-assign from me** if you are assigned.                        |
| Change estimate            | `⇧ + E`     | The project uses estimates and you can edit the work item                                           |
| Add to cycle               | `⇧ + C`     | The project has Cycles turned on and you can edit the work item                                     |
| Add to modules             | `⇧ + M`     | The project has Modules turned on and you can edit the work item                                    |
| Add labels                 | `L`         | You can edit the work item                                                                          |
| Subscribe to notifications | `⇧ + S`     | You can subscribe to the work item. Reads **Unsubscribe from notifications** if you are subscribed. |
| Move to trash              | `⌘ + ⌫`     | You can delete the work item                                                                        |
| Copy ID                    | `⌘ + .`     | Always                                                                                              |
| Copy title                 | `⌘ + ⇧ + '` | Always                                                                                              |
| Copy URL                   | `⌘ + ⇧ + ,` | Always                                                                                              |

#### Cycle actions

These appear on a cycle's page.

| Command                                   | Shortcut    | Appears when                                       |
| ----------------------------------------- | ----------- | -------------------------------------------------- |
| Add to favorites or Remove from favorites | `⇧ + F`     | The cycle isn't archived and you can add favorites |
| Copy URL                                  | `⌘ + ⇧ + ,` | Always                                             |

#### Module actions

These appear on a module's page.

| Command                                   | Shortcut    | Appears when                                         |
| ----------------------------------------- | ----------- | ---------------------------------------------------- |
| Add/remove members                        | `M`         | You can edit the module. Pick members one at a time. |
| Change status                             | `S`         | You can edit the module                              |
| Add to favorites or Remove from favorites | `⇧ + F`     | The module isn't archived and you can add favorites  |
| Copy URL                                  | `⌘ + ⇧ + ,` | Always                                               |

<!-- SCREENSHOT NEEDED: Power K open on a module page, with the Module chip above the search field and the Module actions group showing Add/remove members, Change status, Add to favorites and Copy URL -->

#### Page actions

These appear on a project page and on a wiki page.

| Command                                   | Shortcut    | Appears when                     |
| ----------------------------------------- | ----------- | -------------------------------- |
| Lock or Unlock                            | `⇧ + L`     | You can lock the page            |
| Make private or Make public               | `⇧ + A`     | You can change the page's access |
| Archive or Restore                        | `⇧ + R`     | You can archive the page         |
| Add to favorites or Remove from favorites | `⇧ + F`     | You can favorite the page        |
| Copy URL                                  | `⌘ + ⇧ + ,` | Always                           |

The command shows the action that applies to the page now. A locked page shows **Unlock**, and an archived page shows **Restore**.

#### Initiative actions

These appear on an initiative's page.

| Command      | Shortcut    | Appears when                        |
| ------------ | ----------- | ----------------------------------- |
| Change state | `S`         | You can edit the initiative's state |
| Change lead  | `L`         | You can edit the initiative's lead  |
| Copy URL     | `⌘ + ⇧ + ,` | Always                              |

### Quick access

- **Workspace and project settings**
  Open **Open a workspace setting** or **Open a project setting** to jump to any settings page. **Go to workspace settings** and **Go to project settings** open settings.

  ![Power K on its Open a workspace setting page, listing General, Members, Permissions, Billing and plans, Exports, Webhooks and more workspace settings](/images/core-concepts/power-k/power-k-workspace-settings.webp#border)

- **Navigation**
  Go to your home, inbox, your work, projects list, all, assigned, created or subscribed work items, analytics, drafts, archives, teamspaces, initiatives, customer records, dashboards, applets and active cycles. Inside a project, go to its overview, work items, cycles, modules, views, pages, intake, archives and settings. **Open a workspace**, **Open a project**, **Open a cycle**, **Open a module**, **Open a view**, **Open a teamspace**, **Open an initiative** and **Open a customer record** let you pick a record to jump to. A command appears only when the feature is turned on and you can open it.

- **Keyboard shortcuts**
  Select **Open keyboard shortcuts** (or press `⌘ + /`) to see every shortcut.

- **Documentation and support**
  **Open Plane documentation**, **Join our Forum**, **Report a bug** and **Chat with us** are all in the Power K menu. **Chat with us** appears when chat support is enabled.

### Preferences

Change your own preferences without leaving the page you are on. Each command opens a list, and your choice saves right away.

| Command                   | What it changes                                                                                                                          |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Change interface theme    | Your theme: System preference, Light, Dark, Light high contrast, Dark high contrast or Custom theme. Not shown in the Plane desktop app. |
| Change timezone           | Your timezone                                                                                                                            |
| Change first day of week  | The first day of the week in calendars                                                                                                   |
| Change weekend days       | Which days count as weekend days. Select several days; the list stays open.                                                              |
| Change interface language | The language of the Plane interface                                                                                                      |

### Account and other commands

| Command               | Shortcut    | What it does                                                                                                 |
| --------------------- | ----------- | ------------------------------------------------------------------------------------------------------------ |
| Workspace invites     |             | Opens your list of pending workspace invitations                                                             |
| Sign out              |             | Signs you out of Plane                                                                                       |
| Toggle app sidebar    | `⌘ + B`     | Shows or hides the sidebar                                                                                   |
| Copy current page URL | `⌘ + ⇧ + C` | Copies the address of the page you are on                                                                    |
| Focus search input    | `/`         | Moves the cursor to the top bar **Search** field                                                             |
| Open AI assistant     | `⌘ + A`     | Opens or closes Plane AI chat. Shown when Plane AI is on for the workspace and the current page supports it. |

### Create

Create anything from Power K, without first going to the page where it lives.

| Command        | Shortcut     | Appears when                                                       |
| -------------- | ------------ | ------------------------------------------------------------------ |
| New work item  | `N` then `I` | You can create work items in at least one project                  |
| New page       | `N` then `D` | You are in a project with Pages turned on and can create pages     |
| New view       | `N` then `V` | You are in a project with Views turned on and can create views     |
| New cycle      | `N` then `C` | You are in a project with Cycles turned on and can create cycles   |
| New module     | `N` then `M` | You are in a project with Modules turned on and can create modules |
| New project    | `N` then `P` | You can create projects                                            |
| New teamspace  | `N` then `T` | Teamspaces are on and you can create teamspaces                    |
| New initiative | `N` then `N` | Initiatives are on and you can create initiatives                  |
| New dashboard  | `N` then `B` | Dashboards are on and you can create dashboards                    |
| New customer   | `N` then `U` | Customers is on and you can create customers                       |
| New workspace  |              | You can create workspaces                                          |

See [Teamspaces](/teamspaces), [Initiatives](/core-concepts/projects/initiatives), [Dashboards](/dashboards) and [Customers](/customers) for more on each feature.

### Bulk actions

Inside a project, **Bulk move work items to trash** (`Backspace`) opens the bulk move to Trash dialog. It appears when you can run bulk operations in that project. See [Bulk operations](/core-concepts/issues/bulk-ops).

### Power K in the wiki

In the wiki, Power K is smaller. Search finds pages and workspaces. Commands are **New page** (`D`), **New workspace**, the page actions above, and the account, preferences, miscellaneous and help commands. Navigation and project-only commands are not listed.
