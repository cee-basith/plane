---
title: Project labels
description: Create workspace-level labels, apply them to projects, and group the Projects page by label to find work by team, function or any category you choose.
keywords:
  [
    project labels,
    label projects,
    group projects,
    categorize projects,
    workspace labels,
    project tags,
    portfolio,
  ]
---

# Project Labels <Badge type="tip" text="Business" />

Project labels let you categorize projects across your workspace by team, function, priority, or any custom classification. Labels are defined at the workspace level and can be applied to any project. A project can have multiple labels.

Labels organize projects. They don't change who can access a project or what anyone can do in it; roles and project visibility handle that. Project labels are separate from the [labels on work items](/core-concepts/issues/labels), which belong to one project.

Project labels sit alongside [project states](/core-concepts/projects/project-states), and the **Labels** property shows on a project only when project states are turned on for the workspace.

## Create project labels

1. Go to **Workspace Settings → Projects**.
2. Click the **Project labels** tab.
3. Click **Add label**.
4. Enter a label title and choose a color. The title is required and can be up to 255 characters.
5. Click **Add**.

![Project labels tab in the workspace's Projects settings, listing Customer-facing, Core product, Internal, Revenue and Experiment, with an Add label button](/images/core-concepts/projects/project-labels/project-labels-settings.webp#border)

Label titles must be unique in the workspace. If one already exists, Plane says "Label with this name already exists". Before you create any, the tab reads "No labels yet" and "Create labels to group and filter projects across this workspace."

You can also create labels directly from the label picker when assigning them to a project.

## Apply labels to a project

Only project admins can change a project's labels.

- When you create a project, pick labels in the **Labels** field on the create form.
- On an existing project, open its **Overview** page and set **Labels** in the **Properties** tab. See [Project Overview](/core-concepts/projects/project-overview).

Each label shows as a chip on the project's card on the Projects page.

## Group projects by labels

In Board and List layouts, you can group projects by their labels:

- Each label appears as its own column or group.
- Projects appear under their assigned labels.
- Projects without labels appear in a **No Label** group.

![Projects page in the List layout grouped by label: Customer-facing with Web Platform and Mobile App, Core product with Mobile App, an empty Internal group, Revenue with Growth Experiments and Web Platform, Experiment with Growth Experiments, and Design System in the No Label group](/images/core-concepts/projects/project-labels/projects-list-grouped-by-label.webp#border)

This makes it easier to scan and manage projects by custom categories.

## Reorder labels and group them

In **Workspace Settings → Projects → Project labels**, drag labels to set their order or to nest them.

1. Hover over a label. A drag handle appears at its left edge.
2. Drag the label by the handle. To reorder, drop it between two labels, where a line shows the new position. To nest it, drop it onto another label. The label you drop onto gets an outline.

The label you drop onto becomes a label group, shown with a group icon and a list of the labels inside it. Nesting goes one level deep: a group can't go inside another label, and a label inside a group can't hold labels of its own.

To take a label out of a group, open its **…** menu and select **Remove from group**. A label inside a group has **Remove from group**, **Edit label** and **Delete** in its menu. A group has **Edit label** and **Delete label**.

<!-- SCREENSHOT NEEDED: Project labels tab in the workspace's Projects settings with one label group expanded to show two nested labels and a third label being dragged, with the drop line visible. -->

## Edit and delete labels

**Edit a label:**

1. Go to **Workspace Settings → Projects → Project labels**.
2. Click the **…** icon on the label and select **Edit label**.
3. Update the name or color and click **Update**.

**Delete a label:**

1. Click the **…** icon on the label and select **Delete**.

::: warning
Deleting a label removes it from all projects that had it assigned.
:::

## See also

- [Project states](/core-concepts/projects/project-states)
- [Manage projects](/core-concepts/projects/overview)
