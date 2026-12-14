---
title: Workspace Work Item Types
description: Define work item types and custom properties at the workspace level, then import them into projects for consistent tracking across your organization.
---

# Workspace Work Item Types <Badge type="warning" text="Enterprise Grid" />

On the Enterprise Grid, work item types are defined at the workspace level by Workspace Admins and imported into projects.

This ensures consistency — a "Bug" in one project has the same properties and structure as a "Bug" in another — while keeping centralized governance over how work is tracked across your organization.

:::info
On Pro and Business plans, work item types are managed at the project level. See [Project Work Item Types](/work-items/project-work-item-types).
:::

## How workspace work item types work

Every workspace starts with a default type called **Task**. This is the base type for all work items and cannot be deleted. You can add custom properties to it, but it's always available as a fallback.

When you create additional types at the workspace level, they don't automatically appear in projects. Project Admins import the types they need from the workspace library, making only the relevant types available in their project. This keeps projects focused while maintaining centralized governance.

The type assigned to a work item determines its available properties and its behavior across workflows. Changes made to a type at the workspace level reflect across all projects using that type — there's no duplication.

:::tip
If you had work item types configured at the project level before upgrading to the Enterprise Grid, they've been rolled up to the workspace level. Project Admins can no longer create or edit types directly — that's now handled by Workspace Admins. Your existing types and properties are preserved and available in the workspace library.
:::

## Activate workspace work item types

:::warning
Work item types cannot be disabled once enabled for a workspace.
:::

> **Role**: Workspace Admin

1. Go to **Workspace Settings > Work item Types**.
2. Toggle on **Turn on Work item types for this workspace**.

Once enabled, you'll see the **Work item Types** and **Properties** tabs. The default **Task** type is already listed.

