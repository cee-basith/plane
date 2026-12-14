---
title: Work item properties
description: Reference for every default work item property in Plane, including state, priority, assignees, dates, estimate, cycle, modules, and more, with the rules and limits for each.
---

# Work item properties

Properties are the fields that describe a work item. Every work item has the same default properties. Admins can add [custom properties](#custom-properties) to each work item type.

You can set properties when you [create a work item](/work-items/create-and-manage-work-items#create-a-work-item), change them in the [detail view](/work-items/work-item-details), edit them inline in the List, Board, and Table layouts, or update many work items at once with [bulk operations](/core-concepts/issues/bulk-ops).

## Default properties

| Property    | What it holds                                                                                                                                                      |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Title       | A short summary of the work. Required, up to 255 characters.                                                                                                       |
| Description | The full details, written in a rich text editor. Plane keeps a [version history](/work-items/work-item-details#see-and-restore-earlier-versions).                  |
| Type        | The [work item type](/work-items/project-work-item-types), which decides which custom properties the work item has. New work items get the project's default type. |
| State       | Where the work item is in the project's process. New work items get the project's default state. See [States](/core-concepts/issues/states).                       |
| Priority    | Urgent, High, Medium, Low, or None. New work items get None.                                                                                                       |
| Assignees   | The members responsible for the work. A work item can have several assignees.                                                                                      |
| Labels      | Tags for grouping and filtering, such as `frontend` or `customer-reported`. A work item can have several labels. See [Labels](/core-concepts/issues/labels).       |
| Start date  | When work is planned to start.                                                                                                                                     |
| Due date    | When work is planned to finish. It can't be earlier than the start date.                                                                                           |
| Estimate    | How big the work is, in the project's estimate system: points, categories such as S, M, and L, or time. See [Estimates](/core-concepts/issues/estimates).          |
| Parent      | The larger work item this one belongs to. The parent can be in another project. See [Sub-work items](/work-items/work-item-details#add-sub-work-items).            |
| Cycle       | The [cycle](/core-concepts/cycles) the work is planned for. A work item can be in one cycle at a time.                                                             |
| Modules     | The [modules](/core-concepts/modules) the work belongs to. A work item can be in several modules.                                                                  |

## Properties that depend on other features

These properties only appear when the feature they belong to is on for the workspace or project.

| Property     | What it holds                                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Milestone    | The [milestone](/projects/milestones) the work counts toward. Plane warns you if the due date is after the milestone's target date. |
| Releases     | The [releases](/releases) the work ships in. A work item can be in several releases.                                                |
| Customers    | The [customers](/customers) who asked for the work, and their customer requests.                                                    |
| Tracked time | The total time logged in [worklogs](/core-concepts/issues/time-tracking). Plane adds it up for you. You can't edit it directly.     |

## Properties Plane sets for you

You can see these in the detail view and use them in filters, but you can't edit them.

| Property     | What it holds                                           |
| ------------ | ------------------------------------------------------- |
| ID           | The project identifier and a number, such as `WEB-142`. |
| Created by   | The member who created the work item.                   |
| Created on   | When the work item was created.                         |
| Updated on   | When anything on the work item last changed.            |
| Completed on | When the work item moved into a Completed state.        |

## Rules for assignees

Only project members with the Admin or Contributor role can be assigned to a work item. Commenters and Guests can't be assignees. See [Member roles](/roles-and-permissions/member-roles#project-roles).

When you assign someone to a work item, Plane subscribes them to it so they get notified about changes. See [Subscribers](/communication-and-collaboration/subscribers).

## Relations and dependencies

Relations, such as Relates to and Duplicate of, and dependencies, such as Blocked by and Blocking, connect a work item to other work items. They're not properties of a single work item, so you add them from the toolbar in the detail view. See [Add relations](/work-items/work-item-details#add-relations) and [Add dependencies](/work-items/work-item-details#add-dependencies).

## Custom properties

Custom properties hold information that's specific to your team, such as a Severity dropdown on bugs or a Customer impact number on feature requests. Admins add them to a work item type, and every work item of that type gets them.

| Property type  | What it holds                                          |
| -------------- | ------------------------------------------------------ |
| Text           | A short line or a paragraph of plain text.             |
| Number         | A number, such as a score or a count.                  |
| Dropdown       | One or several options from a list you define.         |
| Boolean        | Yes or no.                                             |
| Date           | A date.                                                |
| Member picker  | One or several workspace members.                      |
| Release picker | One or several releases.                               |
| Rich text      | Formatted text with headings, lists, code, and images. |
| URL            | A link.                                                |
| Formula        | A value Plane calculates from other properties.        |

![The Custom properties section of a bug: Severity set to Major with a red asterisk that marks it mandatory, Environment Production, Browser Chrome, three numbered steps to reproduce, and Found in release Acme 4.1](/images/work-items/work-item-properties/bug-work-item-properties.webp#border)

Each property can be mandatory, have a default value, or be read-only, depending on its type. See [Project work item types](/work-items/project-work-item-types#add-custom-properties) or [Workspace work item types](/work-items/workspace-work-item-types#create-workspace-custom-properties) for how to create them and the rules for each type.

## Show properties in a layout

In the List, Board, and Table layouts, you choose which properties show on each work item in [Display options](/core-concepts/issues/display-options). You can also group, sort, and filter by most properties. See [Filters](/core-concepts/issues/visualise_filter).
