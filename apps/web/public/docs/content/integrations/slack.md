---
title: Integrate Slack to sync threads and create work items
description: Integrate Plane with Slack to create work items from messages, sync thread conversations, and take actions directly from your chat interface.
---

# Slack integration <Badge type="info" text="Pro" />

Plane's Slack integration brings your project management directly into your team's communication flow. Create work items from conversations, get notified about updates, interact with Plane AI, and keep everyone aligned — all without leaving Slack.
This guide will walk you through how to set up and connect your Slack account to Plane.

![Slack integration settings in Acme workspace settings, with Slack marked Connected, the personal Slack account connected, the Slack DM notifications checkbox checked, the Acme Slack workspace under Connected Slack workspaces, and Project Notifications linking Mobile App, Web Platform and Growth Experiments to the mobile-app, web-platform and growth channels](/images/integrations/slack/slack-integration-settings.webp#border)

## Set up Slack integration

::: danger Self-hosted instances (Commercial Edition)
If you're running a self-hosted instance of Plane, you'll need to set up a few extra configurations to get Slack integration working. Check out the [setup guide](https://developers.plane.so/self-hosting/govern/integrations/slack) first before diving into the steps on this page.
:::

Follow the steps below to complete the setup:

1. [Connect your Slack Workspace](/integrations/slack#connect-slack-workspace)
2. [Connect your personal Slack account](/integrations/slack#connect-personal-slack-account)

### Connect Slack Workspace

To get started, you need to connect your Slack workspace to Plane.

1. Navigate to **Workspace settings → Integrations** in Plane.
2. Find the **Slack** integration and click **Configure**.
3. Click the **Install** button. This will redirect you to Slack’s authentication page. Slack will ask you to review the permissions it needs to integrate with Plane. Make sure to allow them.

   ![Slack integration settings before connecting, with the Slack card and its Install button](/images/integrations/slack/slack-install-card.webp#border)

4. After allowing permissions, you’ll be redirected back to Plane. You should now see that your Slack workspace is successfully connected.

Your workspace is now integrated. Team members can start using Plane shortcuts in Slack channels.

### Connect personal Slack account

For a more personalized experience, you can connect your personal Slack account. This is particularly useful for features like Thread Sync. When Thread Sync is enabled, any messages posted to a work item will be sent back to Slack. If you're connected, it will show your name as the sender. If you're not connected, the message will appear as coming from the Plane Bot or the name of your Slack bot.

![Slack integration settings with Slack marked Connected and a Connect button on the row for your personal Slack account](/images/integrations/slack/slack-personal-account.webp#border)

#### From Workspace settings

Workspace admins and members can connect their personal Slack accounts from Workspace settings.

1. In the **Connect your personal account** section under **Integrations**, click **Connect**.
2. Slack will ask for permission to integrate with Plane. Review and allow the necessary permissions.
3. After granting permissions, you’ll see the status updated to show that your personal account is connected.

## Use the Slack integration

Now that you’ve connected Slack to Plane, let’s explore what you can do with this integration. We built this to reduce the constant back-and-forth between Plane and Slack—so instead of switching between tools to create work items, update statuses, or share links, you can do it all from Slack.

### Create work items from Slack

Turn conversations into trackable work without switching apps.

There are two easy ways to create issues from Slack, depending on your workflow: using the message shortcut or the `/plane` command. Any updates in Plane to fields like State, Assignee, or others will automatically reflect in the linked Slack thread.

#### Message shortcut

Convert any Slack message into a Plane work item:

1. Hover over any message in Slack.
2. Click the three-dot menu.
3. Select **Create a Work Item**.
4. A modal opens with options:
   - **Project** - Select which Plane project receives the work item.
   - **Add as** - Appears only when the selected project has Intake turned on. Choose between:
     - **Work Item** - Standard task in your project.
     - **Intake** - Sends to your project's intake queue for triage.
   - **Work Item Type** - Select from your project's work item types. This will also show mandatory custom properties associated with the work item type.

5. Add a title and description. The original Slack message text auto-fills as the description.
6. For a work item, assign Labels, State, Priority, and Assignees. An Intake request has only Title, Description, and Priority.
7. For a work item, turn on Thread Sync (optional). When enabled, Thread Sync keeps your conversation and Plane work item comments in sync. Anything you say in the Slack thread appears in the Plane work item comments, and vice versa. It’s the easiest way to keep everyone aligned without repeating updates in two places.
8. Click **Create** and the work item appears in Plane, with a confirmation posted in the Slack thread.

#### `/plane` command

The `/plane` command lets you create a work item on the fly, without referencing a specific message.

1. Type `/plane` in any Slack channel or DM.
2. Press Enter to open the creation modal.
3. Fill in the same fields as the message shortcut.
4. Click **Create**.

This is great for when an idea or task comes up mid-conversation—you can create the work item in just a couple of clicks without breaking your flow.

### Link existing work items to Slack threads

If a Plane work item already exists, and you want to connect it to a Slack thread (for updates, visibility, or comments), just use the **Link Work Item** shortcut. Here’s how:

1. Hover over the relevant Slack message or thread.
2. Click the three-dot menu and select **Link Work Item**.
3. In the modal, search for the work item by title or ID.
4. Select the right work item and hit **Link**.

That’s it. Now the thread and the work item are connected. Comments in the thread can sync to Plane (and vice versa, if **Thread Sync** is enabled on that work item), and the thread will display a rich preview of the linked work item.

This is perfect for situations where someone logs a work item in Plane but the conversation about it happens in Slack. Just link them up and avoid duplication.

### Add Plane to private Slack channels

When you use Plane in public Slack channels, it automatically adds the Plane bot to those channels. However, for private channels, you must manually add the bot before you can create or link work items.

Here's how to add Plane to your private channels:

1. Navigate to your private channel.
2. Open the channel settings.
3. Go to the **Integrations** tab.
4. Click **Add apps** in the **Apps** section.
5. Search for `Plane` in the app directory. You'll see the Plane app with the `/plane` slash command
6. Click _Add_ next to the Plane app.

This will add the Plane bot to your private channel, and Slack will show you a confirmation message.

::: info
Only channel members with the right permissions can add apps to private channels. If you don't see the option to add apps, ask a channel admin or the channel creator to add Plane for you.
:::

Once you add Plane to your private channel, you can use all the same features you'd use in public channels - creating work items, linking existing ones, and getting rich link previews. The bot just needs that initial invitation to join your private conversation.

### Connect project to Slack channel

Stay on top of project updates by linking Plane projects to Slack channels. You can configure which events trigger notifications, so your team only sees updates that matter.

To configure this:

1. Go to your [Workspace settings](/core-concepts/workspaces/overview#access-workspace-settings) in Plane.
2. Navigate to **Integrations → Slack** in Plane.
3. Click **Configure** on the Slack integration.
4. Under **Project Notifications**, click the (+) button.
5. In the **Configure Slack Channel** dialog, select a **Plane Project** and the corresponding **Slack Channel** you’d like to connect. A project can be connected to one channel at a time, and projects that already have a connection are not listed.
6. Under **Notify when:**, choose which events trigger Slack notifications. The events appear once you have made the required selections. At least one event is required.
   - **When a work item is created** - Posts a notification whenever someone creates a new work item in this project.
   - **When a work item state changes** - Notifies the channel when work items move between states (e.g., Todo → In Progress).
   - **When a comment is created on a work item** - Posts updates when someone comments on a work item. You can reply to these comments directly from Slack using the **Reply** button on the notification.
   - **When a work item is marked cancelled or done** - Notifies when work items reach completion states or the cancelled state.

   ![Configure Slack Channel dialog with Mobile App as the Plane Project, mobile-app as the Slack Channel, and Notify when set to When a work item is created and When a work item state changes](/images/integrations/slack/configure-slack-channel-dialog.webp#border)

7. Click **Save**.

If the button in the dialog reads **Continue to Slack** instead of **Save**, you pick the channel in Slack and the dialog has no **Slack Channel** field. Select a project and the events, then click **Continue to Slack**. Slack asks which channel Plane can post to. After you allow it, you return to Plane and the connection appears in the **Project Notifications** list.

<!-- HOLD: The Continue to Slack flow replaces the in-Plane channel picker only while the SLACK_INCOMING_WEBHOOKS feature flag is on. Confirm which flow Plane Cloud customers currently get, then drop the flow that does not apply. -->

**To edit or remove a project notification**.
Find the project-channel mapping in the Project Notifications list. Click the edit icon to change notification settings or the delete icon to remove the connection entirely. Deleting removes the connection right away, with no confirmation step. With **Continue to Slack**, editing changes only the events. To move a project to another channel, delete the connection and add it again.

### Get DM notifications

Stay informed about work items that need your attention through Slack DMs.

#### Enable DM notifications

1. Go to **Settings** → **Integrations** → **Slack**.
2. Connect your personal account.
3. Enable **Get notified in Slack DMs for important updates, reminders, and alerts just for you**.

#### What triggers DM notifications

Once enabled, you receive Slack DMs when:

- **Someone mentions you** in a work item comment or description.
- **You're assigned** to a work item.
- **You're removed** as an assignee from a work item.

Each notification includes:

- Direct link to the work item
- Context about what triggered the notification
- Quick actions (**View Work Item**, **Reply**)

This keeps you updated on work that requires your attention without checking Plane constantly.

### Use Plane AI agent in Slack

Interact with Plane AI directly from Slack to create work items, check project status, and get updates—all through natural conversation.

::: info Disclaimer
Plane uses AI models powered by Anthropic. AI-generated responses may not always be accurate. A paid Slack plan is required to access the Plane AI agent in the app container. All other features, including mentioning `@Plane` in channels, work on free Slack plans too.
:::

#### Mention @Plane in threads

Tag `@Plane` in any Slack thread to ask questions or request actions:

**Create work items conversationally:**

```
@Plane create a work item 'live tail' and assign it to Mike.
```

Plane AI responds with clarifying questions if it needs more details (like which project), then creates the work item and confirms with a link.

**Get project information:**

```
@Plane can you provide the identifiers of these projects?
```

**Check cycle progress:**

```
@Plane how are we doing in the current cycle for the AI project?
```

The AI understands context from your conversation, so follow-up questions work naturally without repeating details.

### Link previews

When you share a work item link in Slack, the preview displays as an interactive card. Click anywhere on the preview to open a sidebar that shows the full work item details without leaving Slack.

You can view and navigate through all work item details right from Slack. If you need to make changes, use the quick action buttons at the bottom of the preview.

#### Quick action buttons

With link previews, you can interact with the work item directly from Slack.

- **View in Plane** - Opens the work item in Plane
- **Add me to Assignees** - Instantly adds you as an assignee to the work item
- **Edit** - Opens a modal to update work item details

Make your changes and click Save Changes. The work item updates in Plane immediately, and the preview in Slack refreshes to show the new details.

This means you can triage work items, update priorities, reassign tasks, and manage details during Slack conversations without opening Plane.

#### Previews for other Plane links

Work items are not the only links that unfurl. When you share any of these links in Slack, Plane shows a preview card:

- **Project**: a link to the project or to one of its tabs (overview, work items, cycles, modules, views, pages, intake, milestones, or archives). The card shows the project name, its members, and its lead. **View in Plane** opens the same tab the link pointed to.
- **Cycle**: the card shows the cycle name, its project, status, duration, and progress.
- **Module**: the card shows the module name, its project, status, duration, and progress.
- **Page**: a link to a wiki page, a project page, or a published page. The card shows the page title and a **View in Plane** button. For public pages, it also shows the first 100 characters of the page.

Project, cycle, and module cards also have a **Create Work Item** button. It opens the work item dialog for that project. If the project has Intake turned on, you choose **Work Item** or **Intake** first.

## Privacy and permissions

When you use the Slack integration with Plane, we take your privacy seriously. The integration only accesses the minimum permissions necessary to function properly, and we handle your data in accordance with our [Privacy Policy](https://plane.so/legals/privacy-policy).

The integration may collect and process:

- Messages and threads you choose to sync with Plane work items
- Channel information for project notifications
- Basic user information for authentication and personalization

All data is encrypted in transit and at rest, and you can disconnect the integration at any time from your [Workspace settings](/core-concepts/workspaces/overview#access-workspace-settings) or [Profile settings](/core-concepts/account/settings).

---
