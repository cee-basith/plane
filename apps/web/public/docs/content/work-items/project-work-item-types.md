---
title: Work Item Types
description: Create specialized work item types in Plane with custom properties, icons, and colors for different teams and workflows to streamline project management.
---

# Project Work Item Types <Badge type="info" text="Pro" />

Every work item in Plane has a type. When you enable Work Item Types, Plane creates two types for your project automatically: **Task** (the default) and **Epic**. Work Item Types let you go further by creating named types like Bug, Story, or Feature Request with the exact custom properties each type needs.

A Bug might need Version, Environment, and Steps to reproduce. A Content Request might need Channel, Reviewer, and Go-live date. A Feature Request might need Business value and Customer impact. Once you define a type, those properties appear automatically on every work item of that type.

![Web Platform work items in the List layout grouped by work item type: a collapsed Epic group, an empty Spike group, three Bugs, two Stories and the Tasks, each row with its type icon next to the ID](/images/work-items/project-work-item-types/web-platform-typed-work-items.webp#border)

:::info
On the Enterprise Grid, types are managed at the workspace level rather than at the project level. See [Workspace Work Item Types](/work-items/workspace-work-item-types) for that configuration.
:::

## Create work item types

::: warning
**Work Item Types cannot be disabled once turned on for a project.** The feature itself is irreversible, though individual types can be disabled at any time.
:::

> **Role**: Project Admins

![Work item Types settings with the Work item Types, Properties and Hierarchy tabs, the Add work item type button, and a table of Epic, Task (Default), Spike (Disabled), Story and Bug with their status and property counts](/images/work-items/project-work-item-types/project-work-item-types-list.webp#border)

1. Click the … icon next to your project name on the sidebar and click **Settings**.
2. Select **Work item Types** in the settings panel. If Work Item Types haven't been enabled yet, you'll see the option to turn them on.
3. Click **Enable**. A confirmation prompt reminds you that this cannot be reversed. Confirm to proceed.
4. Two types appear in the list - the default **Task** type and an **Epic** type. You can now create additional types.
5. Click the **Add Work item Type** button to create a new work item type.
6. In the **Create work item type** modal, type name, and description, and choose a background color and an icon to represent the work item type. Click the **Create work item type** button.
7. Switch on the toggle button to allow users to select the work item type when creating work items and sub-work items.

### Examples of work item types

- _IT development teams_  
  `Bug` `Improvement` `Epic` `Story`

- _IT support teams_  
  `Incident` `Change` `Service request` `New feature`

- _Product management_  
  `Product launches` `User research` `Feature development` `Market analysis`

- _Production units (automobile)_  
  `Production planning`, `Material procurement`, `Quality control`, `Inventory management`

- _Design agencies_  
  `Revision requests` `Design drafting` `Client presentation` `Quality assurance`

## Add custom properties

> **Role**: Project Admins

You can add custom properties to all your work item types.

1. Under the work item type, click **Add New Property** to create custom fields.

   ![Create new custom property dialog with the title Customer impact, the description How many customers this affects, Number as the property type, an empty Default value field, the Active checkbox on and Mandatory property off](/images/work-items/project-work-item-types/create-custom-property-dialog.webp#border)

2. Specify values for **Title**, **Description** and **Property type** of the new property.
3. Select the **Mandatory property** checkbox if it's a required field. Select the **Active** checkbox to make the property visible in work items.
4. Click **Create** to add the property to the work item type.

::: warning
Before you delete properties, switch off the **Active** toggle button to avoid data loss.
:::

## Property types

### Text

A freeform text field. When you add a text property, you choose one of three formats:

- **Single line:** A compact input for short values like names, codes, or labels.
- **Paragraph:** A multi-line input for longer freeform content.
- **Read-only:** A fixed text display. You enter the text when setting up the property, and members see it on every work item but cannot edit it. Read-only text properties cannot be marked as mandatory.

### Number

A numeric field that accepts decimal values. You can optionally set a default value that pre-fills when a work item is created.

### Dropdown

A selection field backed by a list of options you define. When setting up the property, add your options under **Add options**. Each option can have a name and an icon.

Choose **Single select** to let members pick one option at a time, or **Multi select** to allow multiple selections.

### Boolean

A true/false toggle. The default state is false. Because it already represents a complete two-state answer, boolean properties cannot be marked as mandatory.

### Date

A date picker field. You choose a display format for dates across this property:

- `Jan 15, 2025`
- `15/01/2025`
- `01/15/2025`
- `2025/01/15`

The format you pick applies consistently to all work items using this property.

### Rich text <Badge type="tip" text="Business" />

A full document editor field. Unlike a plain text property, rich text supports formatting: headings, lists, code blocks, inline code, bold, italic, and embedded images. Each work item stores its own content for the field, and that content is versioned and searchable.

### Member picker

A people-selection field that lists all members of the project. Choose **Single select** to allow one member, or **Multi select** to allow several.

Members selected through a member picker property are automatically added as subscribers to that work item, so they receive notifications for updates, comments, and status changes.

### Release picker <Badge type="tip" text="Business" />

A field for linking a work item to one or more [releases](https://docs.plane.so/releases) in the project. Supports multi-select.

### URL

A field for a single URL. Members enter a link to an external resource, like a design file, a document, or a ticket in another tool, and it renders as a clickable link on the work item.

### Cascading property <Badge type="warning" text="Enterprise Grid" />

A cascading property is a set of linked dropdowns, where each choice narrows the options in the next one. For example, a Location property could have Country, State, and City levels. Once a member picks a country, the State dropdown only shows states in that country.

To create one, choose **Cascading** as the property type.

**Levels.** A cascading property has between two and four levels, such as Country, State, and City. When you create the property, name each level. Plane starts with two levels named Level 1 and Level 2. Click **Add level** to add more. Level names can be up to 100 characters. Later, use **Manage levels** to rename levels, add levels at the bottom, or delete them. You can't reorder levels.

**Options.** After you create the property, Plane opens **Add cascading options**. Add the options for the first level, then add options under each one for the next level. Each option belongs to one option on the level above it, and two options under the same parent can't have the same name. Click **Skip** to add options later with **Manage options**.

**Sub-level labels.** An option can rename the next dropdown for its own branch. For example, under India the next dropdown could be called State, and under Canada it could be called Province. Filters and table columns always use the level name.

**Mandatory levels.** You don't make a cascading property mandatory as a whole. Instead, turn on **Mandatory** for individual levels. Making a level mandatory also makes every level above it mandatory, so if City is mandatory, Country and State are too. A mandatory level only needs a value when the option above it has sub-options. If a member doesn't fill in every mandatory level, Plane doesn't save their selection.

**Removing options and levels.** If you remove options that work items already use, Plane asks you to type `Confirm`. It then clears those values from the work items and adds them to each work item's description, so no data is lost. Deleting a level also deletes every level below it and all their options, and the values move into the description the same way. You can't undo either change.

Cascading properties aren't available on draft work items.

## Use work item types

Once the project Admin sets up the work item types any project member can use them when creating work items or sub-work items.

- In the **Create new work item** modal, the user can choose the desired work item type from the list at the top left corner. By default, the work item type `Task` is selected displaying both system-defined and custom properties.
- Changing the work item type will update the modal to display the relevant properties for that type.
- When a member picker property is filled in, the selected members are automatically subscribed to the work item. This means reviewers, stakeholders, or anyone added through a member picker stay informed without needing to be manually subscribed.
- The system ensures that all properties marked as mandatory are filled before creating the work item.

  ![Create new work item dialog in Web Platform with the Bug type picked, the title Pasted screenshots fail to upload in comments, a short description, and the Bug properties filled in: Severity Major, Environment Production, Browser Chrome, three steps to reproduce and Found in release Acme 4.1, with state Todo, priority High and the Bug label](/images/work-items/project-work-item-types/create-bug-work-item-dialog.webp#border)

When viewing work items, the work item type is displayed with an icon near the title for easy identification. Any custom properties added will also appear in the list of properties, and changes to these values are tracked in the work item's activity trail.

### Switch work item types

You can easily switch the work item's type at any time. Just follow these steps:

1. Open the work item you’d like to update.
2. Hover over to the right of the work item ID and click **Switch work item type**. Alternatively, you can click **Edit** from the work item's ellipsis (•••) menu to open the **Update work item** modal directly.

3. Choose the new work item type from the dropdown next to your project name.

4. Click **Update** to save your changes.

5. Plane asks **Change work item type?** Click **Change type** to confirm.

When you change the type, custom property values that only exist on the old type are removed from their fields and added to the work item's description as text, so the data isn't lost. You can't undo the change.

If your workspace has [hierarchy](/work-items/workspace-work-item-types#hierarchy) levels, you can only switch to a type that fits the work item's current parent and sub-work items.

::: info
You can't change work item types in bulk. Switch each work item's type from the work item itself.
:::

## Set the default work item type

The default work item type is pre-selected whenever someone creates a new work item. Initially this is set to the built-in `Task` type, but you can change it to any active work item type.

1. Navigate to **Project Settings → Work item Types**.
2. Click the **…** menu next to the work item type you want to make the default.
3. Select **Set as default**.

![Options menu of the Story work item type with Set as default, Edit, Disable and Delete](/images/work-items/project-work-item-types/work-item-type-row-menu.webp#border)

The selected type now shows a **Default** badge and is automatically pre-selected in the Create new work item modal. You can change the default at any time by repeating these steps for a different type.

## Edit work item types

To modify an existing work item type, click the **…** menu next to it and select **Edit**. You can update the name, description, icon, and background color.

## Delete a work item type

> **Role**: Project Admins

<!-- HOLD: The Map work item type flow is gated on the ISSUE_TYPES flag, and its plan mapping lives outside plane-ee. The page keeps its existing Pro badge. Needs plan verification. -->

A work item type can't be deleted while work items still use it. Plane moves those work items to another type first, then deletes the type. You decide where each work item goes and what happens to its state and custom property values.

1. Go to **Project Settings → Work item Types**.
2. Click the **…** menu next to the type and select **Delete**. **Delete** is greyed out for the default type. Set a different [default type](#set-the-default-work-item-type) first.
3. Plane checks what uses the type and shows one of three dialogs.

| What Plane finds                                           | What you see                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nothing uses the type                                      | **Delete this type** with the text "Deletion of types may lead to loss of existing data." Click **Yes, delete it**. If the type is active and isn't the default, the dialog also asks "Do you want to disable the type instead?" and offers **Yes, disable it**. |
| Work items in the project use the type                     | **Delete {type name}?** with the text "Work items in this project use this type. Map them to a different work item type before you can delete it." Click **Map work item type** and continue below.                                                              |
| Other records block the deletion, or the type is protected | **{type name} can't be deleted yet** or **{type name} can't be deleted**. See [If deletion is blocked](#if-deletion-is-blocked).                                                                                                                                 |

Work items include archived work items and work items in [Intake](/intake/overview), not only the ones you see in your layouts. If an intake form uses the type, the same **Map work item type** step appears even when no work item does, with the text "Intake forms use this type. Pick a different work item type for them before you can delete it."

<!-- SCREENSHOT NEEDED: The Delete {type name}? alert in Project Settings → Work item Types for a type with work items, showing the explanation text and the Map work item type button. -->

### Map the work items

The **Map work items in {type name} from {project name}** dialog opens. It states how many work items the choices apply to.

1. Under **Destination work item type**, select a type. The list shows the project's active work item types except the type you are deleting and Epic. Nothing else appears until you pick one.
2. Under **State**, map each state the work items use (**Current state**) to a state of the destination type (**Destination state**). Every state needs a destination, because a work item can't be left without a state.
3. Under **Property mapping**, handle each custom property that at least one of these work items has a value for. Plane shows how many work items carry a value.
   - In **Destination property**, select a property of the same kind on the destination type, **Add to description**, or **Ignore this property**. **Add to description** writes the values into the work item description as text. **Ignore this property** removes them, and you can't undo that.
   - For a dropdown-style property that you map to a destination property, map each value (**Current values**) to a **Destination values** option, or select **Ignore this value** to drop it.
   - If the destination type has no property of the same kind, Plane says the values are added to the work item description instead.
   - A property you leave unanswered is also written to the description.
4. To keep only the states and move everything else into descriptions, select **Ignore all mapping**. Every other value on the work items is added to the work item description instead.
5. Read the notes at the top of the dialog, then click **Delete work item type**. The button stays off until you pick a destination type and map every state.

<!-- SCREENSHOT NEEDED: The mapping dialog with a destination type selected, showing the State section with two mapped states and the Property mapping section with one property mapped. -->

The dialog can show these notes before you submit.

- Drafts of this type are not retyped and lose their work item type.
- If the destination type is restricted to certain audiences, work items may become visible to a different set of people.
- If the destination type has required properties, the moved work items start without values for them.
- Work items that would break their parent or child relationship under the destination type are not retyped. Plane tells you how many.
- Templates, automations, recurring work items and audience restrictions that use the type are deleted with it, and Plane lists them by name. You can't undo this. Custom properties that belong only to the type are deleted too.
- Intake forms that use the type move to the destination type and keep working.

### What happens next

Plane shows **Moving work items from {type name} to {destination type name}** with a count such as "12 of 40 work items". Keep the dialog open until it finishes. If the run takes longer than expected, Plane shows **Still running**. It continues in the background, so refresh in a moment to see the result.

The type is deleted only after every work item has moved. You then see one of three results.

- **{type name} deleted.** Every work item moved and the type is gone.
- **Some work items couldn't be moved.** Plane lists the work items that stayed, and the type is not deleted. Work items that already moved stay on their new type. Hover over a work item to see why it wasn't moved. Click **Retry failed items** to try only those again.
- **{type name} wasn't deleted.** No work items moved and the type is unchanged. Click **Try again**.

### If deletion is blocked

- The Epic type can't be deleted. Plane shows **{type name} can't be deleted**. The default type can't be deleted either, which is why **Delete** is greyed out for it.
- If the project has no other work item type to move the work items to, Plane says so. Create another type, then try again.
- If other records still use the type, Plane lists them under **{type name} can't be deleted yet**. Remove them, then try again.
- If someone is already deleting the type, Plane shows "This work item type is being deleted. Wait for that to finish, then try again."
- If work items were added to or removed from the type while you mapped, or the destination type changed, Plane asks you to review the mapping and try again.
- If your workspace manages work item types at the workspace level, project settings can't delete them. Plane shows "Work item types are managed at the workspace. Delete this type from workspace settings." See [Workspace Work Item Types](/work-items/workspace-work-item-types#delete-a-workspace-work-item-type).

## Disable work item types

Disabling a type hides it from the type selector when creating new work items. Existing work items of that type are not affected.

1. Go to **Project Settings → Work item Types**.
2. Find the type you want to pause.
3. Toggle off the **Active** switch next to it.

To re-enable, toggle it back on.

:::info
The default type cannot be disabled.
:::