![The Work item Types tab of workspace settings, next to the Properties and Hierarchy tabs, listing six types (Bug, Story, Spike, Task (WEB), Epic and the default Task) with columns for Marked as, Status, Governance mode, Hierarchy level, Properties and Projects using](/images/work-items/workspace-work-item-types/workspace-work-item-types-list.webp#border)

## Create workspace work item type

> **Role**: Workspace Admin

1. On the **Work item Types** tab, click **Add work item type**.
2. In the modal, enter a unique name and a description that explains what this type is for and when to use it.
3. Click the icon to the left of the name to choose a custom icon and color.
4. Click **Add work item type**.

When initiatives use a [work item type rollup](/core-concepts/projects/initiatives#choose-which-work-item-types-roll-up), the dialog also has an **Include in initiatives** checkbox, selected by default. Clear it to keep work items of the new type out of initiatives and their progress.

![Create work item type dialog filled in for Incident, with a red warning-triangle icon, the description A production problem that needs an immediate response, and Hierarchy level 1](/images/work-items/workspace-work-item-types/create-work-item-type-dialog.webp#border)

The new type appears in the list. Use the toggle next to it to control whether project members can select it when creating work items.

The type name must be **unique across the workspace**. A newly created type starts **inactive** until you turn it on with the toggle.

## How a type reaches projects

Creating a type at the workspace level makes it available in the workspace library, but it does not put the type into every project by itself. How a type reaches a project depends on its rollout setting:

| Rollout              | Behavior                                                                                                                                                         |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Import** (default) | The type is added to a project only when a Project Admin imports it from the workspace library. See [Import types into a project](#import-types-into-a-project). |
| **Mandatory**        | The type is present in **every** project and cannot be removed by a Project Admin. Marking a type Mandatory adds it to all existing projects immediately.        |

![Governance tab of the Story work item type with the Rollout type menu open on None (selected), Seed and Mandatory, each with its description](/images/work-items/workspace-work-item-types/type-rollout-menu.webp#border)

:::warning
Marking a type **Mandatory** adds it to every project right away, and a mandatory type cannot be deactivated or removed at the project level. Changing it back to Import later does **not** remove it from projects that already have it.
:::

The default **Task** type behaves like a workspace-wide type: it is present in every project and cannot be deleted or made inactive.

## Create workspace custom properties

> **Role**: Workspace Admin

Custom properties are fields you define at the workspace level and attach to one or more work item types. A property like "Severity" can be used across both "Bug" and "Incident" types without duplicating it. Properties are not automatically applied to all types — you explicitly choose which properties belong to which type.

### Create a property

1. Switch to the **Properties** tab.
2. Click **Add new property**.
3. Fill in the **Title** and **Description**.
4. Select a **Property type** from the dropdown.
5. Check **Mandatory property** if this field should be required when creating a work item of the linked type.
6. Click **Create**.

![Create new custom property dialog for a Reported by dropdown with a description, Single select, the options Customer and Internal, and Active checked](/images/work-items/workspace-work-item-types/create-property-dialog.webp#border)

The property is now available to attach to any work item type.

### Attach properties to a type

1. Switch to the **Work item Types** tab.
2. Expand the type you want to add properties to by clicking its arrow.
3. Click **+ Add properties**.
4. In the modal, select the properties you want to attach and click **Add**.

![Add properties dialog with Environment and Severity checked, Steps to reproduce, Browser and Found in release unchecked, and Acceptance criteria and Customer impact already linked](/images/work-items/workspace-work-item-types/add-existing-properties-dialog.webp#border)

If the modal shows "No properties available," either all existing properties are already linked to that type, or no custom properties have been created at the workspace level yet. Create new properties from the **Properties** tab first.

## Property settings

Every property, regardless of its type, shares a common set of settings.

**Title** (required)
The label members see on the work item. It must be unique within the type, and cannot reuse one of the reserved field names **state**, **due date**, **cycle**, or **modules**. Plane derives an internal name from the title automatically, which is what [formulas](#formula) and the API use to reference the field.

**Description**
Optional helper text explaining what the property is for.

**Icon**
An icon shown next to the property. Each property type has a sensible default.

**Mandatory**
When on, the value cannot be left empty and the work item cannot be created or saved without it. Marking a property mandatory **clears any default value**. Boolean, Formula, and read-only Text properties cannot be made mandatory. Cascading properties are made mandatory level by level instead. See [Cascading property](#cascading-property).

**Active**
Properties are active by default. Turn a property off to hide it without deleting it, and without losing values already entered on existing work items.

**Default value**
A value pre-filled on new work items. Only Number, Dropdown, and Member picker properties support a default value, and a mandatory property can't carry one.

**Single or multi select**
For Dropdown, Member picker, and Release picker properties, whether members can select one value or several.

**Display order**
New properties are added to the end of the type and can be reordered. The order set here is the order members see on the work item.

Several of these settings can be **overridden per context**, so the same property can be mandatory in one project or type and optional in another. See [Scope properties with contexts](#scope-properties-with-contexts).

## Property types

### Text

A freeform text field. When you add a text property, you choose one of three formats:

- **Single line:** A compact input for short values like names, codes, or labels.
- **Paragraph:** A multi-line input for longer freeform content.
- **Read-only:** A fixed text display. You enter the text when setting up the property, and members see it on every work item but cannot edit it. Read-only text properties cannot be marked as mandatory.

The format is chosen when the property is created and cannot be changed afterward.

### Number

A numeric field that accepts decimal values. You can optionally set a default value that pre-fills when a work item is created.

### Dropdown

A selection field backed by a list of options you define. When setting up the property, add your options under **Add options**. Each option can have a name and an icon, and options can be nested under a parent option. At least one option is required.

Choose **Single select** to let members pick one option at a time, or **Multi select** to allow multiple selections. You can mark one or more options as the default (a single-select property can have only one default, and a mandatory property cannot carry a default).

### Boolean

A true/false toggle. The default state is false. Because it already represents a complete two-state answer, boolean properties cannot be marked as mandatory.

### Date

A date picker field. You choose a display format for dates across this property:

- `Jan 15, 2025`
- `15/01/2025`
- `01/15/2025`
- `2025/01/15`

The format you pick applies consistently to all work items using this property, and can be changed at any time.

### Member picker

A people-selection field that lists the **members of the workspace**. Choose **Single select** to allow one member, or **Multi select** to allow several.

Members selected through a member picker property are automatically added as subscribers to that work item, so they receive notifications for updates, comments, and status changes.

### Release picker <Badge type="tip" text="Business" />

A field for linking a work item to one or more [releases](/releases) in the project. Supports multi-select.

### Rich text <Badge type="tip" text="Business" />

A full document editor field. Unlike a plain text property, rich text supports formatting: headings, lists, code blocks, inline code, bold, italic, and embedded images. Each work item stores its own content for the field, and that content is versioned and searchable. Content is sanitized on save, so scripts and unsafe HTML are removed. Rich text properties cannot be used to filter or group work items.

### URL

A field for a single URL. Members enter a link to an external resource, like a design file, a document, or a ticket in another tool, and it renders as a clickable link on the work item.

### Formula <Badge type="warning" text="Enterprise Grid" />

A computed, read-only field. You write an expression when setting up the property, and Plane evaluates it automatically for each work item. Members cannot edit the value directly; it always reflects the formula result.

**Referencing fields.** Reference another property with double curly braces: `\{\{field_name\}\}`. Field names are matched case-insensitively and ignore spaces versus underscores, so `\{\{start_date\}\}`, `\{\{Start Date\}\}`, and `\{\{START_DATE\}\}` all resolve to the same field. A formula can reference Text, Number, Date, and Boolean properties on the same work item type, and cannot reference itself.

**Result types.** A formula evaluates to a Number, Text, Date, or Boolean.

**Operators.**

- Arithmetic on numbers: `+ - * /`
- Dates: `\{\{end\}\} - \{\{start\}\}` gives the number of days; `\{\{date\}\} + 30` and `\{\{date\}\} - 7` shift a date.
- Text concatenation: `&` (numbers, dates, and booleans are converted to text automatically).
- Comparisons: `= != < <= > >=` (these return a Boolean).

**Functions.** `IF(condition, true_value, false_value)`, `ROUND`, `ABS`, `UPPER`, `LOWER`, `LEN`, `CONCAT`, `TODAY()`, `NOW()`.

**Examples.**

Categorize by estimate size:

```
IF(\{\{estimate_point\}\} > 5, "Large", "Small")
```

Flag high-priority items:

```
IF(\{\{priority\}\} = "HIGH", "Urgent: " & \{\{name\}\}, \{\{name\}\})
```

Days remaining until a deadline:

```
IF((\{\{due_date\}\} - TODAY()) < 0, "OVERDUE", (\{\{due_date\}\} - TODAY()) & " days remaining")
```

**Behavior.** If any referenced value is empty, the result is empty (an `IF()` branch that is not taken can still reference an empty field safely). A runtime error, such as dividing by zero, shows an error state rather than a value. Because the value is always derived, formula properties cannot be marked as mandatory.

### Cascading property <Badge type="warning" text="Enterprise Grid" />

A cascading property is a set of linked dropdowns, where each choice narrows the options in the next one. For example, a Location property could have Country, State, and City levels. Once a member picks a country, the State dropdown only shows states in that country.

To create one, choose **Cascading** as the property type.

**Levels.** A cascading property has between two and four levels, such as Country, State, and City. When you create the property, name each level. Plane starts with two levels named Level 1 and Level 2. Click **Add level** to add more. Level names can be up to 100 characters. Later, use **Manage levels** to rename levels, add levels at the bottom, or delete them. You can't reorder levels.

**Options.** After you create the property, Plane opens **Add cascading options**. Add the options for the first level, then add options under each one for the next level. Each option belongs to one option on the level above it, and two options under the same parent can't have the same name. Click **Skip** to add options later with **Manage options**.

**Sub-level labels.** An option can rename the next dropdown for its own branch. For example, under India the next dropdown could be called State, and under Canada it could be called Province. Filters and table columns always use the level name.

**Mandatory levels.** You don't make a cascading property mandatory as a whole. Instead, turn on **Mandatory** for individual levels. Making a level mandatory also makes every level above it mandatory, so if City is mandatory, Country and State are too. A mandatory level only needs a value when the option above it has sub-options. If a member doesn't fill in every mandatory level, Plane doesn't save their selection.

**Contexts.** Each [context](#scope-properties-with-contexts) of a cascading property has its own set of options. The Default context covers every project and work item type, and each extra context you add gets its own options for the projects and types it covers.

**Removing options and levels.** If you remove options that work items already use, Plane asks you to type `Confirm`. It then clears those values from the work items and adds them to each work item's description, so no data is lost. Deleting a level also deletes every level below it and all their options, and the values move into the description the same way. You can't undo either change.

Cascading properties aren't available on draft work items.

## Scope properties with contexts

By default, a property applies everywhere it is attached. **Contexts** let you narrow a property to specific projects and work item types, each with its own configuration, so the same property can behave differently depending on where it is used.

When you first create a property, Plane creates a **default context** covering all projects and all types, so the property is visible everywhere it's attached. You then add more specific contexts as needed.

With contexts you can, for example, make a "Severity" dropdown **mandatory** on the Bug type in one project but **optional** on the same type in another. For any work item, Plane resolves the effective setting from the **most specific matching context**, falling back to the property's own base setting when no context matches.

Manage these from the property's **Manage contexts** option on the **Properties** tab.

![Severity property panel on the Configurations tab with the Default context for all projects and all work item types, and a Web Platform bugs context marked Mandatory for the Bug type in Web Platform with the options Critical, Major and Minor](/images/work-items/workspace-work-item-types/property-contexts-panel.webp#border)

## Edit and delete a property

### Edit a property

> **Role**: Workspace Admin

You can change a property's title, description, icon, mandatory state, active state, and default value at any time.

:::warning Some changes lock once values exist
Once any work item has a value for the property, you **cannot change its property type, its single/multi-select setting, or its type-specific settings** (such as a dropdown's options). Those are only editable while no work item has used the property yet. Attempting to change them afterward is rejected.
:::

Making a property mandatory later is allowed (except for the types that can't be mandatory). Existing work items that are missing the value will need it filled in the next time they are edited.

### Delete a property

> **Role**: Workspace Admin

Deleting a property that already has values gives you a choice:

- **Save values to work item descriptions** (recommended) — each affected work item keeps its value by appending it to the work item's description, with an activity entry recording the change, before the property is removed.
- **Delete the property and all its values** — removes the values along with the definition. This cannot be undone.

The delete dialog shows how many work items, work item types, and projects across the workspace are affected. If you only want to stop using a property temporarily, turn it **inactive** instead of deleting it.

## Import types into a project

> **Role**: Project Admin

Projects don't create their own types — they import what's defined at the workspace level. Imported types are linked to the workspace definition, so updates made by Workspace Admins are reflected automatically.

1. Go to **Project Settings > Work item Types**.
2. Click **Import from workspace**.
3. In the modal, select the types you want to bring into this project from the workspace library.
4. Click **Add**.

![Select work item types from workspace library dialog with Bug and Story checked, and Spike, Task (WEB) and Epic unchecked](/images/work-items/workspace-work-item-types/import-types-dialog.webp#border)

The imported types now appear in the project's type list alongside the default **Task** type. Project members can select them when creating work items.

Only types that have been imported into a project are available when creating or editing work items in that project.

## Use workspace work item types

Once types are available in a project, any project member can use them.

When creating a new work item, select the type from the dropdown at the top-left of the create modal. The modal updates to show the properties associated with that type. Any mandatory properties must be filled before the work item can be created.

When viewing work items, the type is displayed with its icon next to the work item title. Custom properties appear in the properties panel, and changes to property values are tracked in the work item's activity trail.

### Switch a work item's type

1. Open the work item.
2. Hover to the right of the work item ID and click **Switch work item type**. Alternatively, click **Edit** from the work item's three-dot menu.
3. Choose the new type from the dropdown.
4. Click **Update**.

When you change the type, Plane asks **Change work item type?** Click **Change type** to confirm. Custom property values that only exist on the old type are removed from their fields and added to the work item's description as text. You can't undo the change.

You can't change work item types in bulk. Switch each work item's type from the work item itself.

## Disable a workspace work item type

> **Role**: Workspace Admin

You can temporarily prevent new work items from being created with a specific type without affecting existing ones. On the **Work item Types** tab, toggle off the switch next to the type you want to disable.

Existing work items of that type are unaffected — they retain their type and properties. The type simply won't appear as an option when creating new work items.

## Delete a workspace work item type

> **Role**: Workspace Admin

<!-- HOLD: The Map work item type flow is gated on the WORKSPACE_WORK_ITEM_TYPES flag, and its plan mapping lives outside plane-ee. The page keeps its existing Enterprise Grid badge. Needs plan verification. -->

Deleting a type removes it from the workspace library and from every project that imported it. A type can't be deleted while work items in any project still use it. Plane moves those work items to other types first, then deletes the type. Before deleting, consider whether [disabling the type](#disable-a-workspace-work-item-type) is enough. Disabling keeps existing work items on the type and only stops new ones from using it.

1. Go to **Workspace Settings > Work item Types**.
2. Click the **...** menu on the row of the type and select **Delete**. **Delete** is greyed out for the default type.
3. Plane checks what uses the type and shows one of three dialogs.

| What Plane finds                                           | What you see                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nothing uses the type                                      | **Delete this type** with the text "Deletion of types may lead to loss of existing data." Click **Yes, delete it**. If the type is active and isn't the default, the dialog also asks "Do you want to disable the type instead?" and offers **Yes, disable it**. |
| Work items in one or more projects use the type            | **Delete {type name}?** with the text "Work items across your projects use this type. Map them to a different work item type before you can delete it." Click **Map work item type** and continue below.                                                         |
| Other records block the deletion, or the type is protected | **{type name} can't be deleted yet** or **{type name} can't be deleted**. See [If deletion is blocked](#if-deletion-is-blocked).                                                                                                                                 |

Work items include archived work items and work items in [Intake](/intake/overview). If an intake form uses the type, the same **Map work item type** step appears even when no work item does, with the text "Intake forms use this type. Pick a different work item type for them before you can delete it."

<!-- SCREENSHOT NEEDED: The Delete {type name}? alert in Workspace Settings > Work item Types for a type used in several projects, showing the explanation text and the Map work item type button. -->

### Map the work items in each project

The mapping dialog lists every project that needs an answer in a sidebar titled **Map work items in {type name}**. A project appears there if it has work items of the type or an intake form that uses it. Each project has its own destination type, states and property mapping. Next to each project, a check mark means it is fully mapped, a count such as 1/3 means it is partly mapped, and a dash means you haven't started.

Select a project in the sidebar, then work through its pane.

1. Under **Destination work item type**, select a type. The list shows the workspace's active work item types except the type you are deleting and Epic. Types that are turned off in that project don't appear. Nothing else appears until you pick one.
2. Under **State**, map each state the project's work items use (**Current state**) to a state of the destination type (**Destination state**). Every state needs a destination. If the destination type uses a workflow in that project, Plane shows the workflow name and lists any current states that aren't part of it. Those states need a destination state too.
3. Under **Property mapping**, handle each custom property that at least one work item in the project has a value for.
   - In **Destination property**, select a property of the same kind on the destination type, **Add to description**, or **Ignore this property**. **Add to description** writes the values into the work item description as text. **Ignore this property** removes them, and you can't undo that.
   - For a dropdown-style property that you map to a destination property, map each value (**Current values**) to a **Destination values** option, or select **Ignore this value** to drop it.
   - If the destination type has no property of the same kind, Plane says the values are added to the work item description instead.
   - A property you leave unanswered is also written to the description.
4. To keep only the states for that project and move everything else into descriptions, select **Ignore all mapping** in its pane.
5. Repeat for every project in the sidebar, then click **Delete work item type**. The button stays off until every project has a destination type and every state is mapped.

The destination type can be one that isn't in the project yet. Plane then tells you "The destination type isn't in this project yet. It will be added here." and imports it into the project as part of the run. You need permission to import types into every project in the list. Without it, Plane shows "You don't have permission to import the destination type into every project in scope."

<!-- SCREENSHOT NEEDED: The workspace mapping dialog with the project sidebar showing one project fully mapped and one not started, and the first project's pane open with a destination type and mapped states. -->

The dialog can show these notes in a project's pane.

- Drafts of this type are not retyped and lose their work item type.
- If the destination type is restricted to certain audiences, work items may become visible to a different set of people.
- If the destination type has required properties, the moved work items start without values for them.
- Work items that would break their parent or child relationship under the destination type are not retyped. Plane tells you how many.
- Templates, automations, recurring work items and audience restrictions that use the type are deleted with it, in every project, and Plane lists them by name. You can't undo this. Custom properties that belong only to the type are deleted too.
- Intake forms that use the type move to the destination type of their project and keep working.

### What happens next

Plane shows **Moving work items from {type name} to {destination type name}** with a count such as "12 of 40 work items". Keep the dialog open until it finishes. If the run takes longer than expected, Plane shows **Still running**. It continues in the background, so refresh in a moment to see the result.

The type is deleted only after every work item in every project has moved. You then see one of three results.

- **{type name} deleted.** Every work item moved and the type is gone from the library and from every project.
- **Some work items couldn't be moved.** Plane lists the work items that stayed, and the type is not deleted. Work items that already moved stay on their new type. Hover over a work item to see why it wasn't moved. Click **Retry failed items** to try only those again.
- **{type name} wasn't deleted.** No work items moved and the type is unchanged. Click **Try again**.

### If deletion is blocked

- The Epic type can't be deleted. Plane shows **{type name} can't be deleted**. The default type can't be deleted either, which is why **Delete** is greyed out for it.
- If a project has no other work item type to move its work items to, Plane names the project and asks you to create or import one there, then try again.
- If other records still use the type, Plane lists them under **{type name} can't be deleted yet**. Remove them, then try again.
- If someone is already deleting the type, Plane shows "This work item type is being deleted. Wait for that to finish, then try again."
- If work items were added to or removed from the type while you mapped, or a destination type changed, Plane asks you to review the mapping and try again.
- If your workspace doesn't manage work item types at the workspace level, Plane shows "Work item types are not managed at the workspace. Delete this type from project settings." See [Project Work Item Types](/work-items/project-work-item-types#delete-a-work-item-type).

## Hierarchy

Hierarchy lets you define structured parent-child relationships between work item types at the workspace level.

Once configured, it controls which types can be nested under which — ensuring that work is organized consistently across every project in the workspace.

Until you place types on hierarchy levels, any work item can be a sub-work item of any other, regardless of type. Once types sit on levels, Plane enforces the rules you define: an Epic can only contain Stories and Tasks, a Campaign can only contain Deliverables, and so on. Invalid nesting is blocked throughout the product, and the rules stay in force even if your workspace later moves to a plan without hierarchy.

### Why use hierarchy

Hierarchy is useful when your organization has a clear structure for how work breaks down and you want to enforce it consistently. It prevents ad hoc nesting that doesn't match your process, keeps reporting and rollups meaningful, and makes it clear to everyone on the team what "level" of work they're looking at.

### How hierarchy levels work

Hierarchy is organized as numbered levels, where higher numbers represent broader work and lower numbers represent more granular tasks. Each level can contain one or more work item types, and each level defines a parent relationship with the level directly above it and a child relationship with the level directly below it.

Level 0 is the default — types that sit here are leaf-level work items with no children defined in the hierarchy. Types not assigned to any level remain at Level 0.

For example, a product engineering team might define:

| Level | Types       | Role in the hierarchy        |
| ----- | ----------- | ---------------------------- |
| 2     | Epic        | Major feature or deliverable |
| 1     | Story, Bug  | Individual units of work     |
| 0     | Task, Spike | Leaf-level execution items   |

In this setup, an Epic can contain Stories and Bugs, and a Story can contain Tasks and Spikes. But a Task cannot contain an Epic — the hierarchy enforces the defined structure.

### Activate hierarchy

:::warning
Hierarchy cannot be disabled once enabled for a workspace.
:::

> **Role**: Workspace Admin

Hierarchy requires [work item types to be activated](/work-items/workspace-work-item-types#activate-workspace-work-item-types) and defined first.

Once enabled, you'll see all your work item types listed at Level 0 (Default), with a drop zone above for building levels.

### Configure hierarchy levels

1. **Drag and drop** a type from Level 0 up into a new level to create the hierarchy. Each type you drag creates or joins a level.
2. Levels are numbered automatically — higher numbers sit at the top of the hierarchy.
3. Multiple types can sit at the same level. For example, Bug and Customer feedback can both be Level 2 types, meaning both can serve as parents to Level 1 types.
4. Use the **…** menu on a level to set it as default.
5. Click **Save changes** when you're done. Click **Discard** to revert unsaved changes.

<Clip src="/images/work-items/workspace-work-item-types/hierarchy-drag-type.mp4" poster="/images/work-items/workspace-work-item-types/hierarchy-drag-type.poster.webp" alt="Epic is dragged from Level 1 into the drop zone above it, which makes a new Level 2 holding Epic above Bug and Story; Save changes and Discard appear below the levels, and clicking Discard puts Epic back on Level 1" />

The hierarchy builder shows the parent→child flow with arrow connectors between levels, making it easy to visualize the structure.

### What hierarchy enforces

Once hierarchy is enabled and configured, the following rules are enforced across the workspace:

**Work item creation.** When creating a new work item, the type dropdown reflects hierarchy rules.

**Sub-work item creation.** When adding a sub-work item to a parent, only types from the level directly below the parent's level are shown. Disallowed types are automatically hidden from the picker.

**Type changes.** If a work item already has parent or child relationships, changing its type is only allowed if the new type is valid within the existing hierarchy. If the change would create an invalid relationship, it's blocked.

**Data integrity.** Hierarchy prevents invalid parent-child mappings from being created through any surface — the UI, bulk operations, or imports.

### Change hierarchy levels that are already in use

If you move a type to a different level and existing work items have parents that break the new rules, Plane shows **Saving this will break existing links** with the number of parent and sub-work item links affected.

- Click **Go back and fix** to cancel and adjust the levels.
- To go ahead, type `confirm` and click **Save anyway**. Plane removes the parent from each work item that no longer fits, and records the change in each work item's activity. The work items themselves aren't deleted.
