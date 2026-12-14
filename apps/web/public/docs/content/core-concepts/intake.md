---
title: Intake to collect and triage external work requests
description: Use Intake feature to collect, triage, and manage external work item submissions from stakeholders, clients, and guests before adding them to your workflow.
---

# Intake In-app

Intake lets people in a project, including `Guests`, submit work items, and project `Admins` then decide what happens to them. Intake can take bug reports, feature or service requests, or raise a ticket by stakeholders, customers, or clients. Work items created in Intake can then be accepted to move them to the Project’s workflow.

![Web Platform Intake on the Open tab with six pending requests from Mail, Forms and In-app, and Export to CSV drops custom property columns open beside them with Accept and Decline, its description, and properties: state Triage, assignee Priya Shah, priority High and label Bug](/images/core-concepts/intake/intake-hero.webp#border)

## Turn on Intake

Intake functions at the project level and is toggled off by default. Project `Admins` can turn on the Intake feature for the project.

1. Click the three-dots icon next to your project name on the left pane and click **Settings**.
2. Select **Features** on the right pane.
3. Switch on the toggle button for the **Intake** feature to turn it on for the project.

![Intake settings with Enable intake on, Intake responsibility set to Priya Shah, and the In-app, Email and Forms sources on, with the project's @plane.email address and default form URL](/images/core-concepts/intake/intake-feature-settings.webp#border)

## Create Work item in Intake

Project `Admins`, `Contributors`, `Commenters` and `Guests` can create work items in Intake. The **In-app** source must be on for the project, or you can't add work items from inside Plane. To create a work item:

1. Click on **Intake** under the project on the sidebar.
2. Click the **Add Work item** button at the top right corner.
3. Enter the required details and click the **Create Work item** button.

   ![Create intake work item dialog with the title Let guests attach files to their requests, a description, state Triage, priority Medium, assignee Priya Shah, label Feature and a due date, and Discard and Create work item buttons](/images/core-concepts/intake/create-intake-work-item-dialog.webp#border)

### Properties

You can assign properties when creating an Intake work item. A project `Admin` can change them later.

For a work item in the Intake, you can choose to assign the following properties:

| Property  | Description                                                                                                    |
| --------- | -------------------------------------------------------------------------------------------------------------- |
| Priority  | Set the priority of the work item to align the expectations on how quickly the work item should be acted upon. |
| Assignees | Assign the team member who should triage or prioritize the work item.                                          |
| Labels    | Categorize work items using the labels available in the project.                                               |
| Due date  | Set when the work item needs to be prioritized or triaged by adding a due date.                                |

All intake work items use the Triage state, which is specific to Intake and separate from your project's state groups. When you accept a work item into your project, you'll choose which project state it should move to.

## Intake work item actions

When someone creates a work item in Intake, it is added to the `Pending` state. Only project `Admins` can accept, decline, snooze or mark the work item as a duplicate. Contributors, Commenters and Guests can't.

### Accept work item

1. Open a pending work item in Intake.
2. Click the **Accept** button on the top right. This will open a modal where you can change the work item details before moving it to your project.
3. Click the **Add to project** button to move the work item from **Intake** to **Work items** under the project. The work item will be visible under the **State** selected when accepting the Intake work item.

![Move WEB-51 to project work items dialog for Let admins set a default dashboard for new members, with its title, description, state Todo, priority Medium, assignee Priya Shah, label Feature and a due date, and Discard and Add to project buttons](/images/core-concepts/intake/accept-intake-dialog.webp#border)

### Decline work item

If the work item is not relevant to your project, you can choose to decline it. Click the **Decline** button present on any pending work item to decline it. Once the work item is declined, it ends up in the `Cancelled` state under your project.

### Snooze work item

A work item can be snoozed to review it at a later time.

1. Open a pending work item in Intake.
2. Click on the three dots icon in the top right corner.
3. Select the **Snooze** option in the menu.

   ![Options menu of a pending Intake request with Snooze, Mark as duplicate, Copy work item link and Delete](/images/core-concepts/intake/intake-actions-menu.webp#border)

4. Select a date to review it later.

The work item is moved out of pending Intake work items and can be accessed in the **Filters** drop-down under `Open` work items. You can also un-snooze the work item from the three dots menu.

### Mark work item as duplicate

In cases where a similar work item exists in your project, an Intake work item can be marked as duplicate.

1. Open a pending work item in Intake.
2. Click on the three dots icon in the top right corner.
3. Select the **Mark as duplicate** option in the menu.
4. Select a work item in the project that is a duplicate of the Intake work item.

![Mark as duplicate search with dark typed, listing the work items Dark mode for dashboard charts, Dark theme tokens for web components and Dark theme for the web app](/images/core-concepts/intake/select-duplicate-dialog.webp#border)

The work item is now declined with a ‘Duplicate’ label on it. It will also appear in the `Cancelled` state under your project.

### Delete Intake work item

Project `Admins` can delete Intake work items before they go through the workflow. Contributors, Commenters and Guests can delete only the Intake work items they created. Deleted work items will not appear under any label in the `Closed` work items of Intake.

## View Intake work items

You can view **Open** and **Closed** work items in Intake by clicking on the appropriate tabs. The description editor also shows the last edited timestamp and the person who made the edit. Guests see only the work items they submitted.

![Web Platform Intake on the Closed tab with Accepted, Duplicate and Declined requests, and the accepted Show seat usage on the billing page open beside them in state Todo, with Copy work item link and Open work item](/images/core-concepts/intake/intake-closed-tab.webp#border)

`Pending` or `Snoozed` work items are considered open work items. Further action can take place on such work items. Whereas, `Accepted`, `Declined`, and `Duplicate` appear under closed work items. No further action is required on closed work items.

### Sort and filter

Like work items in the project, sorting and filtering can create a focused view of work items in Intake. Filters and sorting can be applied to a list of work items simultaneously.

Filters can be assigned from the **Filters** dropdown available on the left-hand side of the Intake page. Work items can be filtered by _Work item status_, _State_, _Priority_, _Assignee_, _Created by_, _Labels_, _Created date_, and _Last updated date_.

Next to the Filters dropdown, you can use the sort drop-down to arrange Intake work items sequentially. Work items can be sorted by _Created at_, _Updated at_, and _ID_ in ascending or descending order.

## Additional features

- Intake work item description has a rich text editor that allows you to format text, attach pictures, links and files, or add tables and dividers.
- Intake has an activity and comments section to know the status and see feedback from users and customers. All the changes made to the work item can be tracked in real-time under the **Activity** section.

  ![Activity and comments on an Intake request, newest first: the Add comment box, Daniel Kim's reply confirming the bug, Priya Shah's comment mentioning @Daniel Kim with a thumbs-up reaction, and Acme Support creating the work item via Forms](/images/core-concepts/intake/intake-activity-comments.webp#border)

- The **Add Comment** box has a rich text editor where you can react with emojis and mention your teammates to communicate.

- You can review pending requests in Intake sequentially using 🔼 or 🔽 button.
