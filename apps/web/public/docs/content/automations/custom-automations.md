---
title: Automate project tasks with trigger based workflows
description: Automate repetitive project tasks with trigger-based workflows. Set up rules to automatically update work item properties, assign team members, and manage priorities when specific conditions are met.
---

# Custom automations <Badge type="tip" text="Business" />

Custom automations let you streamline your project management workflow by automatically performing actions based on specific triggers and conditions. This powerful feature eliminates repetitive manual tasks, ensures consistency in your processes, and helps your team maintain focus on high-value work by letting the system handle routine operations.

![QA handoff automation in Mobile App project settings: if the state of a work item changes to In Review, add a checklist comment and add Aisha Bello as assignee, with the Trigger configuration panel open on the right showing the State changed trigger and its State is In Review condition](/images/automations/custom-automations/qa-handoff-automation.webp#border)

For default automations, see [Automations](/automations/overview).

Every custom automation has three components. When [trigger] happens, if [conditions] are met, then perform [actions]. This trigger-condition-action framework allows you to create sophisticated workflows that adapt to your team's specific needs.

- **Triggers** are events that start the automation. A single event fires the automation, which then evaluates conditions before executing actions.
- **Conditions** are optional filters that must be satisfied for the automation to proceed. If you add multiple conditions, all of them must be met (AND logic).
- **Actions** are what the automation does when fired. Multiple actions execute in sequence.

## Where automations live depends on your plan

Every plan builds automations the same way, with the same triggers, conditions, and actions. What differs is **where** they are configured, **which projects** they can act on, and **which actions** are available. Find your setup below.

| Plan / setup                                                                                    | Where you configure automations                                | What you get                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Business**                                                                                    | Inside each project, under **Project Settings → Automations**  | Custom automations scoped to one project, with the **Change property** and **Add comment** actions.                                                                      |
| **Enterprise Grid** (project-managed)                                                           | Project settings, plus **Workspace Settings → Automations**    | Everything above, plus **workspace automations** that span all projects or a chosen subset, the **Send webhook** and **Run script** actions, and **scheduled** triggers. |
| **Enterprise Grid with [Workspace Governance](/workspace-administration/workspace-governance)** | Once for the whole workspace, under **Settings → Automations** | Automations are managed centrally by a workspace admin and applied to projects. Project admins no longer create or edit automations inside a project.                    |

**In short**

- On **Business**, automations live in **project settings** and act on that one project.
- On **Enterprise Grid without governance**, you keep project automations and can also create **workspace automations** and use the webhook and script actions.
- On **Enterprise Grid with [Workspace Governance](/workspace-administration/workspace-governance)**, automation management moves to the **workspace level**. Project admins can no longer edit automations inside a project. See [Automations under workspace g`overnance](#automations-under-workspace-governance).

:::warning Turning on governance moves automations to the workspace
Enabling Workspace Governance is a one-way change that relocates automation management from individual projects to the workspace. Existing project automations are migrated up and keep running. Read [Workspace Governance](/workspace-administration/workspace-governance) before enabling it.
:::

## Create a custom project automation

Project automations apply to work items within a single project.

1. Navigate to **Project Settings → Automations**.
2. In the **Custom automations** section, click **Create automation**.
3. Give your automation a descriptive name and an optional description, then save.
4. Click **Add trigger** and choose the event that should start the automation.

   ![Trigger configuration panel of the draft automation Flag missing estimates with the trigger menu open: Plane events Work item created, Work item updated, State changed, Assignee changed and Comment created, and Time based Schedule](/images/automations/custom-automations/trigger-select-menu.webp#border)

5. Optionally click **Add condition** to narrow when the automation runs. You can add multiple conditions - the automation only fires when all conditions are met.
6. Click **Add action** to define what happens. Choose what the automation does. The list includes **Add comment**, **Add link**, **Change property**, **Delete work item** and **Archive work item**, plus **Run Script** and **Send webhook** where they are available. You can add multiple actions - they execute in sequence. See [Actions](#actions) for what each one does.
7. Click **Confirm**.
8. Click **Enable** when you're ready for it to go live.

An automation needs at least one trigger and one action before you can enable it. Until you enable it, it stays in draft and doesn't run.

::: tip
You can add multiple conditions to create more specific rules and multiple actions to perform several operations in sequence on a single trigger.
:::

## Create a workspace automation <Badge type="warning" text="Enterprise Grid" />

Workspace automations can span your entire workspace or a specific set of projects.

1. Go to **Workspace Settings → Automations**.
2. Click **Create automation**.
3. Choose which projects the automation should apply to - all projects in the workspace, or a specific subset.

   ![Create automation dialog with the name Escalate urgent bugs, a description, and Select projects chosen with Mobile App and Web Platform](/images/automations/custom-automations/create-workspace-automation-dialog.webp#border)

4. Follow the same steps as a project automation: name → trigger → conditions → actions.
5. Enable when ready.

## Configure a scheduled trigger

If you want an automation to run on a timer rather than in response to an event:

1. Open the automation and go to the **Trigger** tab.
2. Select **Scheduled**.
3. Choose a frequency: **Daily**, **Weekly**, or **Monthly**.
   - Weekly: pick which days of the week.
   - Monthly: pick the day of the month (1–31).
4. Set the time (hour and minute) and your timezone.

   ![Trigger configuration panel with a fixed weekly schedule on Monday at 9:00 AM UTC: Schedule trigger, schedule mode Fixed, frequency Weekly, Mon selected under Select day, time 9:00 AM, timezone UTC](/images/automations/custom-automations/scheduled-trigger-panel.webp#border)

5. Alternatively, switch to **Cron mode** and enter a 5-field cron expression directly.

When you use a scheduled trigger, the only available action is **Run script**. There's no work item event to react to, so the script handles the logic of fetching and modifying work items itself.

## Add conditions

Conditions filter which work items an automation acts on. Without them, the automation runs on every work item that matches the trigger.

1. Open the automation and go to the **Trigger** tab.
2. Scroll to **Conditions** and click **Add condition**.
3. Choose a field (State, Type, Label, Priority, Assignees, or Created by).
4. Select one or more values. Every field uses the **is any of** operator, so the condition matches when the work item has any of the values you pick.
5. Add more conditions as needed.

Multiple conditions use **AND** logic by default - all of them must match. You can also create **OR** groups where only one condition in the group needs to match.

## Add actions

1. Open the automation and go to the **Action** tab.
2. Click **Add action** and choose a type:
   - **Change property** - update a field on the work item
   - **Add comment** - post a comment on the work item
   - **Add link** - attach a link to the work item
   - **Run script** - execute a saved script via the Runner
   - **Send webhook** - POST a payload to an external URL when the automation fires
   - **Delete work item** - move the work item to Trash
   - **Archive work item** - archive the work item
3. Configure the action details (see [Actions](#actions) for parameters).
4. Add more actions if needed. They run in the order listed.

**Delete work item** and **Archive work item** are final actions. An automation can have at most one of them, and it must be the last action. Once an automation ends with one, you can't add another action after it.

## Manage automations

### Enable or disable an automation

- **Enable**: open the automation and click **Enable**. The automation must have at least one trigger and one action.
- **Disable**: open the automation and click **Disable** or toggle the status off.

You can't delete an enabled automation - disable it first.

You also can't remove the only action of an enabled automation. Disable the automation first.

### Check automation run history

Open any automation and click the **Activity** button on the top right. You'll see every run, the work items it acted on, whether the run succeeded or failed, and the full execution log.

## Reference

### Triggers

| Trigger           | Fires when                                    |
| ----------------- | --------------------------------------------- |
| Work item created | A work item is created                        |
| Work item updated | Any field on a work item changes              |
| State changed     | A work item's state changes                   |
| Assignee changed  | An assignee is added or removed               |
| Comment created   | A comment is added to a work item             |
| Scheduled         | A configured time or cron schedule is reached |

#### Scheduled trigger options

| Option   | Notes                                                               |
| -------- | ------------------------------------------------------------------- |
| Daily    | Runs once a day at the time you set                                 |
| Weekly   | Runs on the days of the week you pick, at the time you set          |
| Monthly  | Runs on the day of the month you pick (1–31), at the time you set   |
| Cron     | Enter a 5-field cron expression for custom schedules                |
| Time     | Hour and minute (0–23 and 0–59)                                     |
| Timezone | Defaults to the project timezone, then workspace timezone, then UTC |

### Conditions

Conditions let you filter which work items an automation acts on. You can combine multiple conditions with AND or OR logic.

#### Fields you can filter on

| Field      | What it checks                     |
| ---------- | ---------------------------------- |
| State      | The work item's current state      |
| Priority   | Urgent, High, Medium, Low, or None |
| Assignees  | Who the work item is assigned to   |
| Label      | Labels applied to the work item    |
| Type       | The type set on the work item      |
| Created by | Who created the work item          |

#### Operators

Every condition field supports one operator.

| Operator  | Use when                                                                 |
| --------- | ------------------------------------------------------------------------ |
| is any of | The work item's value matches any of the values you select for the field |

Conditions don't offer comparison operators such as greater than or less than, a contains operator, or a negated "is not any of" operator.

### Actions

#### Change property

Updates a field on the work item. After you pick a property, the change type menu offers only what that property supports: **Update** for Priority, State, Start date and Due date, and **Add** or **Remove** for Assignees and Labels.

| Property   | What you can do                                                                                     |
| ---------- | --------------------------------------------------------------------------------------------------- |
| Priority   | Update the priority to Urgent, High, Medium, Low, or None                                           |
| State      | Move the work item to a specific state                                                              |
| Assignees  | Add or remove assignees                                                                             |
| Labels     | Add labels or remove labels                                                                         |
| Start date | Update the start date                                                                               |
| Due date   | Update the due date                                                                                 |
| Cycle      | Assign the work item to a cycle, move it to a different cycle, or remove it from its current cycle  |
| Milestone  | Add the work item to a milestone, move it to a different milestone, or remove it from its milestone |
| Modules    | Add the work item to one or more modules, or remove it from the modules you select                  |
| Releases   | Add the work item to one or more releases, or remove it from the releases you select                |

Cycle, Modules, Milestone and Releases appear in the property list only when the feature is turned on for the project. For a workspace automation, they appear when it is on for at least one of the automation's projects. Releases appear when [workspace releases](/releases) are on for the workspace, or [project releases](/projects/project-releases) are on for the automation's project.

:::tip
When assigning a cycle, the cycle must belong to the work item's own project, and you cannot assign a work item to a cycle that has already ended. A work item can be in only one cycle at a time, so assigning a cycle moves the work item off any cycle it is currently in.

When assigning a milestone, the milestone must belong to the work item's own project and can't be archived. A work item can be in only one milestone at a time, so assigning a milestone moves the work item out of any milestone it is currently in.

A work item can be in several modules and several releases at once, so adding a module or release keeps the ones the work item is already in. The module must belong to the work item's own project and can't be completed. You can't add a work item to a release that is already released or cancelled.
:::

<!-- HOLD: confirm Add link, Delete work item and Archive work item are available on Business. The action picker has no plan or feature flag on them, but no code check proves the plan. -->

#### Add link

Attaches a link to the work item, the same as adding a link by hand. The link shows on the work item's activity and notifies subscribers.

| Field | Required | Notes                                                                                  |
| ----- | -------- | -------------------------------------------------------------------------------------- |
| URL   | Yes      | The address to attach. If you leave out `http://` or `https://`, Plane adds `http://`. |
| Title | No       | A label for the link. Leave it blank to use the linked page's title.                   |

The URL and title are fixed text. Unlike **Add comment**, this action doesn't support template variables. If the work item already has a link with the same URL, the action does nothing and the run still succeeds.

#### Add comment

Posts a comment on the work item. You write the comment text in a rich text editor. The comment is always internal and appears as coming from Automation Bot in the activity log.

You can include dynamic values in the comment using template variables - for example, inserting the current priority or state name into the comment text.

**Example:** Say you have an automation that triggers when a work item's state changes. You want to leave a note with context each time that happens. Your comment template might look like:

```
This item has been moved to a new state. Current priority: {{priority}}. Please check if the due date needs updating.
```

#### Delete work item

Moves the work item and its sub-work items to [Trash](/workspaces/trash), the same as deleting it by hand. The action has no settings.

#### Archive work item

Archives the work item. The action has no settings. A manual archive is limited to work items in a Completed or Cancelled state, but this action archives a work item in any state.

:::warning Delete and archive end the automation
Nothing can run on a work item after it is deleted or archived, so **Delete work item** and **Archive work item** must be the last action, and an automation can have only one of them.
:::

#### Send webhook <Badge type="warning" text="Enterprise Grid" />

Posts an HTTP payload to a URL you specify whenever the automation fires. Use this to push automation events into external systems - trigger a deployment, open a ticket in another tool, post to a custom service, or sync data outside of Plane.

This is different from workspace webhooks, which fire on any matching event across your workspace. A Send webhook action fires only when this specific automation runs - you control the trigger, conditions, and timing.

**Configuration**

| Field          | Required       | Notes                                                                                                                                       |
| -------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| URL            | Yes            | Must be a publicly reachable `http://` or `https://` address. Local and private network addresses are not accepted.                         |
| Secret key     | Auto-generated | Generated when you save the action. Shown once in plain text - copy it before leaving. After that it appears masked as `plane_wh_••••XXXX`. |
| Custom headers | No             | Up to 20 headers. Mark a header as secret to store its value encrypted - the value won't be returned in subsequent reads.                   |

**The secret key**

Plane generates a secret key when you first save the Send webhook action. It is shown in plain text once - copy and store it before navigating away. After that, it is masked and cannot be retrieved.

If your key is compromised or you lose it, open the action in the automation editor and click **Regenerate secret**. The old key stops working immediately. Update your server before regenerating or your signature verification will fail.

**What Plane sends**

Every request includes these headers:

| Header              | Value                                          |
| ------------------- | ---------------------------------------------- |
| `Content-Type`      | `application/json`                             |
| `User-Agent`        | `Autopilot`                                    |
| `X-Plane-Delivery`  | Unique ID for this delivery attempt            |
| `X-Plane-Event`     | The automation event that triggered the action |
| `X-Plane-Signature` | HMAC-SHA256 signature of the request body      |

Custom headers you add are merged in. You cannot override the reserved headers listed above.

**Verifying the payload**

Use the `X-Plane-Signature` header to confirm the request came from Plane and wasn't tampered with. Compute an HMAC-SHA256 digest of the raw request body bytes using your secret key and compare it to the header value.

```python
import hashlib
import hmac

def verify_webhook(request_body_bytes: bytes, secret: str, signature_header: str) -> bool:
    expected = hmac.new(
        secret.encode("utf-8"),
        request_body_bytes,
        hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(expected, signature_header)
```

Use raw request body bytes - not a parsed or re-serialized version - or the signature will not match.

**Delivery behavior**

Plane makes a single attempt with a 30-second timeout. If the request fails or times out, it is not retried. Check your automation's Activity log to see whether the delivery succeeded and what response your server returned.

#### Run script <Badge type="warning" text="Enterprise Grid" />

Runs a saved script from your [Plane Runner](/automations/plane-runner) library. You pick the script from a dropdown. This is the only action available when using a scheduled trigger.

## How custom automations work

### How automations run

Every time something changes in Plane - a work item is created, a state changes, a comment is posted - Plane checks whether any of your enabled automations should respond. If a trigger matches, Plane evaluates any conditions you've set. If those pass, it runs the actions in order.

That's the whole flow: something happens → conditions are checked → actions run. If a condition doesn't match, nothing happens and the automation sits quietly. If an action runs into a problem, Plane stops there and marks that run as failed - you can see exactly what happened in the Activity tab.

Each event is only processed once per automation, so you won't end up with the same action firing twice on the same work item.

### Project automations vs. workspace automations

The distinction comes down to scope and reuse.

**Project automations** are the right choice when the rule is specific to one project. They're simpler to configure - the states, labels, and members you pick from are all scoped to that project.

**Workspace automations** are the right choice when you want the same behavior across multiple projects. Instead of recreating the same automation in five different places, you define it once and choose which projects it applies to - all of them, or just a specific subset.

Either way, automations always act on individual work items. Workspace automations aren't doing anything different - they're just defined once and applied more broadly.

### Automation bot

Every custom automation acts through its own dedicated bot account. When an automation changes a field or posts a comment, the activity log shows it came from "Automation Bot" - not from any person on your team.

There are two reasons this matters:

**You always know what made a change.** If a work item's priority changed unexpectedly, one glance at the activity log tells you whether it was a person or an automation. No guessing.

**Automations don't trigger themselves.** Plane knows when a change originates from an automation, so it doesn't feed that change back in as a new event. A "state changed" automation that updates a state won't keep firing on its own output.

### Why scheduled automations only run scripts

Most automations respond to something happening - a trigger gives them a specific work item to act on. Scheduled automations are different. They fire at a time you set, not because of any particular event.

Since there's no work item that kicked off the run, Plane has nothing to apply a property change or comment to. That's why the only available action for scheduled automations is Run script. The script defines the logic - what to look for, which items to act on, and what to do with them.

Scheduled automations check whether they're due roughly every 5 minutes. The time you configure follows your project's timezone, falling back to the workspace timezone, then UTC.

### Why your trigger isn't enough on its own

Triggers tell Plane _what type of event_ to watch for - not which work items to care about. A "state changed" trigger fires for every single state change in the project, across every work item, regardless of type, priority, or who it's assigned to.

Without conditions, an action like "set priority to Urgent" would run on every state change in the project. That's almost never what you want.

Conditions are what make an automation surgical. They let you say "only run this when the work item is a Bug, assigned to this person, with no due date set" - whatever combination of criteria actually defines the case you're building for.

One thing worth knowing: when a work item is first created, some fields like assignees and labels can take a moment to register, even if someone filled them in during creation. Plane handles this - it checks the latest state of those fields before evaluating your conditions, so a filter like "assignee is X" on a creation trigger will work as expected.

## Automations under workspace governance <Badge type="warning" text="Enterprise Grid" />

On **Enterprise Grid with [Workspace Governance](/workspace-administration/workspace-governance)** enabled, automations are managed once for the entire workspace instead of project by project. A workspace admin owns all automation configuration, and project admins can no longer create or edit automations inside a project.

You build these automations exactly as described above. This section covers only what's different when governance is on:

- **Project-level automation editing is locked.** Project admins can no longer create or edit automations inside a project. Opening an automation in a project shows it as read-only, with a message that automations are managed at the workspace level.
- **Existing project automations are preserved.** When governance is enabled, each project's automations are migrated up to the workspace level and scoped back to their original project, so they keep running exactly as before.
- **All automations are managed centrally.** A workspace admin creates and edits every automation under **Settings → Automations**, choosing whether each one applies to all projects or a specific subset.

See [Workspace governance](/workspace-administration/workspace-governance) for the full picture of what centralizes and what changes for projects.

## Common use cases

Some common things people use automations for.

- **State management.** Automatically move work items through your workflow when something changes - for example, transition a work item to "In Review" when an assignee is added, or back to "Backlog" when an assignee is removed.

- **Triage and routing.** Make sure new work lands in the right place without manual intervention - for example, assign a default owner whenever a specific work item type is created, or apply a label to every incoming bug so nothing slips through untagged.

- **Priority escalation.** React to signals that indicate urgency - for example, automatically mark a work item as Urgent when a specific label is applied, or raise priority when it gets reassigned to a senior team member.

- **Contextual reminders.** Surface the right information at the right moment - for example, post an internal comment with a checklist when a work item enters "Ready for QA," or flag missing information when a work item is created without an assignee.

- **Scheduled operations.** Run scripts on a timer to handle things that don't map to a single event - for example, sweep stale items weekly, sync data to an external tool nightly, or generate a status comment on open items every Monday morning.

- **Sprint assignment.** Put work items into the right cycle automatically - for example, add a work item to the current cycle when its state changes to "In Progress," or remove it from its cycle when it moves to "Backlog."
