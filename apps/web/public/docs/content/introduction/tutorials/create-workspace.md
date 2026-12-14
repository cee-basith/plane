---
title: Create workspace
description: Learn how to create and set up your first Plane workspace. Get started with workspace naming and basic navigation.
---

# Create workspace

Let's get you set up your workspace where you and your team can collaborate on projects.

In this tutorial, you'll:

- Create and configure a new workspace
- Navigate the Plane interface and understand the sidebar
- Switch between workspaces when working with multiple teams
- Access workspace settings and support resources

## Create new workspace

If you've already signed up for Plane, you have your first workspace created during [signup](https://app.plane.so/sign-up). This tutorial shows you how to create additional workspaces.

::: info
💡 Don't need another workspace right now? You can skip to the next section.
:::

![Workspace switcher open from Acme at the top left, with Acme (Owner, 8 members, checked) and its Settings and Invite members buttons, Acme Labs (Admin, 3 members), then Create workspace, Workspace invites and Sign out](/images/introduction/tutorials/create-workspace/workspace-switcher-menu.webp#border)

1. **Access workspace switcher**
   - Click on your current workspace name in the top-left corner.
   - You'll see the workspace switcher with your existing workspaces.

2. **Create new workspace**
   - Click **Create workspace** at the bottom of the switcher.
   - The workspace creation form opens.

   ![Create your workspace form with the name Acme Research, the URL app.plane.so/acme-research, 11-50 people selected, and the Create workspace and Go back buttons](/images/introduction/tutorials/create-workspace/create-workspace-form.webp#border)

3. **Name your workspace**
   - Enter a name that's familiar and recognizable for your team.
   - Usually your company name works best. You can always change this later in settings.

4. **Set workspace URL**
   - Your URL is auto-generated from the workspace name.
   - Customize it if needed: `app.plane.so/<your-custom-slug>`.

   ::: warning
   This URL choice is permanent and cannot be changed later. Make sure it's exactly how you want it.
   :::

5. **Select team size**
   - Choose the range that matches your expected team size. This helps optimize your Plane experience.
   - You can always invite more people later.

6. **Complete setup**
   - Click **Create workspace** to finish.
   - You're automatically set as the workspace **Owner**, the role with full permissions. See [Member roles](/roles-and-permissions/member-roles#owner).

Your new workspace appears in the top-left and shows 1 Member (you).

## Explore your workspace Home

After creating your workspace, you'll land on the Home page.

![Home scrolled to Quicklinks with Support queue, Status page, Mobile design files and Sprint 21 board, Recents (All) with three MOB work items, a Web Platform work item, the Onboarding redesign spec page and the Web Platform project, and the top of Your stickies with the Release 4.2 checklist, Reminder: Sprint 21 demo and Sprint 20 retro notes](/images/introduction/tutorials/create-workspace/workspace-home.webp#border)

### Understanding the Home page

**Key sections you'll see:**

- **Quicklinks:** Save links to frequently accessed resources
- **Recents:** Recently accessed work items, pages, and projects
- **Your stickies:** Personal notes and reminders

## Use the Get started page

New members see a **Get started** button in the top navigation, next to Notifications. It opens the Get started page, a checklist of first steps for the current workspace. When you finish onboarding for the first time, Plane opens this page instead of Home. You can also open it at `app.plane.so/<your-workspace-slug>/get-started`.

The page has these sections, from top to bottom:

- A greeting: "Hey `<your name>`, welcome aboard!"
- The **Get started** checklist.
- **Get your team on board**, a row of workspace member avatars with a **View all** link to **Workspace settings → Members**. It appears only when [Teamspaces](/teamspaces) is turned on for the workspace and you can browse teamspaces.
- **Power up your workspace**, with **Connect** buttons for GitHub, GitLab, Slack, Sentry, Raycast and Jira and a **Browse more integrations** link. All of them open **Workspace settings → Integrations**. Plane shows this panel only if you can view integrations. Next to it is a list of links: **Documentation**, **Contact Sales**, **Message Support**, **Keyboard Shortcuts** and **Join Forum community**. **Message Support** appears only when chat support is available.
- **Discover why teams switch to Plane**, with **Compare with** buttons for Linear, Jira, Asana, Monday and Clickup. Each opens a comparison page on plane.so in a new tab.

<!-- SCREENSHOT NEEDED: the Get started page for a workspace admin with the checklist partly done (two items checked), the Get your team on board row and the Power up your workspace panel visible -->

### Checklist items

Click an item to go to the place where you complete it. Plane checks the box when you do the action. You can't check a box by hand.

You only see the items that apply to your role in the workspace, so the list can differ from member to member.

| Item                    | Shown when                                                      | Click opens                                                | Checked when                                          |
| ----------------------- | --------------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------- |
| **Create a project**    | You can create projects                                         | The create project dialog                                  | You create a project                                  |
| **Join a project**      | You can't create projects (it replaces **Create a project**)    | **Projects**                                               | You join a project                                    |
| **Create a work item**  | You can create work items in at least one project you've joined | The create work item dialog                                | You create a work item                                |
| **Invite team members** | You can invite members to the workspace                         | **Workspace settings → Members**                           | See the note below                                    |
| **Try creating a page** | You can create pages in at least one project you've joined      | **Pages** in the first project you joined, or **Projects** | You create a project page                             |
| **Try Plane AI chat**   | Plane AI chat is available in the workspace                     | Plane AI chat                                              | You start a new chat                                  |
| **Link an integration** | You can add integrations                                        | **Workspace settings → Integrations**                      | You start connecting GitHub, Slack or Microsoft Teams |
| **Create a view**       | You can create views in at least one project you've joined      | **Views** in the first project you joined, or **Projects** | You create a view                                     |
| **Create a sticky**     | You can view the workspace                                      | **Stickies**                                               | You create a sticky                                   |

<!-- HOLD: in plane-ee origin/preview, sending a workspace invitation does not mark "Invite team members" as done. The call was removed in f7c0def12b1, and joinProject now marks it through updateTeamMembersInvitedChecklist, which writes project_joined. Confirm how this item is meant to complete, then fill in the last cell of its table row and this note. -->

Plane stores your progress per member and per workspace. Completing an item in one workspace doesn't check it in another.

### Dismiss or reopen the checklist

There is no dismiss button. The **Get started** button stays in the top navigation until every item that applies to you is checked, then it disappears. The page stays available at its URL.

Members who already had an account when the Get started page was released started with every item checked, so they don't see the button.

## Product tours

Plane shows short guided tours the first time you reach a feature. Tours belong to your user account, not to a workspace or a role. You see each tour once across all of your workspaces.

| Tour       | Where it starts                                                | What it covers                                                                                                                         |
| ---------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Welcome    | Home or the Get started page, the first time you open either   | A welcome card with **Take a Product Tour**, which walks through work items, cycles, modules, views and pages                          |
| Navigation | Home or the Get started page, after the welcome card is closed | **Find anything instantly** (search), **Stay in control of updates** (notifications) and **Personalize Your Navigation** (Preferences) |
| Work items | The work items list of a project                               | Adding, filtering, grouping and displaying work items                                                                                  |
| Cycles     | The Cycles page of a project                                   | Creating a cycle, adding work items, the cycle summary and transferring work items                                                     |
| Modules    | The Modules page of a project                                  | Creating a module, adding work items, module states and progress                                                                       |
| Pages      | The Pages list of a project                                    | Public and private pages, the `/` command, page actions, the table of contents and version history                                     |
| Intake     | The Intake page of a project                                   | Open and closed requests, accepting or declining a request, and snoozing                                                               |

### How a tour starts and ends

- **Welcome:** The card offers **Take a Product Tour** and **No thanks, I will explore it myself**. In the tour, use **Back** and **Next**, or click the close icon to leave. The last step has **Create your first project**, which closes the tour and opens the create project dialog.
- **Navigation:** A card in the bottom-right corner points at each element in turn. Use **Next** and **Back**, then **Done** on the last step, or click the close icon.
- **Feature tours:** A card opens in the bottom-right corner the first time you open the page. It starts with an introduction and a **Get started** button, then shows a step counter with **Back**, **Next** and **Done**. Click the close icon or press Escape to close it. The left and right arrow keys move between steps.

Closing a tour at any step counts as finishing it, so Plane doesn't show it again. Plane has no option to replay a tour.

### Turn tours off

No workspace or account setting turns tours off. Close each tour to dismiss it. Tours are not limited to admins. Any member who opens one of these pages sees its tour.

Members who already had an account when tours were released started with the feature tours and the Navigation tour marked as seen.

## Navigate the sidebar

Understanding the sidebar helps you move efficiently around Plane.

### Personal section

- **Home:** Your workspace home
- **Your work:** All work items assigned to you across projects

### Workspace section

- **Projects:** All projects in your workspace
- **More:** Click to pin additional workspace features like Views, Analytics, Drafts, and Archives to your sidebar for quick access.

::: tip Search
Use the search bar at the top to quickly find work items, projects, or pages across your workspace.
:::

### Projects section

- Direct links to individual projects for both configuration and daily work
- Shows all projects you're part of or have access to

## Manage multiple workspaces

Learn to work with multiple workspaces effectively.

### Switch between workspaces

1. **Access workspace switcher**
   - Click your workspace name (top-left).
   - All your workspaces are listed.
   - Current workspace shows a checkmark ✓.
   - Member count and your role appear for each.

2. **Navigate between workspaces**
   - Click any workspace to switch to it.
   - Each workspace maintains its own projects and settings.

### Join other workspaces

**When someone invites you:**

- You'll receive an email notification.
- Accept from email or directly in Plane.

**To join from within Plane:**

- Look for **Workspace invites** at the bottom of the switcher.
- Pending invitations appear here.
- Click to accept invitations from other teams.

## Configure workspace settings

Customize your workspace to match your team's needs.

### Access settings

![Workspace settings General page for Acme with the logo tile, Upload logo, Workspace name Acme, Company size 11-50, Workspace URL app.plane.so/acme, Workspace Timezone UTC and the Update workspace button](/images/introduction/tutorials/create-workspace/workspace-general-settings.webp#border)

1. **Open workspace settings**
   - Click your workspace name (top-left) to open the workspace switcher
   - Click **Settings** next to your workspace name or on the siderail.

2. **Key settings to explore**
   - **General:** Change workspace name, upload company logo, and update team size
   - **Members:** View and manage team members.

You can successfully navigate to workspace settings and see customization options.

## What's next?

- [Invite members](/introduction/tutorials/invite-members) to get your team on board
