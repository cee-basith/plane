---
title: Overview panels
description: Every overview panel in Plane in one place. See what each panel shows on Home, Analytics, projects, cycles, modules, teamspaces, initiatives, releases, pages, and work items, where to find it, and where to read more.
keywords:
  [
    overview,
    overview panel,
    details panel,
    side panel,
    peek view,
    progress,
    cycle details,
    module details,
    teamspace overview,
    initiative overview,
    release overview,
    page analytics,
    analytics overview,
    project overview,
  ]
---

# Overview panels

Plane shows a summary next to your work instead of making you build a report. A project, a cycle, a module, a teamspace, an initiative, a release, and a page each have an overview panel that tells you where things stand: how much is done, who owns it, what needs attention, and what changed.

This page lists every one of them. Use the table to find the panel you are looking at, then read the section for that screen. Each section ends with a link to the page that covers the feature in depth.

## How overview panels work

A few behaviors are the same on every screen.

- **Progress counts completed work against the scope.** On the cycle, module, initiative, and release panels, the percentage is completed work items divided by the total minus cancelled ones, rounded to the nearest whole number. A panel shows cancelled work next to the count, for example `8/10 (2 cancelled)`.
- **Side panels and peeks show the same content.** On a cycle or module, the panel docks beside the work items on the detail page. From a list, the info icon on a row or card opens the same panel as a peek. An initiative opens in a peek from the Initiatives list in the same way.
- **Clicking a breakdown row filters the list on the detail page.** On a cycle or module page, selecting a row such as an assignee, a label, or a state group filters the work items next to the panel. In a peek, the rows are display only.
- **Plane remembers your choices in your browser.** It keeps whether a cycle or module panel is open or closed, and the breakdown tab you picked for each cycle and module.
- **You see only what you can access.** Teamspace, release, and initiative panels count only the work items you can view, so two people can see different numbers on the same panel.
- **A feature has to be on.** Cycles and modules have a project setting. Teamspaces, initiatives, releases, and customers have a workspace or project setting. When the feature is off, its panels do not appear.

## Home

The Home page is the first screen of a workspace. It has a greeting, then the widgets you have turned on.

- **Ask Plane AI** is a row with a chat box that opens Plane AI in full screen. It appears when Plane AI is turned on for the workspace.
- **Quicklinks** keeps links to the references you use most. Each link has a menu with **Edit**, **Open in new tab**, **Copy link**, and **Delete**.
- **Recents** lists what you opened lately. Filter it by **All**, **Work items**, **Pages**, or **Projects**. Selecting a work item opens it in a peek.
- **Your stickies** holds your sticky notes, with a search box and an **Add sticky** button.

Use **Manage widgets** to turn a widget on or off and to drag the widgets into your own order.

