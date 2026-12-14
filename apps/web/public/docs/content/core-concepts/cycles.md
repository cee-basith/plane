---
title: Create and manage cycles in Plane
description: Create cycles, organize work items, track progress, and archive or export your work.
---

# Cycles

A cycle groups work items for a set period, such as a two-week sprint. Use cycles to plan what your team will work on next and review what remains when that period ends. Cycles organize work by time, while [modules](/core-concepts/modules) group work by a feature or area of the project.

![Sprint 21 in the Mobile App project: the cycle's work items in the list layout with their states, priorities, assignees, and labels, beside the details panel with the sprint's dates, properties, and burn-down chart](/images/core-concepts/cycles/cycle-work-items-and-details.webp#border)

## Turn on cycles

Cycles are off in a new project. You can turn them on in the features step that follows **Create project**, or later in project settings:

1. Open your project's menu and select **Settings**.
2. Under **Features**, select **Cycles**.
3. Turn on **Enable cycles**.

A project created from a template takes the template's setting instead.

The same page holds **Parallel cycles**, **Auto-schedule cycles**, and **Manual cycle advancement**. They stay unavailable until cycles are on. Only project admins and workspace admins can change these settings, so if you can't, ask a project admin.

![Cycles settings with Enable cycles and Parallel cycles turned on](/images/core-concepts/cycles/cycles-settings-enable-parallel.webp#border)

## Create a cycle

1. Open **Cycles** in your project sidebar.
2. Click **Add cycle**.
3. Enter a **Title**.
4. Add a description and pick a **Date range** if you have them.
5. Click **Create cycle**.

You can also press `N`, then `C` to open the creation dialog. The dialog has a project selector in its header, so you can create the cycle in another project from there. A cycle needs both a start date and a due date, or neither. If you don't pick a date range, the cycle stays in draft until you schedule it.

By default, cycles in the same project cannot have overlapping dates. If the dates you pick overlap an active or upcoming cycle, Plane says you already have a cycle on those dates and suggests removing the dates to create a draft instead. To schedule overlapping work periods, enable [parallel cycles](#parallel-cycles).

![Create cycle dialog for Mobile App with the title Sprint 24, a description, and a two-week date range](/images/core-concepts/cycles/create-cycle-dialog.webp#border)

Cycle dates follow the project's timezone. In a cycle's details panel, the date range shows the project's offset, such as **UTC +05:30**, when it isn't zero. Hover over the date range to see the dates **In your timezone**, based on your [profile settings](/core-concepts/account/settings#timezone-and-language).

### Parallel cycles <Badge type="warning" text="Enterprise Grid" />

To run more than one cycle at a time, open **Features > Cycles** in project settings and turn on **Parallel cycles**, on the same page as **Enable cycles**. You can then create overlapping date ranges and have multiple active cycles in the project. This helps when teams work on separate streams, for example a two-week sprint running alongside a longer release cycle.

Each active cycle has its own work items and progress. A work item still belongs to only one cycle at a time. Adding it to another cycle moves it there.

With parallel cycles on, you can start any upcoming cycle, not only the next one. Each active cycle also gets its own card on the workspace [Active cycles](#active-cycles-across-projects) page and appears in teamspace cycle views.

If you turn parallel cycles off after overlapping cycles exist, those cycles stay as they are. New dates, and date changes to existing cycles, are checked for overlaps again, so you can't create a new overlap or move an overlapping cycle's dates.

### Auto-schedule cycles <Badge type="tip" text="Business" />

To create cycles on a recurring schedule:

1. Open **Features > Cycles** in project settings.
2. Turn on **Auto-schedule cycles**. The fields open for editing.
3. Enter a title and configure the schedule using the fields below.
4. Click **Save**, or **Discard** to drop your changes.

| Field                        | What to set                                                                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Cycle Title**              | A base name. Plane adds a number to each cycle it creates. If you set the title to "Sprint", cycles are named "Sprint 1", "Sprint 2", and so on. |
| **Cycle Duration**           | The length of each cycle in weeks, from 1 to 30.                                                                                                 |
| **Cooldown Period**          | The number of days between cycles. Use zero for no gap.                                                                                          |
| **Cycle starts day**         | The date the first cycle starts. It can't be in the past.                                                                                        |
| **Number of future cycles**  | How many upcoming cycles to keep scheduled, from one to three.                                                                                   |
| **Auto-rollover work items** | Whether to move unfinished work items into the next cycle automatically on the day a cycle completes.                                            |

![Auto-schedule cycles card in edit mode with Cycle Title, Cycle Duration, Cooldown Period, Cycle starts day, Number of future cycles, Auto-rollover work items, and the Discard and Save buttons](/images/core-concepts/cycles/auto-schedule-cycles-form.webp#border)

After you save, the fields are read-only. To change the schedule, click **Edit** next to the toggle, update the fields, and click **Save**. Only project admins can change the schedule.

Once the schedule is on, Plane:

- Creates upcoming cycles when you save, until the project has the number of future cycles you set. Upcoming cycles that people created by hand count toward that number.
- Creates another cycle each time a cycle starts, to keep the same number of upcoming cycles.
- Starts each new cycle after the last upcoming cycle, plus the cooldown period.
- Numbers each new cycle after the last one it created. If you change the title, numbering starts again at 1.
- With **Auto-rollover work items** on, moves backlog, unstarted, and started work items into the next cycle when a cycle ends, including when someone completes it early. Completed and cancelled work items stay behind.

Saving a new configuration only adds missing cycles. It doesn't rename, reschedule, or delete upcoming cycles that already exist, even if you lower the number of future cycles.

## Add work items

Open a cycle, click **+** on the work item list's header, and choose **Create work item** or **Add an existing work item**. A cycle with no work items shows **Create work item** and **Add existing work item** buttons instead.

![Sprint 21's work item list with the + menu on its header open, showing Create work item and Add an existing work item](/images/core-concepts/cycles/cycle-add-existing-work-item-menu.webp#border)

You can also select the **Cycle** property in a work item's details. A work item can belong to one cycle at a time. Selecting another cycle moves the work item out of its previous cycle. Completed cycles don't appear in the list, and you can't add work items to them.

## Cycle states

Plane determines a cycle's state from its dates.

| State         | Meaning                                                           |
| ------------- | ----------------------------------------------------------------- |
| **Draft**     | The cycle has no dates yet.                                       |
| **Upcoming**  | The start date is in the future.                                  |
| **Active**    | The current date falls within the cycle's date range.             |
| **Completed** | The due date has passed or someone has completed the cycle early. |

On the cycle list, an active cycle's badge reads **In progress** or shows the days left.

A completed cycle can still contain unfinished work items. Completing a cycle does not change those work items' states.

To edit a draft, upcoming, or active cycle, open its menu and select **Edit**. In the **Update cycle** dialog, you can change its title, description, and dates. You can also change the dates from the cycle's details panel. Date changes must still respect the project's overlap setting. Completed and archived cycles are not editable.

### Start or complete a cycle early <Badge type="info" text="Pro" />

While Cycles typically run for their set duration, sometimes you need more flexibility in managing your work periods. You can manually control when a Cycle begins or ends using the interface controls.

To start a cycle, open the three-dot menu (⋯) on the upcoming cycle and select **Start cycle**, then confirm in the **Sure you want to start this cycle?** dialog. This is useful when you want to begin a planned cycle earlier than its scheduled start date or if you need to start a fresh cycle immediately.

::: tip
By default, you can only start the earliest upcoming cycle, and only while no other cycle is in progress. You'll need to complete the active one first. With [parallel cycles](/core-concepts/cycles#parallel-cycles) enabled, this restriction is removed and you can start any upcoming cycle while others run.
:::

<!-- SCREENSHOT NEEDED: Start cycle in an upcoming cycle's three-dot menu. The earlier capture was only on the CDN (cycles/start-cycle.webp); recapture into /images/core-concepts/cycles/. -->

To complete a cycle before its scheduled end date:

1. Click the three-dot menu (⋯) on the active cycle.

2. Select **Complete cycle**.

3. In the dialog, click **Complete cycle** to confirm. If the cycle has no unfinished work items, the dialog asks **Sure you want to complete this cycle now?** and warns that you can't edit the cycle after it is completed and that its data is frozen for analytics. If it has unfinished work items, the dialog asks you to choose what happens to them. See [Choose what happens to unfinished work](#choose-what-happens-to-unfinished-work).

   ::: warning
   You can't restart a cycle after it's been manually completed.
   :::

4. Once you complete a cycle, it is marked as completed and moves to your **Completed cycle** section.

<!-- SCREENSHOT NEEDED: Complete cycle in the active cycle's three-dot menu. The earlier capture was only on the CDN (cycles/end-cycle.webp); recapture into /images/core-concepts/cycles/. -->

The burn-down chart and progress metrics are finalized based on the completion status at the time you complete the cycle.

This manual control gives you the flexibility to adapt your cycles to your team's actual work rhythm, rather than being strictly bound to predetermined dates.

### Choose what happens to unfinished work

When a cycle has unfinished work items, the **Complete cycle** dialog is titled **Choose what happens to incomplete work items.** and shows how many there are. Pick one option:

- **Leave pending work items in this cycle.** The work items stay in the completed cycle, in their current state.
- **Transfer pending work items to an upcoming cycle.** Pick an upcoming or draft cycle from **Select cycle**. Plane moves the unfinished work items there.

This applies whether or not [manual cycle advancement](#manual-cycle-advancement) is on. You can also transfer the work items later. See [Transfer unfinished work](#transfer-unfinished-work).

### Manual cycle advancement <Badge type="warning" text="Enterprise Grid" />

Cycles start and end automatically when their scheduled dates arrive. With this feature, a cycle's dates no longer trigger state changes on their own. Only cycle leads and admins can start or end them.

So if a cycle is scheduled to start on July 5, it stays upcoming past that date until a cycle lead or admin clicks **Start cycle**. If it's set to end on July 5, it keeps running until one of them clicks **Complete cycle**.

To enable this feature:

1. Go to **Settings → Features → Cycles** inside the project.
2. Find **Manual cycle advancement** and toggle it on.

With this setting on, **Start cycle** and **Complete cycle** appear as buttons on the cycle, in the cycle list and in the cycle's header, instead of in the three-dot menu. Completing a cycle works the same way, including the [choice for unfinished work items](#choose-what-happens-to-unfinished-work).

> Turning this off does not affect any cycle already in progress, it only restores automatic scheduling going forward.

### Transfer unfinished work

If a completed cycle has unfinished work that you have not transferred yet, you can move it to another cycle. You need permission to edit the cycle.

1. Open the completed cycle. A banner reads **Completed cycles are not editable**.
2. Click **Transfer work items**. You can also click **Transfer {count} work items** on the cycle's row in the cycle list.
3. Select an active, upcoming, or draft cycle in the same project.
4. Click **Submit**.

Plane moves the work items in backlog, unstarted, and started states. Completed and cancelled work items stay in the original cycle. The transfer option disappears after you use it once for a cycle.

## Track progress

Open a cycle to review its work items. The details panel on the right of the cycle page shows the cycle's progress: a chart and breakdowns by state, assignee, and label, so you can find unfinished work before the due date. On the **Cycles** page, click the info icon on a cycle to open the same panel as a peek without leaving the list. Use the panel toggle in the cycle header to hide the panel and give the list more room, and drag its edge to resize it.

The panel has three parts:

- The header shows the cycle's name, its status, its date range, and its description. If you can edit the cycle, you can change the dates here.
- **Properties** lists the **Lead**, the **Members**, the **Work items** as completed out of scope with the cancelled count in brackets, such as `8/10 (2 cancelled)`, the **Points** when the project uses the **Points** estimate system, and **Created by**. Completed cycles don't show **Points**.
- **Progress** has the chart and the breakdown. The breakdown opens on the **Assignees** tab, and you can switch to **States** or **Labels**. Plane remembers the tab you last used for each cycle. On the cycle page, click a row to filter the cycle's work items by that assignee, label, or state group. In the peek, the rows only show numbers.

The chart appears once the cycle has started. A cycle without dates shows **No Data yet**.

![Progress section of a cycle's details panel with the burn-down chart for work items and the Assignees breakdown](/images/core-concepts/cycles/cycle-details-progress-breakdown.webp#border)

### Progress charts <Badge type="info" text="Pro" />

The **Active** tab on the project's **Cycles** page shows each active cycle's chart with a summary beside it. When several cycles are active, the first one is expanded and the others appear as compact rows. Click a row to expand it. Each row shows the cycle's completion percentage, its completed work items out of its scope, and whether it's leading or trailing.

The selector above the chart reads as one sentence, such as **Burn-down** for **Work items**. Choose **Burn-down** to compare remaining work with the ideal pace, or **Build-up** to compare completed work with that pace. Use **Work items** to measure progress by item count. If the project uses point or time estimates, choose **Estimates** to measure the remaining or completed effort. Time estimates show in hours. Category estimates don't have this option.

![Active tab of Web Platform's Cycles page with Sprint 42 expanded to its summary and burn-down chart, and Release 4.2 as a compact row](/images/core-concepts/cycles/active-cycles-tab-burndown.webp#border)

The ideal pace is a straight line across the cycle's days, scaled to its scope. When the team is ahead, the area between the ideal line and the actual line is green. When the team is behind, it's red. A progress ring shows the share of the scope that's done.

The summary's headline says whether the cycle is leading or trailing the ideal pace, and by how much, such as **Trailing by 3 work items**. Leading shows in green and trailing in red. The rest of the summary uses these terms:

| Metric                    | Meaning                                                                                   |
| ------------------------- | ----------------------------------------------------------------------------------------- |
| **Today's ideal Pending** | How much work should still be pending today at the ideal pace. Shown for burn-down.       |
| **Today's ideal Done**    | How much work should be done by today at the ideal pace. Shown for build-up.              |
| **Pending**               | Work that is neither completed nor cancelled.                                             |
| **Started**               | Work items in a started state.                                                            |
| **Scope**                 | All work in the cycle except cancelled work. Scope changes when work is added or removed. |
| **Done**                  | Completed work.                                                                           |
| **Unstarted**             | Work items in an unstarted state, separate from backlog.                                  |
| **Backlog**               | Work items in a backlog state.                                                            |

The chart's legend and tooltips call started work **In-progress**. Below the summary, Plane notes how many cancelled work items it excluded and how many times the scope has changed. Hover over a row to highlight its line on the chart, or click it to filter the work items by that state group.

### Completed cycles

On the **Completed** tab, each cycle has a chart you can expand. Use **Show burn-down** or **Hide burn-down** on a cycle, or **Collapse all charts**, to control them. A cycle that had no work items shows "No work items were in this cycle, so there's no chart".

Beside the chart, **Final breakdown** shows how the cycle ended on its end date:

- The headline reads **All work done**, or how many work items were not done. For unfinished work it adds "Still in this cycle. Transfer them from the row."
- **State groups at end** lists **Ideal pending at end** or **Ideal done at end**, **Pending** or **Done**, **Started**, and **Scope**.
- **Other state groups** lists **Unstarted** and **Backlog**.
- The footer notes how many canceled work items were excluded and how many times the scope changed.

## View and find cycles

Use the **Active**, **Upcoming**, and **Completed** tabs on the project's **Cycles** page. Draft cycles appear with upcoming cycles. Search by name or filter by **Start date** and **Due date** to narrow the list.

Open a cycle's menu and select **Copy link** to share it, or **Add to favorites** to save it for later.

![Upcoming tab of Mobile App's Cycles page with the Tech debt cleanup draft's menu open, showing Copy link and Add to favorites](/images/core-concepts/cycles/cycles-list-row-menu.webp#border)

Depending on the cycle's state and your permissions, the menu can also show **Edit**, **Open in new tab**, **Start cycle**, **Complete cycle**, **Export**, **Archive**, **Restore**, and **Delete**.

### Active cycles across projects <Badge type="info" text="Pro" />

Open **Cycles** in the workspace sidebar to see the **Active cycles** page, with the active cycles of every project you can view. Each active cycle gets its own card, labeled with its project, so a project that uses parallel cycles gets one card for each active cycle. A card shows the days left, the cycle's lead and assignees, a **View cycle** button, and the cycle's progress chart with whether it's leading or trailing the ideal pace.

A teamspace's **Cycles** view shows **Current**, **Upcoming**, and **Completed** cycles from its linked projects.

![Workspace Active cycles page with Web Platform's Release 4.2 card showing 11 days left, the lead's avatar, View cycle, its summary trailing the ideal pace, and its burn-down chart, followed by the header of Growth Experiments' Sprint 1 card](/images/core-concepts/cycles/workspace-active-cycles-view.webp#border)

## Archive a cycle

Only completed cycles can be archived. For any other cycle, **Archive** appears in the menu but is turned off. To archive a completed cycle, open its menu and select **Archive**. Click **Archive** in the confirmation dialog.

To find archived cycles, open the project's menu, select **Open archives**, and open the **Cycles** tab. To return a cycle to the completed list, select **Restore** from its menu. The cycle is restored right away, without a confirmation.

![Cycles tab of Mobile App's archives with Sprint 18's menu open, showing Open in new tab, Copy link, and Restore](/images/core-concepts/cycles/archived-cycles-restore-menu.webp#border)

## Delete a cycle

You can delete a draft, upcoming, or active cycle from its menu. Use **Archive** to remove a completed cycle from the main list. Project admins can delete any cycle, and contributors can delete cycles they created.

::: warning
Deleting a cycle cannot be undone. The cycle and its progress view are no longer available. Its work items remain in the project, without a link to the deleted cycle.
:::

1. Open the cycle's menu and select **Delete**.
2. Click **Delete** to confirm.

## Export work items <Badge type="info" text="Pro" />

The export contains the cycle's work items and their properties, with the current work item filters applied. You need permission to export, which commenters and guests don't have.

1. Open an unarchived cycle.
2. Apply the filters you want to use.
3. Open the menu and select **Export**.
4. Choose **CSV**, **Excel**, or **JSON**.
5. Click **Continue**.
6. Click **View Exports** in the **Export started** message to open workspace **Exports** in a new tab.
7. Under **Previous exports**, click **Download** when the export is complete.

**Export** is also in each cycle's menu on the **Cycles** page. See [custom exports](/core-concepts/export#custom-exports) for more export options.
