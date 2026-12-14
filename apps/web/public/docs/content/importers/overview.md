---
title: Importers overview
description: Importers to migrate your project data to Plane
---

# Import data

Switching to Plane? No need to start from scratch. Our importers make it simple to move your project data from other tools, saving you time and effort. Instead of manually setting up your structure and history, you can directly transfer your existing issues into Plane, keeping your team's progress intact for a smooth transition.

::: info
Importers are available on Plane Cloud and the Commercial Edition for self-hosted instances.
:::

<CardGroup cols="2">
  <Card title="Jira" icon="jira" href="/importers/jira">
    Import boards from Jira into Plane, streamlining your project setup.
  </Card>
  <Card title="Linear" icon="linear" href="/importers/linear">
    Bring Linear tasks into Plane, ensuring smooth transitions and continued progress.
  </Card>
  <Card title="Asana" icon="asana" href="/importers/asana">
    Migrate tasks from Asana to Plane, keeping your workflow intact and organized.
  </Card>
   <Card title="ClickUp" icon="clickup" href="/importers/clickup">
    Transfer tasks from ClickUp to Plane, maintaining your project structure.
  </Card>
  <Card title="Notion" icon="notion" href="/importers/notion">
    Migrate pages from Notion to Plane, keeping your knowledge base organized.
  </Card>
  <Card title="Confluence" icon="confluence" href="/importers/confluence">
    Import pages from Confluence to Plane, preserving your documentation.
  </Card>
   <Card title="Flatfile" icon="flatfile" href="/importers/flatfile">
    Import CSV data with interactive field mapping.
  </Card>
  <Card title="CSV" icon="csv" href="/importers/csv">
    Import work items from a CSV file with a simple two-step upload.
  </Card>
  
</CardGroup>

## Manage your imports

Open an importer from **Workspace settings → Imports** to see its **Migrations** table. Most importers show these controls:

- **Refresh** reloads the table. The table also refreshes on its own.
- **Re Run** restarts an import. After you confirm **Re-run import job**, Plane starts the import over for that project. It is available once an import has finished, failed, been cancelled or timed out, and for imports that haven't started.
- **Cancel** stops an import in progress. Plane asks you to confirm **Cancel import job** first. It is disabled once an import has finished, failed, timed out or been cancelled.
- **Resume** continues an import that timed out. It appears for [Jira Server / Data Center](/importers/jira#re-run-and-resume-an-import) only.
- **Deactivate** disconnects the account. You'll need to connect again to run another import.

Only workspace admins can run imports. Other members see an "Access restricted" message.

If the token you connected with expires, the **Import** button is replaced by **Token Expired**. Deactivate the connection and connect again with new credentials.

Jira Cloud, Linear and Asana connect with a personal access token by default. If OAuth is set up for your Plane instance, they show a **Connect** button instead and you approve access in the source tool.

## Seats and user import

The Asana, ClickUp and Linear importers add the people they find in the source tool to your workspace. On the **Summary** step:

- **Skip importing User data** leaves users out. Work items, comments and other data are then created by the person running the import, and Assignees stay empty.
- If the people to add exceed the free seats on your plan, an alert appears with the number of seats you need. **Confirm** is disabled until you add seats or turn on **Skip importing User data**. On the Free plan the alert offers **Upgrade**. On a paid plan it offers **Add Seats** to people who can change seats.

Only people whose email isn't already an Admin or Member of your workspace count toward the alert.
