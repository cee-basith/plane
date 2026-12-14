---
title: Display options for viewing work items
description: Customize display by showing specific properties, grouping by attributes, subgrouping, and ordering items to create the perfect project view.
---

# Display options

The Display dropdown in Plane gives you full control over how your work items are presented, grouped, and ordered. This flexibility ensures that you can tailor the layout to suit your workflow, whether you're a developer working through a backlog, a manager tracking priorities, or a QA engineer validating tasks. Let’s break down how you can make the most of this feature.

![The Display dropdown open over the Web Platform work items list, with Display Properties chips from ID to Releases, Group by set to States, Order by set to Manual - Rank, and the Show sub-work items and Show empty groups checkboxes](/images/core-concepts/issues/display-options/display-dropdown.webp#border)

## Display properties

Depending on the type of [layout](/core-concepts/issues/layouts) you're working with, you can choose which properties are shown or hidden for each work item. To customize, simply select the properties in the dropdown. This lets you declutter your view by hiding irrelevant fields while surfacing the ones you care about.

Here’s the list of properties you can display in the layout:

- ID
- Work item Type
- Assignee
- Start Date
- Due Date
- Labels
- Priority
- State
- Sub-work item Count
- Attachment Count
- Link
- Estimate
- Modules
- Cycle
- Dependencies
- Customer count
- Customer request count
- Releases

The Table layout can also show Milestones, Created on, Created by, and Updated on as columns.

## Group by

Grouping helps you organize work items based on shared attributes, making it easier to focus on specific workflows or priorities. You can group work items by:

- State
- State groups
- Priority
- Cycle
- Module
- Labels
- Assignees
- Created By
- Milestones
- Releases
- Work Item Types
- Parent type
- Initiatives
- Custom properties
- None

Grouping by **Milestones** is available in the List and Board layouts of a project that has [milestones](/projects/milestones) turned on. You can't sub-group by milestone.

**Parent type** groups work items under their parent of the type you pick. For example, choose Epic to see each epic as a group with its work items under it. When you group by parent type, **Show sub-work items** isn't available.

**Initiatives** groups work items under the initiatives they belong to. It appears when [initiatives](/core-concepts/projects/initiatives) are turned on for your workspace and you can view them. It's available in the List and Board layouts of a project's Work items page, cycles, modules and project views, and in workspace views.

**Custom properties** opens a searchable list of the custom properties you can group by. Pick one to create a group for each of its values, for example one group per option of a Severity dropdown. The list shows the properties linked to the work item types in the project, or in the workspace when you're in a workspace view, and it appears only when work item types are turned on. You can group by properties of these types:

- Dropdown
- Boolean
- Date
- Member picker
- Release picker

Properties of other types, such as Text, Number and Formula, aren't in the list. In the List and Board layouts, you can group by a custom property in projects and in workspace views. See [Work item properties](/work-items/work-item-properties#custom-properties) for how properties are set up.

![Work items in the List layout grouped by parent epic: the Offline sync engine and SSO and SCIM provisioning epics as groups, each with its work items, states, priorities, assignees, estimates and labels](/images/core-concepts/issues/display-options/list-grouped-by-parent-epic.webp#border)

## Sub-group by

In the Board layout, you can further refine your view by adding a sub-grouping. For example, you could group by State and then sub-group by Assignees to see the state of tasks per team member. The **Sub-group by** option appears only in the Board layout, and only once you've picked a **Group by** option other than **None**. Sub-grouping options include:

- State
- Priority
- Cycle
- Module
- Labels
- Assignees
- Created By
- Releases
- Work Item Types
- Parent type
- Initiatives
- Custom properties
- None

**Initiatives** and **Custom properties** work the same as in [Group by](#group-by). The two axes can't use the same option, and only one of them can use a custom property.

## Order by

Fine-tune the order of work items within groups to reflect your team’s priorities. Plane offers the following ordering options:

- Manual - Rank
- Created at
- Updated at
- Start date
- Due date
- Priority

Below the list, choose **Ascending** or **Descending** to set the direction. **Manual - Rank** isn't offered in the List, Board and Table layouts of workspace views, or while you group by State groups.

### When a PQL query sets the order

If the [PQL](/core-concepts/issues/plane-query-language) query in the filter bar has an `ORDER BY` clause, the query decides the order. The **Order by** row is then unavailable and reads **Set by PQL filters**. To order from the Display menu again, remove `ORDER BY` from the query. See [Sort and limit results](/core-concepts/issues/plane-query-language#sort-and-limit-results).

## Additional options

### Show sub-work items

Expand main work items to display their sub-work items directly within the layout.

### Show empty groups

Decide whether groups with no work items are visible.

---

Explore these options to find the configuration that works best for your team and transform your work item board into a focused, actionable workspace.
