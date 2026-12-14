---
title: Integrate Bitbucket to sync repositories with projects
description: Integrate Plane with Bitbucket Cloud and Bitbucket Data Center to automate pull request tracking and work item state mapping. Connect repositories to projects for seamless development workflows.
---

# Bitbucket Integration <Badge type="info" text="Pro" />

Integrating Bitbucket with Plane allows you to sync your development workflow by linking Bitbucket pull requests with Plane work items. This connection enables automated state updates and keeps your development activity visible alongside project planning.

Plane supports integration with:

- **Bitbucket Cloud**  
  The standard cloud-hosted Bitbucket service at bitbucket.org

- **Bitbucket Data Center**  
  Self-hosted Bitbucket instances for organizations with specific compliance or security requirements

::: info
Bitbucket integration supports **pull request automation only**. Issue sync between Bitbucket and Plane is not available.
:::

This guide walks you through connecting your Bitbucket account, linking repositories to Plane, and configuring pull request automation.

![Bitbucket Cloud integration settings in Acme workspace settings, with the Acme Bitbucket workspace connected, your personal Bitbucket account connected, acme/mobile-app and acme/web-platform under Repository Connections, and Web Platform under PR State Mapping](/images/integrations/bitbucket/bitbucket-connection-settings.webp#border)

## Set up Bitbucket integration

To get started, you'll need to connect your Bitbucket account, link repositories, and configure Plane projects for PR automation. Follow the steps below:

1. [Connect your Bitbucket account](/integrations/bitbucket#connect-bitbucket-account)
2. [Connect a Bitbucket repository](/integrations/bitbucket#connect-bitbucket-repository)
3. [Connect Plane project](/integrations/bitbucket#connect-plane-project)

### Connect Bitbucket account

Link your Bitbucket account to your Plane workspace to start syncing pull requests.

:::tabs key:bitbucket-edition

== Bitbucket Cloud {#bitbucket-cloud}

> [!CAUTION] Self-hosted Plane instance (Commercial Edition)
> If you're running a self-hosted instance of Plane, you'll need to configure Bitbucket OAuth app credentials before proceeding. Check out the [setup guide](https://developers.plane.so/self-hosting/govern/integrations/bitbucket?edition=bitbucket-cloud) first before diving into the steps on this page.

1. Navigate to [Workspace settings](/core-concepts/workspaces/overview#access-workspace-settings) in Plane.
2. In the left sidebar, select **Integrations**.
3. Find **Bitbucket Cloud** and click **Configure**.
4. Click **Connect organization** to authenticate your Bitbucket account and initiate the connection.

   ![Bitbucket Cloud integration page with no workspace connected, showing Connect your first Bitbucket Cloud workspace and the Connect organization button](/images/integrations/bitbucket/bitbucket-connect-workspace.webp#border)

5. Review the requested permissions and click **Grant access** to authorize Plane.
6. Once authenticated, your Bitbucket workspace appears under **Connected workspaces**.

== Bitbucket Data Center {#bitbucket-dc}

> [!CAUTION] Plane Cloud and self-hosted instances
> Before integrating with Bitbucket Data Center, you must first create a Application Link in your Bitbucket DC admin panel. This is required for both Plane Cloud and self-hosted users.
>
> Follow this [setup guide](https://developers.plane.so/self-hosting/govern/integrations/bitbucket?edition=bitbucket-datacenter) first before diving into the steps on this section.

1. Navigate to [Workspace settings](/core-concepts/workspaces/overview#access-workspace-settings) in Plane.
2. In the left sidebar, select **Integrations**.
3. Find the **Bitbucket Data Center** integration and click **Configure**.
4. Click **Connect organization**.
5. In the **Connect Bitbucket Data Center** dialog, fill in your Bitbucket Data Center instance details:
   - **Bitbucket Base URL**: The URL of your Bitbucket DC instance (e.g. `https://bitbucket.yourcompany.com`)
   - **Client ID** — From the OAuth consumer you created in Bitbucket DC
   - **Client Secret** — From the OAuth consumer you created in Bitbucket DC
   - **Webhook Secret (optional)**: Optional but recommended for webhook signature verification

   ![Connect Bitbucket Data Center dialog with Bitbucket Base URL set to https://bitbucket.acme.test, a Client ID, a masked Client Secret and Webhook Secret (optional), and the Connect with OAuth button](/images/integrations/bitbucket/bitbucket-data-center-connect-dialog.webp#border)

6. Click **Connect with OAuth** to start the OAuth flow.
7. Authorize the Plane app on your Bitbucket DC instance.
8. After authorization, you'll be redirected back to Plane with your organization shown under **Connected organizations**.

:::

Each connection has its own page. Click the arrow at the end of its row to open it. Repository connections, PR state mappings, and your personal account connection are set on that page, so each Bitbucket workspace or organization keeps its own.

At this stage, your Bitbucket account is linked to Plane, but you still need to connect specific repositories.

### Connect Bitbucket repository

Connecting a Bitbucket repository allows Plane to receive pull request events from that repository via webhooks. Plane automatically creates the required webhook on the repository when you connect it.

To connect a repository:

1. Open the connection's page, then in the **Repository Connections** section, click the (+) button.
2. In the **Add Repository** dialog, search for and select the **Bitbucket Repository** you want to link.
3. Click **Add** to confirm the selection.

Once connected, the repository will appear in the list and Plane will begin listening for pull request events from it.

### Connect Plane project

After linking a Bitbucket repository, associate it with a Plane project to enable PR state automation. This connection determines which Plane project's work items are updated when pull requests change state.

1. In the **PR State Mapping** section of the connection's page, click the (+) button.
2. In the **Add PR State Mapping** dialog, select the **Plane Project** you want to connect.
3. In the **Pull Request Automation** section, map **Draft**, **Open**, **Merged**, and **Declined** to the Plane states you want work items to move to.

   ![Add PR State Mapping dialog with Plane Project set to Mobile App and Pull Request Automation mapping Draft to In Progress, Open to In Review, Merged to Done and Declined to Cancelled](/images/integrations/bitbucket/add-pr-state-mapping-dialog.webp#border)

4. Click **Save**. The mapping appears in the **PR State Mapping** list.

### Connect personal Bitbucket account

This step allows comments made in Plane to appear in Bitbucket under your personal Bitbucket user account, rather than the Plane integration bot.

Workspace admins and members can connect their personal Bitbucket account from the connection's page. Personal accounts are connected per Bitbucket workspace or organization.

1. Open the connection's page.
2. In the **Connect Your Bitbucket Account** row at the top, click **Connect**.
3. Review the required permissions and authorize Plane to access your Bitbucket account.
4. After granting permissions, the row changes to **Your Bitbucket Account Connected**.

To disconnect your personal account, click **Disconnect** in the same row.

## Configure PR state automation

Pull requests in connected Bitbucket repositories are synchronized with Plane work items to keep your project tracking accurate throughout the development lifecycle.

To automate pull request state changes with Plane work items:

1. Reference Plane work items in your Bitbucket PR title or description using the appropriate format. See [Reference formats](#reference-formats) below.
2. Plane automatically updates the work item state based on the Bitbucket PR state, as defined in your PR state mapping.

### Reference formats

There are two ways to reference Plane work items in your Bitbucket pull requests:

#### With brackets [WEB-344] — State automation

- Links the work item to the PR
- Adds a comment from the Plane bot showing linked work items
- Automatically updates the work item state based on PR state changes (as configured in your PR state mapping)

#### Without brackets WEB-344 — Link only

- Links the work item to the PR as a reference
- Adds a comment from the Plane bot showing referenced work items
- Does not trigger automatic state updates

_Example_

```
PR Title: [WEB-344] Add user authentication feature
PR Description: Implements login functionality for WEB-345
```

In this example:

- WEB-344 will be fully automated — its state changes along with the PR state
- WEB-345 will be linked as a reference only — no state automation

### PR lifecycle mapping

The lifecycle of a Bitbucket pull request can be mapped to workflow states in Plane. The following PR states are available for mapping:

- **Draft**: a draft PR is opened
- **Open**: a PR is opened
- **Merged**: the PR is merged
- **Declined**: the PR is declined (closed without merging)

:::tabs key:bitbucket-edition

== Bitbucket Cloud {#bitbucket-cloud-pr}

Bitbucket Cloud fires events at each stage of the pull request lifecycle:

- `pullrequest:created` — A new PR is opened
- `pullrequest:updated` — The PR title, description, or reviewers change
- `pullrequest:fulfilled` — The PR is successfully merged
- `pullrequest:rejected` — The PR is declined/closed without merging

== Bitbucket Data Center {#bitbucket-dc-pr}

Bitbucket Data Center fires the following pull request events:

- `pr:opened` — A new PR is opened (including draft PRs)
- `pr:modified` — The PR title, description, or reviewers change
- `pr:merged` — The PR is successfully merged
- `pr:declined` — The PR is declined/closed without merging

:::

### Work item backlinks in pull requests

When a PR references Plane work items, Plane posts a confirmation comment on the pull request listing all linked and referenced work items. This keeps Bitbucket reviewers informed about which Plane issues the PR relates to.

### See development activity on the work item <Badge type="info" text="Pro" />

Branches, pull requests, and commits that mention a work item ID appear in the **Development** section of that work item. Plane picks up the ID from branch names, pull request titles and descriptions, and commit messages. This works for Bitbucket Cloud and Bitbucket Data Center. See [Development](/work-items/work-item-details#development).

## Manage connections

### Connect another workspace or organization

You can connect more than one Bitbucket Cloud workspace or Bitbucket Data Center organization to the same Plane workspace. Each connection keeps its own repository connections, PR state mappings, and personal account connections.

1. Go to **Workspace settings → Integrations** and open **Bitbucket Cloud** or **Bitbucket Data Center**.
2. In the header of the **Connected workspaces** list (Bitbucket Cloud) or **Connected organizations** list (Bitbucket Data Center), click **Connect workspace** or **Connect organisation**.
3. Complete the same steps as for the first connection. See [Connect Bitbucket account](#connect-bitbucket-account).

<!-- HOLD: The Connect workspace and Connect organisation buttons in the list header only render when the BITBUCKET_MULTI_ORGS (Cloud) or BITBUCKET_DC_MULTI_ORGS (Data Center) feature flag is on for the workspace. Confirm both flags are on for all customers, and that the Data Center empty state "pull issues from Bitbucket as work items" text does not mean issue sync exists. -->

### Edit or remove a mapping

On the connection's page, hover over a row in **Repository Connections** or **PR State Mapping** to show its icons.

- A repository connection has a delete icon. Clicking it opens **Remove Repository**. Click **Remove** to confirm.
- A PR state mapping has an edit icon and a delete icon. Edit opens **Edit PR State Mapping**; click **Save** to apply your changes. Delete opens **Remove PR State Mapping**; click **Remove** to confirm.

### Disconnect a workspace or organization

1. On the **Bitbucket Cloud** or **Bitbucket Data Center** page, click the options icon at the end of the connection's row.
2. Click **Disconnect**.
3. In the **Disconnect workspace** (Bitbucket Cloud) or **Disconnect organisation** (Bitbucket Data Center) dialog, click **Disconnect** to confirm.

Disconnecting removes all repository mappings for that workspace or organization.