![Home with the greeting, Quicklinks, and Recents widgets](/images/overview-panels/home-widgets.webp#border)

Read more in [Home](/core-concepts/account/overview).

## Analytics Overview

The **Overview** tab of **Analytics** summarizes the whole workspace.

- A row of total cards counts users, admins, members, guests, projects, work items, cycles, and intake.
- **Project Insights** is a radar chart of project data with a summary of the projects beside it.
- **Active Projects** lists each active project with a completion badge. The badge is green above 50% and red at 50% or below.

A project filter at the top right limits the analytics to the projects you pick. The other Analytics tabs go deeper into projects, work items, cycles, modules, and intake.

![Analytics Overview tab with total cards, Project Insights, and Active Projects](/images/overview-panels/analytics-overview.webp#border)

Read more in [Analytics](/core-concepts/analytics#overview).

## Your work

**Your work** gathers a summary of your own work and your recent activity in one place.

Read more in [Your work](/your-work).

## Project Overview

The **Overview** of a project is the page to open when you want to know where the project stands. It brings together progress, project updates, the activity feed, and the project's properties in a side panel.

Read more in [Project Overview](/core-concepts/projects/project-overview).

## Cycles

### Cycle details panel

The details panel sits on the right of a cycle page. A toggle in the cycle header opens and closes it, and you can drag its edge to resize it. On the Cycles page, the info icon on a cycle opens the same panel as a peek.

The panel has these parts:

- **Header.** The cycle name, its status, an editable date range, and the description.
- **Properties.** **Lead**, **Members**, **Work items** as `completed/scope`, **Points**, and **Created by**. **Points** appears only when the project uses the **Points** estimate system, and not on completed cycles.
- **Progress.** A chart of the cycle's progress and a breakdown with the tabs **States**, **Assignees**, and **Labels**. The panel opens on **Assignees**. The chart appears once the cycle has started. A cycle with no dates shows **No Data yet**.

On the cycle page you can edit the dates if you can edit the cycle, change the estimate type of the chart, and select a row in the breakdown to filter the work items.

![Cycle details panel with the cycle header, Properties, and Progress with the burn-down chart](/images/overview-panels/cycle-details-panel.webp#border)

Read more in [Cycles](/core-concepts/cycles#track-progress).

### Active cycles

The **Active** tab of a project's Cycles page shows a progress block for each cycle running today. Users who can edit a cycle also see **End cycle** there.

To see every active cycle across projects, open **Cycles** in the workspace sidebar. Each card names its project, shows the days left, the owner, and the assignees, and has a **View cycle** button.

Read more in [Progress charts](/core-concepts/cycles#progress-charts) and [Active cycles across projects](/core-concepts/cycles#active-cycles-across-projects).

## Modules

The module details panel sits on the right of a module page. A toggle in the module header opens and closes it. On the Modules page, the info icon on a card or row opens the same panel as a peek.

The panel has these parts:

- **Properties.** **State**, **Dates**, **Lead**, and **Members**. You can edit them if you can edit the module and it is not archived.
- **Progress.** The completion percentage, `{completed} of {scope} work items done`, a bar split by state group, and a count and share for **Completed**, **Started**, **Unstarted**, **Backlog**, and **Cancelled**. **Completed on** shows the date once the module is completed.
- **Needs attention.** Two tiles, **Overdue** and **Blocked**, shown only when at least one is above zero. **Overdue** counts work items that are not completed or cancelled and are past their due date. **Blocked** counts work items that are not completed or cancelled and have an open **blocked by** dependency you can see. Archived and draft work items are not counted.
- **Breakdown.** Tabs for **State**, **Assignees**, **Labels**, and **Priority**. The first six rows show, then **Show more**.
- **Links.** The links attached to the module, with a **+** button to add one.

![Module details panel with properties, progress, and breakdown](/images/overview-panels/module-details-panel.webp#border)

Read more in [Modules](/core-concepts/modules#track-progress).

## Views

Views do not have an overview panel. The header of a view shows a count of the work items in the view, a **Locked** badge on a locked view, and a **Live** badge on a published view.

Read more in [Views](/core-concepts/views).

## Teamspaces

The **Overview** of a teamspace has a header, three sections, and a side panel.

- **Header.** The teamspace logo, name, description, and members, with **Link a project**.
- **Jump into.** Links to the teamspace's **Projects**, **Work items**, **Cycles**, **Views**, and **Pages**.
- **Team's progress.** A chart of completed and pending work items by **Due date**, **Start date**, or **Priority**, a summary of the teamspace's work items, and a banner such as "3 work items are overdue" when any are.
- **Relations.** The **Blocking** and **Blocked** tabs show up to five of your open work items that block a teammate or are blocked by one.
- **Team's stats.** A treemap by **Projects** or **Members**, with filters for state group, dependency, and due date.
- **Side panel.** Tabs for **Properties**, **Members**, **Comments**, and **Activity**.

Until you link a project, the page shows a **Get started** message and hides Team's progress, Relations, and Team's stats.

Read more in [Teamspaces](/teamspaces#teamspaces-overview).

## Initiatives

The **Overview** of an initiative has a main area and a side panel. The same layout opens as a peek from the Initiatives list, where a selector switches between **Side peek**, **Modal**, and **Full screen**.

- **Header.** A progress ring next to the title, and status pills that count project and work item updates as **On track**, **At risk**, and **Off track**. Select a pill to read those updates.
- **Progress.** A bar and tiles for **Backlog**, **Unstarted**, **Started**, **Completed**, and **Cancelled**, counting the work items in the initiative's projects and linked work items.
- **Scope breakdown.** Cards for **Projects** and **Work items**, with **View scope** to open the full Scope tab. A card appears only when it has something to count.
- **Links** and **Attachments.** Each section appears once it has at least one item.
- **Side panel.** **Properties**, **Comments**, and **Activity**.

![Initiative overview with progress, scope breakdown, and the properties side panel](/images/overview-panels/initiative-overview.webp#border)

Read more in [Initiatives](/core-concepts/projects/initiatives#track-progress).

## Releases

A release page has the tabs **Overview**, **Scope**, and **Changelog**. The **Overview** tab shows:

- A row of properties for **State**, **Target date**, and **Lead**, followed by **Tag**, **Labels**, and **Created by**.
- The description.
- **Progress**, with tiles for **Completed work items**, **Pending work items**, and **Cancelled work items**. The Completed tile shows `completed/scope` and the percentage.
- An **Activity** panel on the right that you can show or hide.

Workspace releases and project releases use the same layout.

![Release Overview with properties, description, and Progress tiles](/images/overview-panels/release-overview.webp#border)

Read more in [Releases](/releases#track-progress) and [Project releases](/projects/project-releases#track-progress).

## Customers

A customer page does not have an Overview tab. It has a **Properties** panel on the right with the customer's details, and the tabs **Requests** and **Linked work items** in the main area. A toggle in the header shows or hides the panel.

Read more in [Customers](/customers#view-and-manage-your-customers).

## Page analytics

Open **Analytics** from a page's options menu to see how one page is used. The panel has two tabs.

- **Overview.** Four tiles for **Total views**, **Unique views**, **Nested pages**, and **Attachments**, a **Views** chart with a range menu and an **Export** button, and the **Contributors** list.
- **Viewers.** Who viewed the page and when.

A collection has its own analytics panel. Open it with **Open analytics** in the collection header.

Read more in [Page analytics](/pages/page-analytics).

## Work item peek

Selecting a work item in a list, board, spreadsheet, calendar, or timeline opens it in a peek. The peek starts as a side panel. The layout switcher in its header changes it to **Modal** or **Full screen**, and a button opens the work item on its own page.

The peek shows the title and description, the work item widgets such as sub-work items and links, a **Properties** group, and the activity. The header also holds actions such as **Subscribe**, copy link, and the quick actions menu.

![Work item peek as a panel with the description, widgets, properties, and activity](/images/overview-panels/work-item-peek.webp#border)

Read more in [Work item details](/work-items/work-item-details#open-a-work-item).

## See also

- [Dashboards](/dashboards) for building your own reporting surface from work item data.
- [Analytics](/core-concepts/analytics) for workspace-wide charts and exports.
