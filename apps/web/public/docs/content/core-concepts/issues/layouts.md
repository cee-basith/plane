---
title: Project layouts
toc_max_heading_level: 2
description: Use layouts to visualize, organize, and manage your work items based on your team's workflow preferences.
---

# Layouts

Plane provides five flexible layouts to view and manage your work items, tailored to suit different workflows. Each layout offers unique benefits, so you can easily switch perspectives and optimize your team’s productivity.

![Mobile App work items in the List layout, grouped by state, with the Backlog and Todo groups and each work item's state, priority, dates, assignee, module, cycle, and labels](/images/core-concepts/issues/layouts/work-items-list-layout.webp#border)

## List layout

The List layout is a straightforward, text-based view ideal for scanning and organizing tasks. It displays all your work items in an ordered list, which can be grouped by properties like priority, assignee, or labels. You can also drag and drop tasks to adjust their positions. This layout is particularly useful for getting a quick snapshot of all project activities.

### Key features

- **Grouping**: Group work items by properties such as priority or assignee.
- **Hierarchy**: View parent-child work item relationships.
- **Drag and Drop**: Rearrange tasks directly within the list.

![The In Progress group in the List layout with Mobile 3.8 release expanded, its sub-work items nested under it with their own states, priorities, and dates](/images/core-concepts/issues/layouts/list-layout-sub-work-items.webp#border)

## Board layout

The Board layout resembles a Kanban board, with work items represented as cards in vertical columns. It’s perfect for visualizing work stages like Backlog, In Progress, or Done.

### Key features

- **Column organization**: Define stages for workflows.
- **Subgroups**: Subgroup tasks to add finer categorizations.
- **Status updates**: Drag and drop cards between columns to reflect progress.
- **State groups across projects** <Badge type="warning" text="Enterprise Grid" />: In workspace views and teamspaces, the board groups by state group. Drag a card into another column and pick one of its project's states. See [Change state by dragging in workspace views](/core-concepts/views#change-state-by-dragging-in-workspace-views). The List layout works the same way.

<Clip src="/images/core-concepts/issues/layouts/board-drag-to-in-review.mp4" poster="/images/core-concepts/issues/layouts/board-drag-to-in-review.poster.webp" alt="A work item card dragged from the In Progress column to In Review on the board, where its state changes to In Review" />

## Calendar layout

The Calendar layout maps out your work items by their due dates. It's perfect for tracking deadlines and planning ahead. Only tasks with defined due dates are displayed, allowing you to focus on what’s due and when.

### Key features

- **Date-based planning**: Displays work items based on their end dates.
- **Drag and Drop**: Adjust due dates by moving tasks across the calendar.
- **Month or week view**: Switch between a month and a single week from the **Options** menu.
- **Weekends**: Weekends are hidden until you turn them on.

![Calendar layout for November 2026 with weeks starting on Monday, today highlighted, and the 3.8 release work items on their due dates over three weeks, from Cut the 3.8 release branch to Submit 3.8 for store review](/images/core-concepts/issues/layouts/calendar-layout-release-checklist.webp#border)

<!-- SCREENSHOT NEEDED: the Calendar layout header with the Options menu open, showing Month layout selected, Week layout, and the Show weekends checkbox, with weekends hidden in the grid behind it -->

### Calendar options

Click **Options** in the calendar header to open the menu:

- **Month layout** shows a full month. This is the default.
- **Week layout** shows one week. Use the previous and next arrows to move a week at a time. The month and year title can't be clicked to pick another month in this layout.
- **Show weekends** adds your weekend days to the calendar. Weekend days are Saturday and Sunday unless you change them in your **Weekend days** preference. This option is off by default.

## Table layout

The Table layout offers a spreadsheet-like interface, great for bulk editing and analyzing detailed work item data. Each row represents a work item, and columns display attributes like assignee, priority, and dates.

### Key features

- **Keyboard navigation**: Quickly update task properties.
- **Bulk edits**: Modify multiple rows at once.

![Work items in the Table layout ordered by due date, latest first, with columns for priority, assignees, start date and due date](/images/core-concepts/issues/layouts/table-layout-work-items.webp#border)

## Timeline layout

The Timeline layout, similar to a Gantt chart, shows your project's progress over time. You can see how long tasks take, when they start and finish, and how they connect to each other. Tasks with start and end dates appear as bars, giving a clear picture of how work fits together.

### Key features

- **Drag and drop**: Adjust start and end dates directly.
- **Dependencies**: Link tasks to define order and precedence. Connectors turn red where dates conflict. See [Dependencies in Timeline](/core-concepts/issues/timeline-dependency) for more info.

![Work items in the Timeline layout, ordered by start date, with 14-day bars in two back-to-back groups from late October to mid-November, a dependency connector between two of them, and arrows on the rows whose bars are earlier](/images/core-concepts/issues/layouts/timeline-layout-onboarding-module.webp#border)

## Choose the right layout

Each layout offers a different lens to view your work. Switch between them to find the perspective that helps your team work best.

- Use **List** for simplicity and quick overviews.
- Choose **Board** for workflows that need a visual pipeline.
- Try **Calendar** for deadline-focused planning.
- Opt for **Table** when handling detailed data or performing bulk updates.
- Go for **Timeline** when managing dependencies or seeing the big picture.
