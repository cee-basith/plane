---
title: Track team work with Teamspaces
description: Organize team members across projects, track team-specific work items, and create dedicated spaces for team knowledge and collaboration.
keywords: [teamspaces, teams, team work items, teamspace views, state groups, drag and drop]
---

# Teamspaces <Badge type="info" text="Pro" />

With Teamspaces, you can mirror your real-world teams of any kind and track work separately from a project. See your team's work automatically filtered across projects, and house your team's knowledge separate from anything else in Plane.

![Mobile teamspace overview with its name, description, five member avatars, 2 projects, the Jump into buttons, and Team's progress with a 3 work items are overdue banner, a due-date bar chart for this week and the work item summary; the right panel is on the Members tab, listing the five members with a plus icon to add one](/images/teamspaces/teamspace-overview.webp#border)

## What is Teamspaces?

A teamspace is a group of people plus the projects you link to it. It shows the work items assigned to team members in those projects, rolls up the projects' cycles, and holds the team's own views, pages, and comments. It does not own work items or cycles. Those stay in their projects.

## Turn on Teamspaces

To start using Teamspaces, turn on the feature for your workspace:

1. Navigate to [Workspace settings](/workspaces/workspace-settings).
2. Select the **Teamspaces** tab on the left pane.
3. Toggle on **Enable teamspaces**.

Once turned on, the **Teamspaces** option will appear in the sidebar under **Workspaces**, giving you quick access to create and manage teams.

### Turn off Teamspaces

Owners and admins can turn teamspaces off again. Switch **Enable teamspaces** off in **Workspace settings → Teamspaces**. Plane opens **Turn off teamspaces?**, which shows how many members would lose access to each linked project and asks you to type a phrase to confirm. Click **Turn off teamspaces**.

Members lose access to projects they can open only through a teamspace. Teamspace pages and views are hidden until you turn teamspaces back on. Nothing is deleted, and turning teamspaces back on restores the access.

## Create Teamspaces

![Create Teamspace dialog filled in for a Design teamspace with an artist's palette logo, a description, Sara Lindqvist as Teamspace lead, and three Teamspace members](/images/teamspaces/create-teamspace-dialog.webp#border)

Only a workspace Owner or Admin can create a teamspace.

1. Navigate to the **Teamspaces** section from the sidebar.
2. Click **Add Teamspace** at the top-right corner of the screen. On a narrow screen, the button reads **Teamspace**.
3. Fill in the details. Only the name is required.
   - **Name**: A name that represents the team.
   - **Teamspace lead**: Pick a lead, or leave it as **No lead**.
   - **Teamspace members**: Pick members from the list. You can add more later.
   - You can also set a logo and write a description.
4. Click **Create teamspace**.

After creating a teamspace, you can view and manage all your teams in one place.

### Teamspaces and project access

A teamspace only shows work from the projects you link to it. To link projects, open the teamspace and click **Link a project**. Once at least one project is linked, the button reads **Update projects**. To unlink a project, open the same dialog and clear its checkbox. Only the teamspace lead, or a workspace Owner or Admin, can link or unlink projects.

![Project picker with Web Platform and Mobile App checked, Growth Experiments unchecked, WEB and MOB chips at the top, and Cancel and Confirm buttons](/images/teamspaces/link-projects-dialog.webp#border)

Linking changes who can access those projects:

- Every teamspace member gets Contributor access to each linked project. Plane does not add them to the project's member list and does not change the role stored on a direct membership.

- Someone can hold a direct project role and teamspace access at the same time. Plane checks both. A project Guest who joins a linked teamspace still shows as a Guest in the project's member list, and also gets Contributor access through the teamspace. An Admin stays an Admin.

- Removing someone from the project does not remove the Contributor access they get through the teamspace. Removing them from the teamspace does not change a direct project role.

- Unlinking a project removes only the access that came through the teamspace. Members who were added to the project directly keep their roles.

## Teamspaces Overview

Open a teamspace to see its overview. The menu in the header switches between **Overview**, **Projects**, **Work items**, **Cycles**, **Views**, and **Pages**. Once you link a project, the **Jump into** section on the overview links to the same places. Until you link a project, the overview shows a **Get started** message and hides **Team's progress**, **Relations**, and **Team's stats**.

### Teamspace Work Items

The Work items screen lists the work items in linked projects that are assigned to a team member. A work item assigned to someone outside the team does not appear here, even if it is in a linked project. To add work here, create a work item in a linked project and assign it to a team member.

![Mobile teamspace work items in a list grouped by state, with Backlog collapsed and Unstarted and Started work items from the MOB and WEB projects, each with its state, priority, dates, assignee and other properties](/images/teamspaces/teamspace-work-items.webp#border)

#### Change state by dragging <Badge type="warning" text="Enterprise Grid" />

<!-- HOLD: Plan comes from the v4.1.0 changelog. The flag is TEAMSPACE_STATE_DND and its plan mapping lives outside plane-ee. Needs verification. -->

Teamspace work items come from several linked projects, so the teamspace groups them by **State groups**: **Backlog**, **Unstarted**, **Started**, **Completed**, and **Cancelled**. You can drag a work item into another state group on the **Work items** screen and in [teamspace views](#teamspace-views). Plane then shows the states that group has in the work item's own project, custom states included, and sets the one you drop it on in that project.

1. Open the teamspace's **Work items** screen or one of its views, in the **List** or **Board** layout.
2. Click **Display** and set **Group by** to **State groups**. On a board, leave **Sub-group by** empty.
3. Drag a work item over the state group you want. The group turns into one lane per state in the work item's project.
4. Hold the work item over a lane until the caption reads **Dropping in** and the state's name, then drop it.

A **State changed** toast confirms the move and has an **Undo** button. Lanes only list the states the project's [workflow](/workflows-and-approvals/workflows) lets you move to. If the project has no state in that group, or the workflow allows none, the work item stays where it was and Plane says why. [Change state by dragging in workspace views](/core-concepts/views#change-state-by-dragging-in-workspace-views) lists every message.

Every teamspace member has Contributor access to the linked projects, which lets them edit and drag the work items there. Archived work items can't be dragged.

<!-- SCREENSHOT NEEDED: A teamspace Work items screen in the List layout grouped by State groups, with a work item from one linked project being dragged over the Completed group. A band of lanes above the group's rows shows that project's completed states, such as Done and Released, with one lane highlighted. -->

### Teamspace Cycles

The Cycles screen rolls up the cycles of the linked projects under **Current**, **Upcoming**, and **Completed**. You can't create a cycle from the teamspace. Create it in the project and it shows up here.

![Mobile teamspace Cycles on the Current tab, showing Sprint 42 at 50% with its work item breakdown and burn-down chart](/images/teamspaces/teamspace-cycles.webp#border)

### Teamspace Views

Views let you create custom ways of organizing and viewing work that make sense for how your team collaborates. These views exist at the team level, so they're independent of individual projects and can pull together information in ways that work best for your team's workflow and processes. Every teamspace member can see every teamspace view. There is no private or publish setting for them. In a view grouped by **State groups**, you can [drag work items between state groups](#change-state-by-dragging) to change their state.

### Teamspace Pages

The Pages screen is your team's documentation hub, where you can create and maintain knowledge that lives at the team level rather than within specific projects. It's perfect for building process documentation, team guidelines, and collaborative resources that everyone can access and contribute to. New teamspace pages are public to the teamspace. There is no private setting for a teamspace page, and you can't move a private or shared page into a teamspace.

## Team progress

This section shows how the team's work is going. It has two widgets that count different sets of work items, so their numbers don't have to match.

![Team's progress section with a banner saying 3 work items are overdue, the chart viewed by Priority with each bar split into completed and pending work items, and the summary of the teamspace's work items](/images/teamspaces/team-progress.webp#border)

- **Overdue work items**  
  A red banner at the top counts work items assigned to team members that are past their due date and not yet complete. It only shows when the count is above zero.

- **Progress chart**  
  The bar chart counts every work item you can see in the linked projects, whether or not a team member is assigned. Pick **Due date**, **Start date**, or **Priority** from the dropdown. Due date and Start date show only the current week, Monday to Friday, and on Saturday and Sunday they show the previous week. Priority has no date limit. Each bar splits into Completed and Pending. The Pending bar counts open work items that are due today or later, so overdue work items and open work items without a due date aren't in it.

- **Summary of teamspace's work items**  
  The panel on the right counts only work items assigned to team members. It shows Pending and Completed, then Backlog and Cancelled, and a line that counts work items with no due date, including completed and cancelled ones.

## Team relations

Relations shows the dependencies between your work items and your teammates' work items. It has two tabs, **Blocking** and **Blocked**.

![Relations section on the Blocking tab, listing two work items that block a teammate's work item, each with the blocked work item's ID and assignee](/images/teamspaces/team-relations.webp#border)

**Blocking**  
Your work items that block a teammate's work item.

**Blocked**  
Your work items that a teammate's work item blocks.

Each tab lists at most five work items that are still open. When there is nothing to show, the tab says "You don't have any work items blocking a teammate." or "You don't have any teammate's work items blocking you."

## Team stats

This section shows the team's work items as a treemap. Each block is a project or a member, and its size is proportional to the number of work items.

![Team's stats section grouped by Projects, with Mobile App at 58 work items and Web Platform at 25, the State group, Dependency and Due by filters, and the Legend as State option](/images/teamspaces/team-stats-treemap.webp#border)

Group the treemap by **Projects** or **Members**. Filter it by **State group**, **Dependency**, and **Due by**. **State group** and **Due by** accept several choices. **Dependency** takes one, **Blocking** or **Blocked by**, and choosing it again clears it. **Due by** offers **1 week from now**, **2 weeks from now**, **1 month from now**, and **2 months from now**.

When grouped by Projects and [project states](/core-concepts/projects/project-states) are turned on, the **Legend as** option colors each project by its project state or its project priority. Without project states, the option doesn't appear. The legend does not color work items.

## Team info

The right panel has four tabs: **Properties**, **Members**, **Comments**, and **Activity**.

![The teamspace's right panel on the Properties tab, the first of four icon tabs, with the lead Alex Morgan, linked entities Projects 2, Work items 83 and Cycles 9, and Views 3 and Pages 3 in the teamspace](/images/teamspaces/teamspace-properties-panel.webp#border)

The Properties tab has three sections:

- **Properties**  
  The teamspace's lead.

- **Linked entities**  
  Counts of linked projects, and of the work items and cycles that come from them.

- **Entities in the teamspace**  
  Counts of the views that belong to the teamspace, and of its pages that aren't archived.

## Team members

The Members tab lists everyone in the teamspace. Click the plus icon labelled **Add member** to add teammates. Every member has the same role. Lead is a designation on one member, not a second role. Workspace Guests can't be added.

Only the lead, or a workspace Owner or Admin, can remove members, using the menu next to a member's name. The lead's row has no menu. To remove the lead, make someone else the lead first. You also can't remove the last member. Delete the teamspace instead.

## Team comments

Add comments to collaborate with your team and to discuss progress, blockers, or updates.

## Team activity feed

Access the activity log for a history of changes made to the team, ensuring transparency and accountability.

## Delete a teamspace

Only the lead, or a workspace Owner or Admin, can delete a teamspace. Open the **...** menu on the teamspace, click **Delete**, then type the teamspace name and `delete my teamspace` to confirm.

Deleting removes the teamspace, its membership, its project links, its comments, and its views. The projects, their cycles, and their work items stay where they are. Pages lose their link to the teamspace. Their content is not deleted.

---

Teamspaces is your answer to scattered collaboration. It's where your team members and their work come together in perfect harmony. No more switching between multiple views or losing track of who's doing what – everything your team needs is right here in one organized space.
