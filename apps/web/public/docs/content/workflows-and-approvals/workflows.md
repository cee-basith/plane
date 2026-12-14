---
title: Workflows to control work item state transitions
description: Set up workflows to control how work items move through states, define transition rules, and require approvals before work progresses.
---

# Workflows and Approvals <Badge type="tip" text="Business" />

Workflows give you control over how work items move through states in your project. Think of it as creating guardrails that ensure work follows your team's agreed-upon path, with the right people making decisions at each step.

You define which transitions are allowed, who can make them, and whether certain moves need approval before they take effect.

Every project has a single default workflow that applies to all work items regardless of type. On the Enterprise Grid, you can create additional workflows, each scoped to specific work item types, so different kinds of work can follow their own process.

:::tip
If you already had a workflow configured before, it's now your project's default workflow. All your existing transition rules and reviewer settings have been preserved. You can edit them at any time from the Workflows settings page.
:::

![Web Platform's Default Workflow in project settings, listing Backlog, Todo, In Progress, In Review, Done and Cancelled with their flow counts and Allow new work items toggles, In Progress expanded to show a transition to In Review by All with 2 conditions and a transition to Todo by Priya Shah and Alex Morgan (their PS and AM avatars)](/images/workflows-and-approvals/workflows/workflow-detail.webp#border)

## Where workflows live depends on your plan

Every plan builds workflows the same way, with the same states, flows, and conditions. What differs is **where** they are configured and **who** manages them. Find your setup below.

| Plan / setup                                                                                    | Where you configure workflows                                          | What you get                                                                                                                                                                                      |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Business**                                                                                    | Inside each project, under **Project Settings → Workflows**            | One **default workflow** per project that governs all work items in it.                                                                                                                           |
| **Enterprise Grid** (project-managed)                                                           | Inside each project, under **Project Settings → Workflows**            | Everything above, plus **approval flows**, **transition conditions**, and **multiple custom workflows** scoped to specific work item types.                                                       |
| **Enterprise Grid with [Workspace Governance](/workspace-administration/workspace-governance)** | Once for the whole workspace, under **Workspace Settings → Workflows** | Workflows are defined centrally by a workspace admin and applied to every project. Project admins no longer edit workflows inside a project; they choose from the workflows the workspace allows. |

**In short**

- If you're on **Business** or **Enterprise Grid without governance**, workflows live in **project settings**. Everything in [Set up workflows](#set-up-workflows) below is where you work.
- If your workspace has turned on **[Workspace Governance](/workspace-administration/workspace-governance)**, workflow management moves to the **workspace level**. You still build workflows the same way, but in workspace settings, and projects consume them within the limits you set. See [Workspace level workflows](#workspace-level-workflows).

:::warning Turning on governance moves workflows to the workspace
Enabling workspace governance is a one-way change that relocates workflow management from individual projects to the workspace. Existing project workflows are migrated up and preserved. Read [Workspace Governance](/workspace-administration/workspace-governance) before enabling it.
:::

## Set up workflows

The rest of this section describes how to build and run a workflow. It applies whether you manage workflows in **project settings** or in **workspace settings** (Enterprise Grid with governance) - the builder is identical. Where a step differs at the workspace level, it's called out inline.

### Turn on workflows

Head over to your [Project Settings](https://docs.plane.so/core-concepts/projects/overview#configure-project-settings) and select **Workflows** from the sidebar. Toggle **Enable workflows** on at the top of the page.

Once enabled, you'll see your project's default workflow listed with **Default** and **Active** badges. This workflow is active by default and governs all work items in the project.

![Workflows settings with Enable workflows turned on and a table of Default Workflow (Active, all states, all work item types) and Bug workflow (Active, 3 states, 1 work item type), with search, filter, sort by Date created and Add new workflow above it](/images/workflows-and-approvals/workflows/workflows-list.webp#border)

The workflows list includes a search bar to find workflows by name. You can also filter the list by status (Active or Inactive) and by work item type, and sort it by name, date created, or date modified in ascending or descending order.

::: warning **Enterprise Grid with governance**
There is no per-project **Enable workflows** toggle. Workflows are managed centrally under **Settings → Workflows** at the workspace level, and the workspace always has one default workflow. The list additionally shows how many **projects** and **work item types** use each workflow.
:::

### Define a workflow

Whether you're editing the default workflow or a type-specific one, the workflow detail page works the same way. It lists all the states included in the workflow and lets you add flows that control how work items move between them.

#### Add states

The default workflow includes all states configured in your project. When you create a new workflow, it starts empty. You choose which states to include by clicking **Add states** in the top-right corner of the "Define workflow" section. A panel lists all available project states grouped by category. Select the ones you need and click **Add selected**.

![Select states dialog with a search box and states grouped by category: In Review (Started) and Done (Completed) checked, Cancelled unchecked, with Cancel and Add selected](/images/workflows-and-approvals/workflows/select-states-dialog.webp#border)

::: warning **Enterprise Grid with governance**
The states you add come from the workspace's shared [states](/core-concepts/issues/states#where-to-configure-states) catalog, not a project-specific list.
:::

#### Allow new work items

Each state has an **Allow new work items** toggle on the right side. When this is on, team members can create work items directly in that state. Turn it off for states that should only be reached through progression.

#### Set a default state

Each state card has a three-dot menu with **Set as default**. The default state shows a **Default** badge and is where a new work item starts when the person creating it doesn't pick a state. Its **Allow new work items** toggle is on and locked, with the note "Default state lets all members create new work items. This can't be changed". Setting a state as default turns the toggle on for it. The menu item is greyed out on the state that is already the default.

#### Remove a state

To take a state out of a workflow, open its three-dot menu and click **Delete**. The menu has no **Delete** in the default workflow. What happens next depends on the state:

- **The state still has flows, or other states move to it.** A dialog titled **Action Required: Resolve Dependencies** says the state can't be removed while active dependencies exist and lists how many transitions and approvals are involved. Delete those flows first, then try again.
- **The state has no dependencies.** A dialog titled **Finalize State Removal** asks you to move the active work items to a destination state in the same workflow. Pick one under **Select destination state** and click **Migrate and remove state**. Plane moves the work items of this workflow's work item types that are in that state, then removes the state from the workflow. If the removed state was the workflow's default, the destination state becomes the default.

Removing a state from a workflow doesn't delete it from your project.

#### Add flows

Flows define the rules for moving a work item from one state to another. To add a flow, expand a state by clicking its arrow, then click **+ Add flow**. A panel appears on the right where you choose the flow type - **Transition** or **Approval** - then click **Next** to configure it.

You can add multiple flows to a single state, but they must all be the same type - either all transitions or all approvals.

To change a flow's type, pick the other type in the flow panel. Plane asks you to confirm in a dialog titled **Switch from "Transition" to "Approval"?** (or the reverse), with a **Switch to Approval** or **Switch to Transition** button. Switching removes the existing transition settings or approval review settings, depending on the type you are leaving.

##### Transition flows

A transition flow defines a permitted state change. When you add one, you configure four fields:

- **via** - shows **Transition** to indicate the flow type.
- **move to** - the destination state. Click to select from available project states on the right pane.
- **by** - who can make this transition. Defaults to **All**, meaning any project member. To restrict it, open the Members panel and select specific individuals.
- **with** - optional conditions that run before or after the transition. See [Transition conditions](#transition-conditions) below.

![Default Workflow with Todo expanded: its saved transition to In Progress and a new transition row via Transition, move to Cancelled, by All, with Conditions, next to the Configure panel with Flow set to Transition, States Cancelled, Members All, and Discard and Save and continue](/images/workflows-and-approvals/workflows/add-transition-flow.webp#border)

Click **Save** to confirm the flow, or **Discard** to cancel it.

##### Approval flows <Badge type="warning" text="Enterprise Grid" />

An approval flow adds a gate: the work item won't move forward until designated approvers accept or reject it. When you add one, you configure:

- **via** - shows "Approval" to indicate the flow type.
- **on approve, move to** - the state the item moves to when approved.
- **on reject, move to** - the state the item falls back to when rejected.
- **by** - who can approve or reject. Defaults to **All**, but you can restrict it to specific members.
- **with** - optional conditions that run before or after the approval decision. See [Transition conditions](#transition-conditions) below.

::: warning **Enterprise Grid with governance**
The members you pick under **by** are **workspace** members. At the project level they are the project's members.
:::

![The In Review state expanded to an approval flow: via Approval, on approve move to Done, on reject move to In Progress, approved by Priya Shah and Alex Morgan (their PS and AM avatars), with Conditions](/images/workflows-and-approvals/workflows/approval-flow.webp#border)

For example, you might add an approval flow on "Testing" so that moving to "Ready for Release" requires sign-off from a QA lead. If rejected, the item moves back to "In Development" for further work.

### Transition conditions <Badge type="warning" text="Enterprise Grid" />

Transition conditions let you attach custom logic to any transition or approval flow. A condition either runs a [Plane Runner](/automations/plane-runner) script or sends a webhook to an external service. Use them to validate whether a transition should proceed and to perform follow-up actions after it completes.

When you click the **Conditions** option in the "with" column of a flow, a panel opens on the right with two sections: **Pre validation** and **Post actions**. Each condition in a section has an **Action** field where you choose **Run Script** or **Send webhook**. You can mix both kinds in the same section.

<!-- HOLD: Send webhook and Run Script are each switched on separately in plane-ee (WORKFLOW_WEBHOOK_CONDITION; PLANE_RUNNER plus a healthy runner). Confirm which are available on Cloud and which plan includes Send webhook; the Action options only list the ones that are available to the workspace. -->

![Conditions panel with the Pre validation tab selected next to Post actions: Condition #1 runs the script Require an estimate before review with the variable minPoints set to 1, and an Add more button](/images/workflows-and-approvals/workflows/transition-conditions-panel.webp#border)

#### Pre-validation

Pre-validation scripts run **before** a transition happens. They verify that the work item is ready to move - for example, checking that all required fields are filled, that an estimate exists, or that a linked document has been approved.

If a pre-validation condition fails, the transition is blocked and the work item stays where it was. If all pre-validation conditions pass, the transition proceeds. What the person moving the work item sees depends on how the condition fails:

- A script that returns `{ success: false, message: "..." }` shows that message to the person, trimmed to 300 characters.
- A script that returns `{ success: false }` without a message, or that throws an error, still blocks the move, but the person sees the generic text "A workflow check stopped this move. Ask a project admin to check the workflow." The error is kept in the script's run history for admins.

You can chain multiple pre-validation conditions. They run in the numbered order shown (#1, #2, etc.), and all must pass for the transition to proceed. The first condition that fails stops the rest from running.

**To add a pre-validation script:**

1. In the Conditions panel, under **Pre validation**, click **+ Select script**.
2. Choose an existing Runner script of type "Workflow Transition" from the list.
3. Or click **New Script** to create one inline - the script editor opens with the type pre-set to "Workflow Transition" and a template showing the return rules:
   - `return { success: true }` - allow the transition.
   - `return { success: false, message: "Why it's blocked" }` - block the transition and show the message to the person moving the work item (up to 300 characters).
   - `throw new Error("reason")` - block the transition. The person sees the generic message, and the error is kept in the run history.
4. Click **Save and use** to save the script and attach it to the condition in one step.
5. Click **+ Add more** to chain additional pre-validation scripts.

#### Post actions

Post actions run **after** a transition completes successfully. They handle follow-up work - posting a Slack notification, creating a linked work item in another project, adding a comment, updating a custom property, or calling an external API.

Post actions don't block the transition (it has already happened). If a post-action script fails, the transition still stands, but the error is logged in the script's execution history.

**To add a post-action script:**

1. Under **Post actions**, click **+ Select script**.
2. Choose an existing Runner script or create one inline.
3. Click **+ Add more** to chain additional post-action scripts.

#### Send webhook conditions

A **Send webhook** condition posts the transition to a URL you control, in either section. Use it when the check or follow-up work lives in another system, so you don't need a Runner script.

**To add a Send webhook condition:**

1. Under **Pre validation** or **Post actions**, set **Action** to **Send webhook**. The choice is fixed once you save the condition.
2. Enter the **URL** that receives the request.
3. Optionally click **Add header** and fill in a **Key** and **Value** for each custom header. Plane rejects the header names `host`, `content-length`, `content-type`, `user-agent`, `x-plane-delivery`, `x-plane-event` and `x-plane-signature` with the message "'{header}' is a reserved header and cannot be used".
4. Click **Confirm**.

Plane generates a **Secret key** for the condition when you save it and shows it once, with a copy button. Store it before you leave, because afterwards it appears masked. To replace it, click **Regenerate key**. Use the key to verify the signature on each request.

**What Plane sends.** Plane sends a signed `POST` request with the event `workflow.transition`. The body holds the work item's fields (without its description) and a `transition` object with the transition `id`, the `from_state_id` and `to_state_id`, the `phase` and a timestamp. The headers, the `X-Plane-Signature` check and the delivery rules (one attempt, 30-second timeout, no retries) are the same as for the automation [Send webhook](/automations/custom-automations#send-webhook) action. Plane doesn't follow redirects, and blocks private network addresses unless your instance allows them.

**In Pre validation**, the transition proceeds only if your server answers with a `2xx` status. A `4xx` or `5xx` status, a timeout, a connection error or a condition that is missing its URL or secret blocks the move. To tell the person why, return a non-`2xx` status with a JSON body like this:

```json
{ "success": false, "message": "Link a design before moving this to In Review." }
```

Plane shows the `message` to the person moving the work item, trimmed to 300 characters. It reads only the first 1,024 characters of the response, so keep the body short. Any other response body, including a `message` without `"success": false`, gives the generic text "A workflow check stopped this move. Ask a project admin to check the workflow." A `2xx` response lets the move go ahead whatever the body says.

**In Post actions**, the request goes out after the transition completes. A failure doesn't undo the move.

Conditions don't run when work items change state through [bulk operations](/core-concepts/issues/bulk-ops).

#### Example: enforcing quality gates

A common pattern is combining pre-validation and post-actions on a single transition:

**Transition: "In Development" → "In Review"**

Pre-validation:

- Script #1: Verify the work item has at least one assignee and an estimate.
- Script #2: Verify all sub-work items are completed.

Post actions:

- Script #1: Post a message to Slack notifying the review channel.
- Script #2: Add a "Ready for Review" label to the work item.

If either pre-validation script fails, the developer sees a message and the work item stays in "In Development." The message is the reason your script returned, or the generic text if the script didn't return one. If both pass, the transition happens and the post-action scripts fire in sequence.

For details on writing Runner scripts, including the full SDK reference, available globals, and security model, see [Plane Runner](/automations/plane-runner).

### Activate the workflow

Once you've defined all the states and flows you need, open the three-dot menu on the workflow in the Workflows settings list and click **Enable**. The workflow's status changes to **Active**. Click **Disable** in the same menu at any time to pause enforcement without losing your configuration.

**Enable** stays greyed out until the workflow is ready, and the menu item says what is missing:

- "Add at least one state to enable this workflow."
- "Add at least one work item type to enable this workflow."
- "Add at least one state and work item type to enable this workflow."

The work item type requirement applies to every workflow except the default one, which covers all work item types. At the workspace level, a workflow needs at least one state. On a workspace workflow's own page, the same control is an **Active** switch next to the **History** button.

### Additional options

The three-dot menu on each workflow in the list has these options. You see only the ones you have permission to use.

- **Edit** - update the workflow's name, description, or assigned work item types. Not available for the default workflow.
- **Duplicate** - copy the workflow. See [Duplicate a workflow](#duplicate-a-workflow).
- **Enable** or **Disable** - turn the workflow on or off. See [Activate the workflow](#activate-the-workflow).
- **View change history** - see a log of all modifications made to the workflow, including who made each change and when.
- **Delete** - permanently remove the workflow. Not available for the default workflow. In project settings, work items previously governed by the workflow fall back to the default workflow. At the workspace level, Plane blocks the deletion while the workflow is in use. See [Workspace level workflows](#workspace-level-workflows).

The three-dot menu on a project workflow's own page has only **Edit** and **Duplicate**. Use the list for the other options.

### Duplicate a workflow

Duplicating is available wherever you can create more than one workflow, as described in [Create a custom workflow](#create-a-custom-workflow). It copies a workflow's states, flows, approvers and conditions into a new workflow, so you can start a variation without rebuilding it.

1. Open the three-dot menu on the workflow, in the list or on its page, and click **Duplicate**.
2. In the **Duplicate workflow** dialog, change the title. It starts as the original name with "(copy)" added, for example "Bug workflow (copy)". The title must be unique among the workflows in the same project, or in the workspace for workspace workflows, and can have up to 255 characters.
3. Edit the description if you want. In project settings, choose the work item types under **Select types**.
4. Click **Duplicate**.

A toast confirms "Workflow duplicated successfully." with a **View workflow** link to the new workflow.

The copy starts as **Disabled**. It isn't attached to any work item types, so work items keep following their current workflow until you [enable the copy](#activate-the-workflow). For a workspace workflow, the copy isn't used by any project or work item type until you attach it through [governance modes](#workspace-level-workflows). Change history and run history aren't copied.

<!-- HOLD: the code shows Duplicate only when multiple-workflow mode (MULTIPLE_WORKFLOWS) is on and does not name a plan for it. Confirm the plan before adding a badge. -->

## Create a custom workflow <Badge type="warning" text="Enterprise Grid" />

A custom workflow lets you define separate rules for different kinds of work. For example, you might want bug fixes to go through a stricter approval process than feature work, or you might want improvements to skip certain states entirely. When a work item matches a type-specific workflow, that workflow takes precedence over the default.

To create one:

1. On the Workflows settings page, click **Add new workflow**.

2. Give the workflow a unique name and an optional description.

3. Under **Select types**, choose one or more work item types that this workflow will govern.

   ![Create new workflow dialog with the title Story workflow, the description Stories need a product review before they ship, and Story chosen under Select types, with Cancel and Create](/images/workflows-and-approvals/workflows/create-workflow-dialog.webp#border)

4. Click **Create**.

You'll land on the workflow detail page, where you can [define its states and flows](#define-a-workflow).

::: warning **Enterprise Grid with governance**
The workflow name must be unique across the workspace, and you attach workflows to work item types through **governance modes** rather than a simple type assignment. See [Workspace level workflows](#workspace-level-workflows).
:::

## How workflows work

Once a workflow is active, work items in the project follow its rules:

**State creation restrictions**  
Items can only be created in states where **Allow new work items** is enabled. If a member tries to create a work item in a restricted state, they won't be able to.

**Transition enforcement**  
Members can only move items along the transitions you've defined. If someone tries to make a state change that isn't permitted, they'll see a blocker message explaining why.

<Clip src="/images/workflows-and-approvals/workflows/workflow-blocked-move.mp4" poster="/images/workflows-and-approvals/workflows/workflow-blocked-move.poster.webp" alt="The Release notes page for 4.2 card is dragged from Todo across In Progress onto the In Review column, which shows This work item cannot be moved from Todo to In Review, and the card goes back to Todo when it's dropped" />

**Approval gates**  
When a work item reaches a state with an approval flow, it enters a pending state. Approvers see **Approve** and **Reject** buttons at the top of the work item detail view. The item moves to the appropriate destination based on the approver's decision.

![Side peek of WEB-3 Audit log export to CSV in In Review, with Approve and Reject buttons at the top next to the votes, subscribers and Unsubscribe, and its priority, assignees and dates below the title](/images/workflows-and-approvals/workflows/approval-pending-peek.webp#border)

**Workflow precedence**  
If a work item's type matches a type-specific workflow, that workflow's rules apply instead of the default. For example, if you have a type-specific workflow for bugs, any bug in the project follows that workflow's transition and approval rules. All other work item types continue to follow the default workflow.

## Workspace level workflows <Badge type="warning" text="Enterprise Grid" />

On **Enterprise Grid with [Workspace Governance](/workspace-administration/workspace-governance)** enabled, workflows are managed once for the entire workspace instead of project by project. A workspace admin builds a shared catalog of workflows under **Settings → Workflows**, and every project uses workflows from that catalog. Project admins no longer create or edit workflows inside a project; they choose from what the workspace allows.

You build these workspace workflows exactly as described in [Set up workflows](#set-up-workflows) above. This section covers only what's different at the workspace level: the shared catalog, the default workflow, and how projects consume workflows.

### The shared catalog and default workflow

- All workflows live in one workspace-level catalog. Each is listed with its status (Active or Disabled), its states, and how many projects and work item types use it.
- The workspace has exactly **one default workflow**. It is the fallback for any project and work item type not bound to a more specific workflow, and it **cannot be deleted**.
- Workflow names must be **unique across the workspace**.
- A workflow can't be deleted while a work item type or project still uses it. When you click **Delete** on one, Plane shows **Unable to delete this workflow** with a message such as "This workflow is used in 2 work item types across 3 projects. Remove it from all work item types and projects before deleting." Click **Got it**, remove the workflow from those types and projects, then delete it. If nothing uses it, Plane asks you to confirm in a **Delete this workflow?** dialog.

### How projects use a shared workflow

You control how much freedom each project has to pick its own workflow, set **per work item type** using a **governance mode**:

| Mode            | What a project admin can do                                               |
| --------------- | ------------------------------------------------------------------------- |
| **Any**         | Choose any active workspace workflow for that work item type.             |
| **Constrained** | Choose only from an **allowlist** of workflows you approve for that type. |
| **Required**    | No choice. One workflow is mandated, and every project uses it.           |

**Pins** - in **Any** or **Constrained** mode, you can **pin** a specific project to a specific workflow. This forces that one project's choice while leaving other projects free. Pins are unavailable in Required mode, and are removed automatically if a type is later switched to Required.

**Effective workflow resolution** - for any project and work item type, the workflow that actually applies resolves in this order:

1. The **required** workflow, if the type's mode is Required.
2. The project's **pin**, if one exists.
3. The project's own **choice**, if set.
4. Otherwise, the **workspace default workflow**.

The effective workflow determines the starting states, which states allow creation, and the allowed transitions for work items of that type in that project.

:::warning Switching a workflow can move work items
When a project's effective workflow changes - for example, because a type is set to Required - work items whose current state is not part of the new workflow are moved to a fallback state. Always review the preview before confirming a workflow change.
:::

These controls are configured on the work item type. For the full details, see [Work item types](/work-items/workspace-work-item-types) and [Workspace governance](/workspace-administration/workspace-governance#how-projects-use-shared-workflows).

### What project admins see

From a project's work item type settings, a project admin sees, per type: whether the type is free to choose, **constrained** to an allowlist, **mandated** (required), or **pinned**; the current effective workflow and any workflows they may pick; and a **preview** of how existing work items would be remapped if they switch, before applying the change.

If a project admin tries to change a workflow they are not allowed to change, they get an error explaining that the workflow is mandated by the workspace, assigned by the workspace (pinned), or outside the allowed list.
