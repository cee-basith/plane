---
title: Import data from Asana
description: Migrate your Asana data to Plane.
---

# Asana importer

With the Asana importer, you can easily import issues, states, labels, priorities and user data from Asana to Plane and continue managing your existing projects.

::: info
The Asana importer is available on Plane Cloud and on all plans of the Commercial Edition for self-hosted instances.
:::

## Import from Asana

> **Role**: Workspace admins

To import Asana issues to a Plane project, follow these steps:

1. Click the **∨** icon next to your workspace name on the sidebar and select **Workspace settings**.

2. Select **Imports** in the settings sidebar and click the **Import** button in the Asana section.

3. In the **Asana to Plane Migration Assistant** screen, enter your **Personal Access Token** to allow Plane access to your Asana account.

4. Click the **Connect Asana** button to link the accounts.

5. Click the **Import** button under the **Imports** section.

6. **Configure Plane**  
   Select the Plane project where you want to import your Asana data and and click **Next**.

7. **Configure Asana**  
   Choose the workspace and project in Asana from where you want to import data.

8. **Map states**  
   Map **Asana sections** to their equivalent **Plane states**.

   ![Map States step of the Asana importer, with the Asana sections Ideas, Up next, Running, Analyzing, Shipped and Parked mapped to the Plane states Backlog, Todo, In Progress, In Review, Done and Cancelled](/images/importers/asana/asana-map-states.webp#border)

9. **Map priorities**  
   Asana stores priority in a custom field. Choose that field in the **Select Priority** dropdown, then map each of its options to a Plane priority. If there's no match, select **None** in the **Plane priorities** list. If you don't choose a field, work items are imported without a priority, and you can click **Next** without mapping anything. Once you choose a field, every option must be mapped before you can continue.

10. **Summary**  
    Review the mappings and make any changes if needed. If importing users would add more people than your plan has free seats, an alert appears and **Confirm** is disabled. See [Seats and user import](/importers/overview#seats-and-user-import). Click **Back** to adjust, or click **Confirm** to start the migration.

11. The data migration begins and takes a few minutes to complete depending on the number of issues in your Asana workspace.

12. Once it's done, go to **Work items** in your Plane project to confirm that the data import is successful.

## Imported entities

Here’s a quick look at what gets imported during the migration from Asana to Plane:

| Asana                           | Plane                               | Notes                                                                                                                                                                      |
| ------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tags                            | Labels                              | Every imported work item also gets an `Asana Imported` label.                                                                                                              |
| Status                          | States                              |                                                                                                                                                                            |
| Issue priorities                | Priorities                          |                                                                                                                                                                            |
| Users                           | Users                               |                                                                                                                                                                            |
| Issues                          | Work items                          |                                                                                                                                                                            |
| Relations                       | Parent                              | Includes only parent-child relationships                                                                                                                                   |
| Issue&nbsp;comments             | Work item&nbsp;comments             | Includes username and timestamp. If you skip user import during migration, comments will show the name of the user who performed the migration.                            |
| Issue attachments               | Work item attachments               |                                                                                                                                                                            |
| Reporter                        | Created by                          |                                                                                                                                                                            |
| Created                         | Created at                          |                                                                                                                                                                            |
| Assignee                        | Assignees                           | If you skip user import during migration, this will be blank.                                                                                                              |
| Custom fields                   | Custom properties                   | Text, number, dropdown, multi-select dropdown, date and people fields. Formula and read-only fields, and the field you chose for priority, are not imported as properties. |
| Images in the Issue description | Images in the Work item description |                                                                                                                                                                            |
| Summary                         | Work item title                     |                                                                                                                                                                            |
| Start date                      | Start date                          |                                                                                                                                                                            |
| Due date                        | Due date                            |                                                                                                                                                                            |
| Asana task link                 | Links                               | Every work item gets a `Linked Asana Task` link to the original task.                                                                                                      |

## Sync Asana to Plane

After the import, if there are any new or updated issues in Asana, you can easily sync these changes to Plane:

1. Go to **Workspace settings**.
2. Select **Imports** in the settings sidebar.
3. Click the **Re run** button next to the project you want to sync.

   ![Asana importer page with Deactivate and Import buttons above a Migrations table of two finished imports, Growth experiments Q4 into Growth Experiments and Mobile launch checklist into Mobile App, each with a Re Run button](/images/importers/asana/asana-migrations.webp#border)
