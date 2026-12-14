---
title: Time tracking to log hours on tasks
description: Log hours on work items, view timesheet records, and download comprehensive reports for project time management.
---

# Time Tracking <Badge type="info" text="Pro" />

> **Role**: Project Admins turn Time Tracking on. Admins and Contributors can log time. Commenters and Guests can't.

## Overview

Log time per work item, see how much time each project member spent, and download consolidated worklogs from one screen with Time Tracking in Plane.

Project members can easily log the time they spend working on specific work items directly within the work item details page. Each time entry can include details such as the amount of time spent and optional notes to provide context. Plane also offers comprehensive reports that aggregate time-tracking data across different projects helping managers analyze productivity and ensure successful project delivery.

![Work item side peek over the Mobile App List layout, scrolled to Properties with Tracked time 3h 45m, and the Worklogs tab with Jonas Weber's two entries, 1h 15m and 2h 30m](/images/core-concepts/issues/time-tracking/work-item-tracked-time.webp#border)

## Turn on Time Tracking

To turn on the Time Tracking feature on your project, follow the steps below:

1. Click the **…** icon next to your project name on the sidebar and click **Settings**.

2. Select **Features** on the right pane. Turn on the **Time Tracking** toggle button.

   ![Time tracking settings with the Enable time tracking switch on](/images/core-concepts/issues/time-tracking/time-tracking-feature-setting.webp#border)

The Time Tracking feature is now turned on for your project.

## Log time

To track time on your work items, follow the steps below:

1. Under your project, open the work item on which you want to log time.
2. Click the **+ Log work** button. Enter the hours and minutes, and add a description if you want one. The day picker starts on today. Click **Save**.

   ![Log work popover open under the Log work button on a work item's Worklogs tab, with 1 hour, 30 minutes and a description filled in, and Cancel and Save buttons, beside Jonas Weber's two worklog entries](/images/core-concepts/issues/time-tracking/log-work-form.webp#border)
   <!-- SCREENSHOT NEEDED: the Log work popover with the day picker above the Hours and Minutes fields, showing today's date and the Description field below -->

3. The **Tracked time** property will display the logged time. Every time you log work to the work item, this property is updated.

Each entry needs at least 1 minute. If hours and minutes add up to less, the form shows **Enter at least 1 minute.** and doesn't save. If Plane rejects the values, you see **Check the hours and minutes, then try again.**

You can't log time on an archived work item or on an intake work item.

### Log time for a past day

An entry counts for the day you pick, not the day you save it. To log time for an earlier day:

1. Click **+ Log work** on the work item.
2. Click the day picker, which shows **Pick the day you worked** until you choose a day, and select the day you worked.
3. Enter the hours and minutes, then click **Save**.

If you don't change the day, the entry counts for today. You can pick today or any earlier day. If a future day is refused, you see **You can't log time for a future day. Pick today or an earlier day.**

The picked day decides which day the entry falls on in the [worklogs table](#view-worklogs), in its date range filter, and in downloads. When an entry is for a day other than the day you saved it, the activity trail reads "_name_ logged _duration_ for _date_", for example "Jonas Weber logged 2h 30m for Oct 3, 2026". Otherwise it reads "_name_ logged _duration_". Entries saved before the day picker existed count for the day they were created.

## Edit or delete a time log

To update or remove a time entry, find the worklog in the work item's activity trail. Click the … menu on the entry to see the options you have:

- **Edit**: opens the log with editable day, hours, minutes, and description fields. Adjust the values and click **Update**. The same rules apply as when you log time, including the 1 minute minimum and no future days.
- **Delete**: asks **Delete this worklog?** and says the time logged will be removed from reports and exports and that this can't be undone. Click **Delete worklog** to confirm. The Tracked time property on the work item updates automatically.

Contributors can edit and delete only their own time logs. Project Admins can edit and delete anyone's. Nobody can edit or delete a time log on an archived work item.

## View worklogs

Worklogs appear in two places: a workspace-wide page and a page for each project. Both list entries by the day they were logged for, newest day first, and leave out projects that are archived.

### Workspace worklogs

To view timesheet records for every project in the workspace, follow the steps below:

1. Click the **&or;** icon next to your workspace name on the sidebar and click **Workspace settings**.

2. Select **Worklogs** on the right pane to view the timesheet records.

   ![Workspace Worklogs settings with Users, Projects and Date range filters, the Download button, and a table of eight Mobile App worklogs showing the work item, who logged it and on which day, and the time](/images/core-concepts/issues/time-tracking/workspace-worklogs-table.webp#border)

3. You can filter the records by **Users**, **Projects** and **Date range**. The date range matches the day each entry was logged for.

Workspace Owners and Admins can open this page. A custom workspace role can include the **View Work Logs** permission for it, and **Export Work Logs** for downloads. See [Custom roles](/roles-and-permissions/custom-roles).

The table has these columns:

| Column        | What it shows                                                                    |
| ------------- | -------------------------------------------------------------------------------- |
| **Project**   | The project the work item belongs to.                                            |
| **Work item** | The work item identifier and name.                                               |
| **Logged**    | Who logged the time and for which day, for example "Jonas Weber on Oct 3, 2026". |
| **Time**      | The time logged, in hours and minutes.                                           |

### Project worklogs

To view timesheet records for one project, follow the steps below:

1. Click the **…** icon next to your project name on the sidebar and click **Settings**.

2. Select **Worklogs** under **General** on the right pane.

   <!-- SCREENSHOT NEEDED: Project settings > Worklogs page with the Users and Date range filters, the Download button and the worklogs table for one project -->

The page has the same table, filters and downloads as the workspace page, limited to this project. It has no **Projects** filter, and the **Users** filter lists the project's members. It describes itself as "Review and export time logged on this project's work items."

Project Admins can open this page, and so can Workspace Admins and Owners. It appears in project settings whether or not Time Tracking is on for the project. If your plan doesn't include time tracking, the page shows an **Upgrade** prompt instead of the table.

### Download worklogs

Use the **Download** button above the table to export the records that match your filters. Clicking **Download** exports a CSV file. To pick a format, open the menu on the button and choose **Excel** or **CSV**.

The export runs in the background. When you start one, a **Previous Downloads** list appears below the table with these columns: **Exported By**, **Exported On**, **Exported projects**, **Format**, **Status** and **Download**. The list refreshes by itself while an export is queued or processing. When the status is complete, click **Download** to get the file. An export that is no longer available shows **Expired**. If the export can't start, you see **Couldn't start the download. Try again.**

The file has one row per worklog, with these columns: **Project**, **Issue**, **Logged by**, **Logged On**, **Duration** and **Description**. **Duration** is in minutes.

<!-- HOLD: On the project Worklogs page the Download button creates the export through the workspace export endpoint, which requires the workspace "Export Work Logs" permission (workspace admins), while the project export endpoint and the Previous Downloads list require project manage. Confirm whether a Project Admin who is not a workspace admin can start a download from the project page. -->
