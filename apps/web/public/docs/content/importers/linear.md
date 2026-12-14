---
title: Import data from Linear
description: Migrate your Linear data to Plane.
---

# Linear Importer

With the Linear importer, you can easily import issues, states, labels, priorities and user data from Linear to Plane and continue managing your existing projects.

::: info
The Linear importer is available on Plane Cloud and on all plans of the Commercial Edition for self-hosted instances.
:::

## Import from Linear

> **Role**: Workspace admins

::: tip
To import issue types from Linear, make sure the [Work item types](/work-items/project-work-item-types) feature is enabled in your Plane project.
:::

To import Linear issues to a Plane project, follow these steps:

1. Click the **∨** icon next to your workspace name on the sidebar and select **Workspace settings**.

2. Select **Imports** in the settings sidebar and click the **Import** button in the Linear section.

3. In the **Linear to Plane Migration Assistant** screen, enter your **Personal Access Token** to allow Plane access to your Linear account, then click the **Connect Linear** button to link the accounts.

   If OAuth is set up for your Plane instance, the screen shows only a **Connect Linear** button instead. Click it and approve access in Linear.

4. Wait for the connection to complete.

5. Click the **Import** button in the **Imports** section.

6. **Configure Plane**  
   Select the Plane project where you want to import your Linear data and and click **Next**.

7. **Configure Linear**  
   Choose the Linear team from where you want to import data.

8. **Map states**  
   Map **Linear states** to their equivalent **Plane states**.

   ![Map States step of the Linear importer, with the Linear states Backlog, Todo, In Progress, In Review, Done, Canceled and Duplicate mapped to the Plane states Backlog, Todo, In Progress, In Review, Done, Cancelled and Cancelled](/images/importers/linear/linear-map-states.webp#border)

9. **Summary**  
   Review the mappings and make any changes if needed. Select **Skip importing User data** to leave users out. If importing users would add more people than your plan has free seats, an alert appears and **Confirm** is disabled until you add seats or skip user import. See [Seats and user import](/importers/overview#seats-and-user-import). Click **Back** to adjust, or click **Confirm** to start the migration.

10. The data migration begins and takes a few minutes to complete depending on the number of issues in your Linear workspace.

11. When the issues finish, the importer also imports the Linear documents attached to the team's projects, as pages in the Plane project you chose.

12. Once it's done, go to **Work items** in your Plane project to confirm that the data import is successful.

### Imported entities

Here’s a quick look at what gets imported during the migration from Linear to Plane:

| Linear                          | Plane                               | Notes                                                                                                                                                                                               |
| ------------------------------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Labels                          | Labels                              |                                                                                                                                                                                                     |
| Status                          | States                              |                                                                                                                                                                                                     |
| Issue priorities                | Priorities                          |                                                                                                                                                                                                     |
| Users                           | Users                               |                                                                                                                                                                                                     |
| Issues                          | Work items                          |                                                                                                                                                                                                     |
| Relations                       | Parent                              | Includes only parent-child relationships                                                                                                                                                            |
| Issue&nbsp;comments             | Work item&nbsp;comments             | Includes username and timestamp. If you skip user import during migration, comments will show the name of the user who performed the migration.                                                     |
| Issue attachments               | Work item attachments               |                                                                                                                                                                                                     |
| Reporter                        | Created by                          |                                                                                                                                                                                                     |
| Created                         | Created at                          |                                                                                                                                                                                                     |
| Assignee                        | Assignees                           | If you skip user import during migration, this will be blank.                                                                                                                                       |
| Issue types                     | Labels \| Prefix in Issue title     |                                                                                                                                                                                                     |
| Images in the Issue description | Images in the Work item description |                                                                                                                                                                                                     |
| Summary                         | Work item title                     |                                                                                                                                                                                                     |
| Start date                      | Start date                          |                                                                                                                                                                                                     |
| Due date                        | Due date                            |                                                                                                                                                                                                     |
| Linked Issues                   | Links                               | Includes backlinks to the original Linear issue.                                                                                                                                                    |
| Cycles                          | Cycles                              | Includes the work items, start and end date.                                                                                                                                                        |
| Projects                        | Modules                             | Includes the work items.                                                                                                                                                                            |
| Project documents               | Pages                               | Documents attached to the team's Linear projects become pages in the Plane project. Title and content are kept. The person who ran the import owns them. Re running updates pages already imported. |

## Sync Linear to Plane

After the import, if there are any new or updated issues in Linear, you can easily sync these changes to Plane:

1. Go to **Workspace settings**.
2. Select **Imports** in the settings sidebar.
3. Click the **Re run** button next to the project you want to sync.

   ![Linear importer page with Deactivate and Import buttons above a Migrations table of two finished imports, the Growth team into Growth Experiments and the Platform team into Web Platform, each with a Re Run button](/images/importers/linear/linear-migrations.webp#border)
