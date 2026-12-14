---
title: Integrate GitHub to sync repositories with projects
description: Integrate Plane with GitHub Cloud and GitHub Enterprise Server to synchronize issues and pull requests. Connect repositories to projects for bidirectional updates and seamless workflows.
---

# GitHub integration <Badge type="info" text="Pro" />

GitHub integration with Plane allows seamless synchronization between your GitHub repositories and Plane projects. By linking the two, your issues and pull requests stay updated across both platforms. Issues, comments, labels, and assignees reflect changes from either system. Pull request events automatically move work items through your Plane workflow.

Plane supports integration with:

- **GitHub Cloud** (github.com)  
  The standard GitHub service, available at github.com. Covers all plans

- **GitHub Enterprise Cloud** (ghe.com)  
  GitHub's managed enterprise service where your organization gets a dedicated subdomain

- **GitHub Enterprise Server** (self-hosted)  
  A self-hosted GitHub instance deployed on your own infrastructure

:::tip
GitHub Cloud has its own integration page in Plane's settings. GitHub Enterprise Cloud (GHE.com) and GitHub Enterprise Server share the same page - a toggle at the top of the configuration form switches between the two.
:::

![GitHub integration settings in Acme workspace settings, with the acme-inc organization connected, the personal account connected, Pull Request State Mapping rows for Mobile App and Web Platform, and Project Issue Sync linking the mobile-app and web-platform repositories to Mobile App and Web Platform both ways](/images/integrations/github/github-integration-settings.webp#border)

## What the integration does

**Issue syncing**  
A GitHub issue with the `plane` label syncs to a linked Plane project as a work item. A Plane work item with the `github` label syncs to the linked GitHub repository as an issue. Changes to title, description, state, assignees, and labels in one system update the other. A comment with a cross-link is automatically added to each issue.

**Comment syncing**  
Comments on a GitHub issue sync to the corresponding Plane work item, and vice versa when bidirectional sync is enabled.

**PR state automation**  
When a pull request is opened, sent for review, merged, or closed, Plane moves the linked work item to the state you've mapped to that event.

**User attribution**  
When a team member connects their personal GitHub account and is added to the user map, updates they make in one system appear attributed to them in the other - not posted by the integration bot.

## Prerequisites

- Your Plane account must have **Admin** or **Owner** role in the workspace.
- One GitHub organization can be connected to **one** Plane workspace. If an organization is already connected to another workspace anywhere in Plane, the connection attempt fails with an error.
- The `plane` label on a GitHub issue and the `github` label on a Plane work item are what trigger syncing. Create the `plane` label in your GitHub repository and the `github` label in your Plane project. Plane also creates the `github` label in a project the first time it syncs a GitHub issue into it.

## Set up GitHub integration

To get started, you'll need to connect your GitHub account, organization, and repositories with Plane. Follow the steps below to complete the setup:

1. [Connect your GitHub organization](/integrations/github#connect-github-organization)
2. [Connect your personal GitHub account](/integrations/github#connect-personal-github-account)
3. [Configure PR state automation](/integrations/github#configure-pr-state-automation)

### Connect GitHub organization

Link your GitHub organization to your Plane workspace to start syncing repositories.

:::tabs key:github-edition

== GitHub Cloud {#github-cloud}

> [!CAUTION] Plane self-hosted instances
> If you're running a self-hosted instance of Plane, you'll need to first create and configure a GitHub App to get GitHub integration working. Follow this [setup guide](https://developers.plane.so/self-hosting/govern/integrations/github?edition=github-cloud#create-github-app) first before diving into the steps on this page.

![GitHub integration settings before connecting, with the Connect Organization row and its Connect button](/images/integrations/github/github-connect-organization.webp#border)

1. Go to **Workspace settings → Integrations → GitHub** in your Plane workspace.
2. Click **Connect**.
3. You are redirected to github.com. Select the organization or personal account where you want to install the Plane app.
4. Select whether you want to sync all repositories or pick specific ones.
5. Click **Install** to finalize the connection.
6. After authorization, you'll be redirected back to Plane, where your GitHub organization will appear as connected.

The integration page shows the connected organization name and avatar. Plane has stored the GitHub App installation ID and fetched your organization's details.

== GitHub Enterprise Cloud {#ghe-cloud}

GitHub Enterprise Cloud (GHE.com) organizations have a dedicated subdomain (`<your-org>.ghe.com`). This is a distinct setup from GitHub Cloud - you create your own GitHub App on your GHE.com organization and provide Plane with its credentials.

> [!CAUTION] Plane Cloud and self-hosted instances
> Before you can integrate with GitHub Enterprise Cloud, you must first create and configure a GitHub App. This is required for both Plane Cloud and self-hosted users.
>
> Follow this [setup guide](https://developers.plane.so/self-hosting/govern/integrations/github?edition=github-enterprise#create-github-app) first before diving into the steps on this section.

![GitHub Enterprise Configuration dialog with the GitHub Enterprise Cloud (ghe.com) toggle on and App ID, App Slug, Enterprise Slug, Organisation ID and Client ID filled in](/images/integrations/github/github-enterprise-cloud-form.webp#border)

1. Go to **Workspace settings → Integrations → GitHub Enterprise** in your Plane workspace.
2. Click **Connect**.
3. At the top of the configuration form, enable the **GitHub Enterprise Cloud (ghe.com)** toggle.
4. Fill in the form.

   **App ID**  
   The numeric identifier for your GitHub App. Find it on your GHE.com GitHub App settings page under **App ID**.

   **App Slug**  
   The URL-safe name assigned to your app, visible in the app's GitHub URL. Find it in the URL when viewing your app settings - the segment after `/apps/`  
   Example: `my-plane-app`

   **Enterprise Slug**  
   The subdomain prefix of your GHE.com organization. This is the part before `.ghe.com` in your organization's URL.  
   Example: `acme` from `acme.ghe.com`

   **Organisation ID**  
   The numeric ID of your GHE.com organization. Retrieve it from the [GitHub REST API](https://docs.github.com/en/rest/orgs/orgs?apiVersion=2026-03-10#get-an-organization): send `GET https://api.github.com/orgs/<org-name>` and use the `id` field from the response.

   **Client ID**  
   The OAuth client identifier for your GitHub App. Find it on your GHE.com GitHub App settings page under **Client ID**.

   **Client Secret**  
   The OAuth client secret generated from your GHE.com GitHub App settings. It is shown only once when generated - use the value you copied at that time.

   **Webhook Secret**  
   The secret string you set when creating the GitHub App on GHE.com. Must match exactly what is configured on the app - Plane uses it to verify incoming webhook signatures.

   **Private Key (Base64 encoded)**  
   The base64-encoded contents of the `.pem` private key file you downloaded from your GHE.com GitHub App settings. To encode it, run `base64 -i your-key.pem` and paste the full output.

5. Click **Connect App**. You are redirected to your GHE.com instance.
6. Select the organization to install on and authorize. You are redirected back to Plane.

Plane stores these credentials tied to your workspace and uses them to authenticate API calls and verify webhook signatures from your GHE.com organization.

== GitHub Enterprise Server {#github-enterprise-server}

> [!CAUTION] Plane Cloud and self-hosted instances
> Before you can integrate with GitHub Enterprise Server, you must first create and configure a GitHub App in your GitHub Enterprise Server instance. This is required for both Plane Cloud and self-hosted users.
>
> Follow this [setup guide](https://developers.plane.so/self-hosting/govern/integrations/github?edition=github-enterprise#create-github-app) first before diving into the steps on this section.

![GitHub Enterprise Configuration dialog with the GitHub Enterprise Cloud (ghe.com) toggle off and App ID, App Slug, Base URL, Client ID and Client Secret filled in](/images/integrations/github/github-enterprise-server-form.webp#border)

1. Go to **Workspace settings → Integrations → GitHub Enterprise** in your Plane workspace.
2. Click **Connect**.
3. Fill the form with the details of your GitHub Enterprise instance.

   **App ID**  
   The numeric identifier for your GitHub App. Find it on your GHES GitHub App settings page under **App ID**.

   **App Slug**  
   The slug of the app you created in your GitHub Enterprise Server organization.
   Example: `plane-github-enterprise`

   **Base URL**  
   The root URL of your GHES instance. No trailing slash. Use exactly what appears in your browser when accessing your instance.
   Example: `https://github.example.com`

   **Client ID**  
   The OAuth client identifier for your GitHub App. Find it on your GHES GitHub App settings page under **Client ID**.

   **Client Secret**  
   The OAuth client secret generated from your GHES GitHub App settings. It is shown only once when generated - use the value you copied at that time.

   **Webhook Secret**  
   The secret string you set when creating the GitHub App on GHES. Must match exactly what is configured on the app - Plane uses it to verify incoming webhook signatures.

   **Private Key (Base64 encoded)**  
   The base64-encoded contents of the `.pem` private key file you downloaded from your GHES GitHub App settings. To encode it, run `base64 -i your-key.pem` and paste the full output. Pasting the raw PEM text does not work.

4. Click **Connect App**. You are redirected to your GHES instance.
5. Select the organization to install on and authorize.
6. Select whether you want to sync all repositories or pick specific ones.
7. Click **Install** to finalize the connection.
8. After authorization, you'll be redirected back to Plane, where your GitHub organization will appear as connected.

Plane stores these credentials tied to your workspace. They are used to authenticate API calls and verify webhook signatures from your GHES instance.
:::

### Connect personal GitHub account

Connecting a personal account lets Plane attribute your actions in GitHub to your Plane identity, and vice versa. This is optional. If you do not connect, your actions in one system appear as the integration bot in the other.

When this connection is enabled, comments made in Plane will appear in GitHub under your GitHub user account, else comments will be posted as `Plane GitHub App` or your custom GitHub app name.

Workspace admins and members can connect their personal GitHub accounts from the GitHub configuration page.

![GitHub integration settings with the acme-inc organization connected and the Connect Personal Account row with its Connect button](/images/integrations/github/github-personal-account.webp#border)

1. In the **Connect personal account** section under **Integrations**, click **Connect**.
2. Review the required permissions GitHub requests and authorize.
3. After granting permissions, you’ll see the status updated to show that your personal account is connected.
4. Once connected, your GitHub account will be listed in Plane.

To disconnect your personal account, click **Disconnect** in the same row. Plane removes your account from the user map, so your actions in one system appear as the integration bot in the other again.

### Disconnect GitHub organization

To disconnect the organization from your workspace, click **Disconnect** in the row that shows the organization name. Plane uninstalls its GitHub app from the organization. There is no confirmation step, so check the row before you click.

<!-- HOLD: Confirm what happens to existing project issue sync and pull request state mappings after the organization is disconnected, and whether the GitHub Enterprise Cloud and Server connections need a different step. The code shows the app installation being deleted but not what happens to the mappings. -->

## Sync issues

With the GitHub integration set up, you can sync issues between Plane and GitHub at the project level. This ensures GitHub issues and Plane work items stay synchronized within your configured repositories and projects.

### Add project work item sync

Once GitHub is connected to Plane, workspace admins can link GitHub repositories with Plane projects.

1. Navigate to the **Project Issue Sync** section under **Integrations**.
2. Click the (+) button to create a new sync mapping.

3. In the modal that appears, configure the following:
   1. **Plane project**  
      Select the Plane project you want to sync with.
   2. **GitHub repository**  
      Choose the GitHub repository to connect.
   3. **Project issue sync**  
      Map GitHub issue states to Plane states:
      - Issue Open → Select a Plane state (e.g., Todo)
      - Issue Closed → Select a Plane state (e.g., Done)
   4. **Select issue sync direction**  
      Choose how issues should sync:
      - Unidirectional → Sync issues from GitHub to Plane only.
        ::: warning
        This will overwrite Plane work item content with GitHub issue data.
        :::
      - Bidirectional → Sync issues both ways between GitHub and Plane.

      ![Link GitHub Repository to a Plane Project dialog with Plane Project set to Mobile App, Github Repository set to mobile-app, Issue Open mapped to Todo, Issue Closed mapped to Done, and Bidirectional sync selected](/images/integrations/github/link-github-repository-dialog.webp#border)

   5. Click **Start Sync**.

All configured project issue syncs appear in a list. See [Edit or remove a sync or mapping](#edit-or-remove-a-sync-or-mapping).

### Sync issues to Plane

After configuring project work item sync, you can link existing GitHub issues into your Plane project.

#### GitHub → Plane

1. In your GitHub repository, add the `plane` label to any issue you want to sync.
2. The issue will automatically be created as a work item in the linked Plane project.
3. Plane posts a comment on the GitHub issue with a link to the newly created work item, confirming the connection.
4. The work item in Plane will include a link back to the original GitHub issue.

### Sync work items to GitHub

If you have existing work items in Plane that you want to sync to GitHub, you can do so using labels.

#### Plane → GitHub

1. In your Plane project, add the `github` label to any work item you want to sync.
2. A new issue will automatically be created in the linked GitHub repository.
3. The GitHub issue will be linked back to the Plane work item.
4. Future updates will sync according to your configured sync direction (unidirectional or bidirectional).

### How issue syncing works

#### State synchronization

- When a GitHub issue is opened or closed, the corresponding Plane work item automatically moves to the mapped state.
- With bidirectional sync enabled, state changes in Plane work items will also update the GitHub issue status (open/closed).

#### Creating synced issues

- Issues created in GitHub (within a synced repository) are automatically created in the linked Plane project.
- With bidirectional sync enabled, work items created in Plane (with the sync configured) are also created in GitHub.

#### Continuous updates

- All synced properties (title, description, assignees, labels, comments, etc.) update automatically based on your sync direction settings.
- See [What gets synced?](#what-gets-synced) for detailed information on property-level sync behavior

### What gets synced?

::: warning important
In unidirectional sync mode (GitHub → Plane only), data from GitHub issues will overwrite corresponding data in Plane. Changes made in Plane will not sync back to GitHub unless you enable Bidirectional sync in your integration settings.
:::

Here’s what syncs automatically between Plane and GitHub:

| Property&nbsp;&nbsp; | Sync&nbsp;direction&nbsp;&nbsp; | Notes                                                                                                                                                                                                                                                               |
| -------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title                | Both ways                       | Updates in either platform reflect in the other.                                                                                                                                                                                                                    |
| Description          | Both ways                       | Content remains consistent between Plane and GitHub.                                                                                                                                                                                                                |
| Assignees            | Both ways                       | Assigned users are mapped based on the initial setup. If a user isn’t mapped, the assignee field may be left empty.                                                                                                                                                 |
| Labels               | Both ways                       | If a Label doesn’t exist in Plane, it will be created (and vice versa).                                                                                                                                                                                             |
| States               | Both ways                       | Updates in either platform reflect in the other.                                                                                                                                                                                                                    |
| Comments             | Both ways                       | Comments sync between platforms with source attribution. If the commenter isn’t mapped to a Plane user, the comment appears as posted by the GitHub Bot. See [Connect personal GitHub account](/integrations/github#connect-personal-github-account) for more info. |
| Mentions             | Both ways                       | Mentioned users sync if they are mapped; otherwise, a GitHub profile link is included.                                                                                                                                                                              |
| Issue links          | GitHub → Plane                  | Any issue references in GitHub descriptions or comments will be displayed in Plane with a direct link to the issue including the repository name and owner.                                                                                                         |

## Configure PR state automation

Pull requests (PRs) are also synchronized with Plane to ensure work item tracking remains accurate throughout the development lifecycle.

### Add pull request mapping

Once GitHub is connected to Plane, workspace admins can configure pull request state mapping for Plane projects. This ensures PR states automatically sync with work item states in the mapped project.

1. Navigate to the **Pull request state mapping** section.
2. Click the (+) button to create a new mapping.

3. In the modal that appears, configure the following:
   - **Plane project**  
     Select the Plane project where PR state automation should be enabled.
   - **Pull request automation**
     Map GitHub pull request states to Plane work item states

   - **Prevent issues from moving to an earlier state due to PR updates**  
     Select this checkbox to stop pull request events from moving a work item backwards. For example, if a work item is in Done and a pull request event maps to In Progress, Plane leaves the work item in Done. Plane compares states by state group first (Backlog, Unstarted, Started, Completed, Cancelled), then by their order within the group. It is off by default.

   ![Add Pull Request State Mapping for Plane project dialog with Plane Project set to Web Platform and Draft Open and Open mapped to In Progress, Review Requested and Ready for Merge to In Review, Merged to Done, and Closed to Cancelled](/images/integrations/github/pr-state-mapping-dialog.webp#border)

   <!-- SCREENSHOT NEEDED: Replace pr-state-mapping-dialog.webp. The Add Pull Request State Mapping for Plane project dialog scrolled to the bottom, with the Prevent issues from moving to an earlier state due to PR updates checkbox selected below the state mappings. -->

4. Click **Save**.

All configured pull request state mappings appear in a list. See [Edit or remove a sync or mapping](#edit-or-remove-a-sync-or-mapping).

### Edit or remove a sync or mapping

Hover over a row in the **Project Issue Sync** or **Pull request state mapping** list to show its edit and delete icons.

- **Edit** opens the same dialog you used to create it, filled with the current settings. For a pull request state mapping, this includes the **Prevent issues from moving to an earlier state due to PR updates** checkbox. Click **Save** to apply your changes.
- **Delete** opens a confirmation dialog, **Remove this Project Issue Sync** or **Remove this Pull Request State Mapping**. Click **Remove** to confirm.

### Set up PR automation

To automate pull request state changes with Plane work items:

1. Configure PR state mapping for your Plane project to enable PR state automation. See [Add pull request mapping](#add-pull-request-mapping).
2. Reference Plane work items in your GitHub PR title or description using the appropriate format. See [Reference formats](#reference-formats) below.
3. Automatic state updates will move the work item state in Plane based on the GitHub PR state defined in your mapping.

#### Reference formats

There are two ways to reference Plane work items in your GitHub PRs:

##### With brackets [WEB-344] - State automation

- Links the work item to the PR
- Adds a comment from Plane App showing linked work items
- Automatically updates the work item state based on PR state changes (as configured in your PR state mapping)

##### Without brackets WEB-344 - Link only

- Links the work item to the PR as a reference
- Adds a comment from Plane App showing referenced work items
- Does not trigger automatic state updates

_Example_

```bash
PR Title: [WEB-344] Add user authentication feature
PR Description: Implements login functionality for WEB-345
```

In this example:

- WEB-344 will be fully automated (state changes with PR state)
- WEB-345 will be linked as a reference only (no state automation)

### PR lifecycle mapping

The lifecycle of a pull request can be [mapped](#configure-pr-state-automation) to workflow states in Plane. The following PR states are available for mapping:

- A draft PR is created.
- A PR is opened.
- A review is requested.
- The PR is approved and ready to be merged.
- The PR is successfully merged.
- The PR is closed without merging.

### Work item backlinks in pull requests

When a PR references Plane work items, Plane will post a confirmation comment on the pull request, ensuring visibility into which issues are linked.

### See development activity on the work item <Badge type="info" text="Pro" />

Branches, pull requests, and commits that mention a work item ID appear in the **Development** section of that work item. Plane picks up the ID from branch names, pull request titles and descriptions, and commit messages. This works for GitHub Cloud and GitHub Enterprise. See [Development](/work-items/work-item-details#development).

<!-- HOLD: Development meta — GitHub Enterprise users create their own GitHub App; the git-meta feed needs the app subscribed to push, create, delete, pull_request, and pull_request_review events. Confirm the GitHub App setup steps on developers.plane.so include these events. Needs UI verification. -->

---

With GitHub integration, Plane makes managing your issues and pull requests across both platforms easy and efficient. Whether you’re tracking progress, syncing updates, or managing workflows, you’ll always have a clear view of your project’s status.
