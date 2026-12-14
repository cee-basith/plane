---
title: Bulk update multiple work items to save time
description: Learn how to save time by updating multiple work items at once in Plane. Change states, priorities, assignees, dates, and more with efficient bulk operations.
---

# Bulk Operations <Badge type="info" text="Pro" />

Working with multiple work items at once can save you significant time.

![Mobile App work items in the List layout filtered to Sprint 22, with three Backlog work items ticked and the bulk toolbar at the bottom reading 3 selected](/images/core-concepts/issues/bulk-ops/bulk-select-work-items.webp#border)

## Bulk edit work items

To perform bulk operations:

1. Make sure you're in either the **List** or **Table** layout - bulk operations aren't available in other layouts.
2. Select work items by clicking the checkbox next to each one, or use the select all checkbox at the top of the list.
3. After selecting work items, update the available properties at the bottom of the screen.
4. Click the **Update** button to apply your modifications. Until you click this button, your changes won't be saved.

## Available bulk operations

You can change these properties on all the selected work items at once:

- State, such as moving work items from In Progress to Done
- Priority
- Assignees
- Start and due dates
- Labels

On some plans, you can also change these: <!-- TODO(plan-tag): BULK_OPS_PRO. Confirm tier and add a <Badge>. HOLD: the plan that includes Parent and Milestone in the bulk toolbar is unconfirmed. -->

- Cycle
- Estimate
- Modules
- Milestone
- Releases
- Parent

![The bulk toolbar with 3 selected, State set to Todo, the Update button, and the Cycle picker open above it listing No cycle, Tech debt cleanup, Sprint 23, Sprint 22 and Sprint 21](/images/core-concepts/issues/bulk-ops/bulk-toolbar-cycle-picker.webp#border)

Cycle, Modules, Milestone, and Estimate appear only when the project has that feature turned on. Milestone appears only after a project admin [turns on milestones](/projects/milestones#turn-on-milestones). These properties appear when you work in a project.

You can't change work item types in bulk. To change a work item's type, open it and use [Switch work item type](/work-items/project-work-item-types#switch-work-item-types).

Plane checks the same rules as it does for a single work item. If a change would put a start date after a due date, break a workflow's allowed state transitions, or add a release the project can't use, Plane shows an error that names the rule the update broke.

## Set or remove a parent

To put all the selected work items under one parent, or to clear their parent:

1. Select the work items in a project's **List** or **Table** layout.
2. In the bulk toolbar, click **Parent**.
3. Search for a work item and select it as the parent. To clear the parent instead, choose **Remove parent**.
4. Click **Update**. Until you do, nothing changes.

The picker leaves out the selected work items and all levels of their sub-work items. A work item that is already the parent of the selection is marked with a hyphen. Choosing the same parent again, or **Remove parent** again, undoes your choice.

<!-- SCREENSHOT NEEDED: bulk toolbar with 3 work items selected and the Parent picker open, showing the pinned Remove parent row above the search results -->

**Parent** is greyed out, and a tooltip says why, when the selection can't take a parent. This check applies once your work item types sit on [hierarchy levels](/work-items/workspace-work-item-types#hierarchy):

- The selection includes an epic: "Your selection includes an epic. Epics can't have a parent."
- The selected work items sit on different hierarchy levels: "Select work items from the same hierarchy level to set a parent."
- The selected work items are on the top level of the hierarchy: "Work items at the top of the hierarchy can't have a parent."

When you click **Update**, Plane rejects the change and shows an error if:

- The parent can't be found in the workspace.
- Some of the selected work items sit above the parent, which would make a loop. Choose a parent that isn't one of their sub-work items.
- Some of the selected work items can't sit under the parent because of hierarchy. Choose a parent one level above them.

For the same change on a single work item, see [Set or change the parent](/work-items/work-item-details#set-or-change-the-parent).

## Copy work items

Select the work items you want, then choose **Make a copy** from the bulk actions. Pick a destination project — it defaults to the current one — and confirm.

![Copy selected work items dialog with Copy to project set to Mobile App and the note that all default and custom property values will remain the same](/images/core-concepts/issues/bulk-ops/copy-selected-work-items-dialog.webp#border)

Which properties survive the copy depends on whether the destination is the same project or a different one. See [What gets copied](/work-items/create-and-manage-work-items#what-gets-copied) for the full field-by-field breakdown; bulk copies follow the same rules as copying a single work item.

A few things specific to copying in bulk:

- You can copy up to **1000 work items** at a time.
- You need permission to create work items in the destination project.
- The copy runs in the background, so the new work items appear in the destination project shortly after you confirm rather than all at once.
- If the selection contains epics and the destination project has no Epic type, the epics are copied as regular work items with the destination's default type.

## Subscribe to multiple work items

If you need to keep track of several work items at once, you can subscribe to multiple work items in a single operation. This ensures you'll receive notifications about any updates to those work items.

## Manage work item lifecycle

You can also perform bulk management actions:

- Archive multiple work items when they're no longer active but you want to preserve their history. Only work items in a Completed or Cancelled state can be archived. If the selection includes work items in other states, Plane shows an error instead of archiving.
- Move multiple work items to [Trash](/workspaces/trash) if they're no longer needed. Their sub-work items move with them. You can restore them from Trash for 60 days.

## Tips for bulk operations

- Take advantage of filters to select related work items more easily.
- Double-check your selection before performing destructive actions like deletion.
- Consider using bulk operations during project transitions or when doing major reorganization of work
