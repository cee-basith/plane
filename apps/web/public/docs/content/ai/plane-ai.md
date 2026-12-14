---
title: AI powered assistant for project management
description: Plane AI is your intelligent assistant for finding project data, analyzing work items, and managing tasks using natural language.
---

# Plane AI <Badge type="info" text="Pro" />

> [!CAUTION] Self-hosted Plane instances (Commercial Edition)
> If you're running a self-hosted instance of Plane, you'll need to first configure Plane AI services to get it working. Follow this [setup guide](https://developers.plane.so/self-hosting/govern/plane-ai) first to use Plane AI.

Plane AI is a built-in AI layer embedded throughout the product. It is not a generic chatbot bolted on to the side. It understands your workspace: your projects, work items, cycles, modules, pages, and members. It can answer questions about your work, create and update work items, generate charts from workspace data, draft and edit page content in real time, find duplicate work items, suggest labels, and filter work items using plain English.

![Plane AI full-page chat in Build mode: a request to split MOB-58 into two sub-work items for Jonas Weber, two work item action cards, and Awaiting response with a Confirm button; the sidebar lists Skills, Usage, Analytics, Memory, agents and recent chats](/images/ai/plane-ai/plane-ai-build-chat.webp#border)

Plane AI understands your workspace - work items, projects, cycles, modules, members, pages, comments, and more. When you ask something or give it a task, it draws from your actual data, not generic knowledge. It can also search the web and connect to external tools like GitHub, Posthog and Granola through MCP connectors.

## Enable Plane AI for a workspace

1. Go to **Workspace Settings → Plane AI**.
2. Toggle on **Turn on AI for this workspace**.

![Plane AI workspace settings with Turn on AI for this workspace, Enable agents and Enable memory for this workspace on and Enable applets off](/images/ai/plane-ai/plane-ai-settings.webp#border)

Once enabled, Plane AI features become available to workspace members based on which capabilities your plan and server configuration include. Guest users cannot access any Plane AI features.

## Open Plane AI

Click the **AI Assistant** in the top navigation to open the chat panel. It slides in on the right side of the screen. Drag the left edge to resize it.

![Plane AI chat panel with new chat, history and more icons in its header, four suggested prompts, and the input with a Mobile App context pill, the Build mode icon and the model picker](/images/ai/plane-ai/plane-ai-sidecar.webp#border)

To use the full-page view, click the **AI** button on the siderail. The full-page view shows your conversation history in a left sidebar alongside the active chat.

### Chat with an agent instead of Plane AI

When [AI agents](/ai/agents/overview) are turned on for your workspace, the chat header shows an agent selector. It reads **Plane AI** until you pick something else. Click it, type in the search box to find an agent by name, and choose **Plane AI** or any active agent. Choosing one starts a new chat with that choice.

In the full-page view, an **Agent details** button appears at the right of the header while an agent is selected. It opens that agent's page.

<!-- SCREENSHOT NEEDED: The Plane AI full-page chat header with the agent selector open, showing the Search box, the Plane AI row and two agents, and the Agent details button at the right of the header -->

With an agent selected, the **Suggestions** tiles show that agent's own prompts instead of the ones Plane AI offers for the workspace. Plane AI writes an agent's prompts from its instructions and the resources it can use, and writes them again when you change either.

## Choose a mode

Every conversation runs in one of three modes. Switch modes from the dropdown in the chat input before sending your message.

![Mode menu open from Build in a new Plane AI chat, listing Ask, Build (checked) and Autopilot](/images/ai/plane-ai/chat-mode-menu.webp#border)

The three modes reflect a deliberate safety model. Project management data is consequential - moving the wrong work items into the wrong sprint, bulk-reassigning work to the wrong person, or archiving things that shouldn't be archived are mistakes that are annoying to undo and visible to everyone. The modes give you control over how much autonomy Plane AI has, depending on how certain you are of what you want.

### Ask

Ask is for questions and information retrieval. Plane AI searches your workspace and answers in natural language. It does not create or modify anything - it only reads.

Use Ask when you want to understand something: "What's blocking the login flow?", "Which high-priority issues are unassigned?", "Summarize what shipped this week in the backend project."

### Build

Build is for creating and updating things. Plane AI plans a set of actions, shows them to you as action cards before executing anything, and waits for your confirmation. Nothing in your workspace changes until you confirm each action. You can edit or cancel individual actions before confirming.

The review step exists because AI can misread intent, especially on bulk or destructive operations. Showing you the plan before executing means you can catch misunderstandings before they become real changes. This is particularly important for prompts like "close everything from last sprint" or "reassign all of Alice's issues" where the blast radius of a wrong interpretation is large.

Use Build when you want to create work items, update statuses, assign members, move work into cycles or modules, log time, or make bulk changes - with full review before anything happens.

### Autopilot

Autopilot works like Build but skips the review step. Actions execute immediately when Plane AI finishes planning. You see a record of what was done after the fact.

Autopilot makes sense when the task is narrow, the instructions are precise, and the consequence of a small error is low. For open-ended or high-impact tasks, Build is safer.

Use Autopilot for clearly scoped, unambiguous tasks. Be specific - vague prompts can produce unexpected results with no review step to catch them.

## Ask questions about your workspace

In Ask mode - and as the retrieval step in Build and Autopilot - Plane AI has access to the following data:

- Work items and all their properties: state, assignees, labels, priority, type, dates, descriptions, comments, history
- Projects, cycles, modules, views, teamspaces, and initiatives
- Pages and their full content
- Members and their workspace roles and assignments
- Plane's own documentation (for help questions)
- The web, when web search is enabled

You can ask broad or narrow questions:

- "Which issues are In Progress but have no assignee?"
- "What's blocking the API migration project?"
- "Who is working on the most issues right now?"
- "Summarize the onboarding module"
- "Are there any overdue cycles?"

### Suggestion tiles

When you open a new chat, a **Suggestions** section appears in the conversation area with a list of prompt ideas. These are fetched from Plane AI based on the current context - the active mode, the workspace, and which project or entity you're focused on. When you have an [agent selected](#chat-with-an-agent-instead-of-plane-ai), they are that agent's prompts instead. Click any suggestion to send it as your first message. All suggestions are disabled while Plane AI is generating a response.

### Thinking panel

As Plane AI works through a complex question, it shows a **Thinking...** panel above the answer. This is its internal reasoning - how it's planning the retrieval, what it's considering, and how it's arriving at its answer. You can expand or collapse it. The final user-facing answer appears below it.

The thinking panel is separated from the answer deliberately. For most questions you only care about the result, so it collapses by default and stays out of the way. But when an answer surprises you or seems wrong, the thinking panel lets you see exactly what the AI was doing - which tools it called, what data it found, and how it reasoned to that conclusion. This makes it easier to understand whether the problem was a bad query, missing data, or an AI error.

### Focus the AI on a project or workspace

Use the context selector (the **@ Add context** button in the chat input) to set the scope Plane AI searches. Select a specific project to keep answers focused, or select the whole workspace for cross-project questions. The active context appears as a pill in the input field. You can also turn off workspace context entirely for general questions - Plane AI answers faster when it's not searching your data.

When workspace context is on, every query goes through a retrieval phase - Plane AI searches work items, pages, and other entities before forming an answer. That retrieval takes time and adds to the response latency. For questions that don't need Plane data ("Help me write a decision document structure"), turning context off routes directly to the language model and responds noticeably faster.

### Enable web search

The **Globe** icon in the chat input footer toggles web search on and off. When web search is on, the icon is highlighted and the tooltip reads **"Disable web search"**. When off, the icon is dimmed and reads **"Enable web search"**. If the currently active model doesn't support web search, the icon shows as **GlobeOff**, is grayed out and non-interactive, and the tooltip reads **"Web search is not available for this model"**.

Web search is available for the OpenAI, Anthropic, xAI (Grok), and Meta (Muse Spark) models. It is not available for the open models in the model list, such as GLM, Kimi, and DeepSeek, or for custom or self-hosted models.

Web search is a provider-level capability, not something Plane AI adds on top. Plane AI uses the search tool that OpenAI, Anthropic, xAI, and Meta each run on their own side. The open models and custom self-hosted models have no such tool. A custom self-hosted model, a Llama instance running on your infrastructure for example, has no mechanism to make live web requests. Routing web queries through a proxy would require building that infrastructure separately, which is outside the scope of the integration.

### @Mentions for specific context

You can pull specific items into the AI's context by mentioning them in your message. Plane AI resolves the mention in real time and includes the current state of the item in the query. Supported entity types:

- Work items
- Projects
- Cycles
- Modules
- Pages
- States
- Issue views
- Teamspaces
- Initiatives

Example: "Can you summarize the current status of @PROJ-123 and who is assigned?"

Plane AI always fetches fresh data for mentions - not cached.

Fetching fresh is an intentional choice. Because Plane data changes constantly - someone closes an issue, a sprint gets updated, an assignee changes - a cached snapshot would frequently be stale. Fresh fetching means the AI's answer reflects the actual current state of your workspace at the moment you ask.

### Clarification requests

If your query is ambiguous or missing a required detail, Plane AI will ask for clarification rather than guessing. It shows candidate interpretations and lets you select the one you meant. The query then re-runs with that clarification applied.

Clarification is especially important in Build and Autopilot modes. Guessing wrong on a retrieval question costs you a bad answer; guessing wrong on an action can mean creating or changing the wrong things at scale. Asking before acting is the more conservative choice when the cost of a wrong interpretation is high.

## Charts and data visualization

Plane AI can generate charts directly in the chat window from your workspace data. When you ask a question that's best answered visually, it produces the chart inline in the response.

Four chart types are available:

### Bar chart

Shows counts or values across categories. Useful for: work item counts by state, workload by assignee, issues by priority.

Example prompt: "Show me how many open issues each team member has."

![Plane AI answer with a bar chart of open work items in Sprint 21 by assignee: Maya and Alex 3 each, Jonas, Ethan and Daniel 2, Aisha and Sara 1](/images/ai/plane-ai/chat-bar-chart.webp#border)

### Pie chart

Shows proportional breakdowns. Useful for: priority distribution, state composition, work item type split. Zero-value segments are automatically excluded.

Example prompt: "What's the breakdown of issue priorities in the backend project?"

### Line chart

Shows trends over time, with support for multiple series, fill areas, dashed lines, and data point markers. Useful for: burndown charts, velocity trends, daily or weekly completion rates.

Example prompt: "Show me the burndown for the current cycle."

### Stacked bar chart

Shows values broken down by a second dimension. Useful for: states by assignee, priorities by module, issue types per sprint.

Example prompt: "Show me work items by state for each assignee."

Charts render with tooltips and responsive sizing. You can ask follow-up questions about a chart - for example, "Now break that down by priority" - and Plane AI will generate a new chart.

## Cycle metrics and analytics

When asking about a cycle, Plane AI can retrieve detailed faceted metrics rather than just a summary. You can ask for any combination of:

- **Summary**: Total completed vs. open work items
- **Scope changes**: How many items were added or removed from the cycle
- **By state**: Breakdown of work items by state
- **By assignee**: Breakdown by team member
- **By priority**: Breakdown by priority level
- **Burndown**: Daily progress over the cycle duration
- **Work item list**: The actual issues in the cycle with their current states

Example prompts: "Show me the burndown for Sprint 14", "How has the scope of the current cycle changed?", "Break down the active cycle's issues by assignee."

## Create and update things (Build and Autopilot)

In Build and Autopilot mode, Plane AI can take a wide range of actions across your workspace. Describe what you want in natural language - it handles the translation to specific operations.

### What Plane AI can create and update

**Work items**

- Create new work items with any combination of: title, description, state, priority, assignees, labels, type, start date, due date, estimate, parent (creates a sub-issue), cycle, module
- Update any property on existing work items
- Assign or unassign members
- Add or remove labels
- Archive or unarchive work items
- Add comments
- Log time worked (worklogs)
- Create relationships between work items: duplicate, related, blocking, blocked by, and more
- Apply custom properties
- Create sub-work items under any existing work item

**Cycles**

- Create cycles with name, dates, and description
- Add work items to a cycle or remove them

**Modules**

- Create modules
- Add work items to a module or remove them

**Pages**

- Create new pages in any project

**Labels**

- Create new labels and apply them to work items

**States**

- Define new workflow states

**Estimates**

- Create story point scales and sizing systems

**Intake**

- Manage items in the intake queue

**Stickies**

- Create quick notes

**Initiatives**

- Organize work by initiative

**Teamspaces**

- Create team groupings

### How Build mode works

1. Describe what you want: "Create three sub-work items under PROJ-45 for the auth redesign - one for the login screen, one for token refresh logic, and one for session expiry handling."
2. Plane AI plans the actions and shows them as action cards. Each card shows the action type, key details, and what will be created or changed.
3. Review the plan. Edit individual cards if something looks wrong.
4. Click **Confirm** to execute.

Nothing changes in your workspace until you confirm. You can let some actions execute and cancel others.

After execution, a summary shows which actions succeeded, which failed (with reasons), and links to each created or updated item.

### Tips for better results

- Reference specific items: use project names, issue identifiers, member names, or cycle names.
- Describe the outcome, not the steps: "Move all unstarted issues past their due date into next sprint" works better than step-by-step instructions.
- For bulk operations, state the scope clearly: "In the mobile project, assign all unassigned high-priority issues to @alice."
- If Plane AI asks a clarification question, answer it - it needs the missing detail to proceed safely.

## Keyboard shortcuts

While the chat is on screen, three shortcuts change the mode or start a chat without the mouse. Press them with focus outside any text field, such as the chat input, a search box, or the page editor:

| Shortcut  | What it does                                                                                                        |
| --------- | ------------------------------------------------------------------------------------------------------------------- |
| `Shift+A` | Switches the chat to Ask mode                                                                                       |
| `Shift+B` | Switches the chat to Build mode                                                                                     |
| `Shift+N` | Starts a new chat. In the full-page view it opens a new chat page. In the side panel it starts a new chat in place. |

After you press one, the cursor moves to the chat input. The shortcuts do nothing while you hold `Ctrl`, `Cmd`, or `Alt`, or hold the keys down so they repeat. There is no shortcut for Autopilot. For the shortcuts that work across Plane, see [Keyboard shortcuts](/support/keyboard-shortcuts).

## Voice input

Click the microphone button in the chat input to start recording. A waveform animation shows that audio is being captured in real time. While you record, an **X** button and a checkmark button replace the microphone. Click the **X** to cancel and discard the recording. Click the checkmark to stop recording. Plane AI then shows **Transcribing audio...** and adds the transcribed text to the input. It doesn't send the message, so you can edit the text before you submit it.

Plane AI requests browser microphone permission on first use. If you see an error, check that your browser has microphone access enabled for the site.

Voice input is available when your workspace admin has enabled it and a transcription API key is configured.

## Attach files

Click the **+** button in the chat input and choose **Add files or photos**, or drag files directly into the chat window. You can also paste an image from your clipboard into the chat input. Files appear as previews in the input before you send. Plane AI reads the content and uses it as context for your message - useful for pasting in a spec, a design brief, or any external document you want it to reason over.

You can attach PNG, GIF, JPEG, and WebP images, plus PDF, Markdown (`.md` and `.markdown`), and CSV files. Each file has to stay within your workspace's file size limit. Plane AI rejects a file of another type or over the limit and shows an error notification.

For self-hosted Plane instances, file uploads require storage to be configured. If the button does not appear, file uploads have not been enabled on your workspace.

## Switch models mid-conversation

Use the model picker in the chat input to switch between available LLM models at any point in a conversation. The selected model applies to all subsequent messages in that conversation.

## MCP connectors

MCP (Model Context Protocol) connectors extend Plane AI with access to external tools and services. When connectors are active, Plane AI can pull data from and take actions in those systems as part of its response - without leaving Plane.

Connectors are only available in Build and Autopilot modes.

This restriction matches the purpose of each mode. Ask mode is read-only by design - adding action-capable connectors to it would break that guarantee. MCP connectors are fundamentally about doing things: creating a GitHub issue, querying a customer record. Those are actions, not lookups, and they belong in the modes that are designed for action with the appropriate level of oversight.

See [MCP connectors](/ai/mcp-connectors) for the full list of available connectors, how to connect them, and how authentication works.

To drive Plane from an external AI tool instead, use the [MCP server](/ai/mcp-server).

## AI agents

Beyond the chat, Plane AI can run as configured **agents**: assistants with their own identity, instructions, and triggers that act on your work without being asked each time. They can triage new work items, post scheduled summaries, or respond when someone mentions them. See [AI agents](/ai/agents/overview) to set one up.

## Memory

Plane AI can remember your preferences and the context of your projects, workspace, and agents from one conversation to the next. A workspace admin turns it on under **Workspace settings → Plane AI**. See [Memory](/ai/memory) for what it keeps, who can see it, and how to edit it.

## Plane AI in pages

Plane AI has a separate, deep integration inside the page editor. These features are distinct from the AI chat - they work directly within the editing surface.

### The AI prompt input <Badge type="tip" text="Business" />

The page editor includes an AI Assistant at the top of the page. Type a free-form instruction describing what you want done to the page - for example:

- "Write an executive summary at the top"
- "Add a risks section after the Timeline section"
- "Rewrite the introduction to be more concise"
- "Draft three acceptance criteria for the feature described above"

Plane AI streams its response directly into the editor as it generates. You see the content appear in real time. The input shows a **Thinking...** state while the AI plans, then a **Persisting...** state as it writes the content.

### Inline suggestions - accept or reject per block

As Plane AI writes content into the page, each generated segment appears as a **proposal** - highlighted text that has not yet been committed. A floating control panel appears at the bottom of the editor showing how many proposals are pending (for example, "2 / 5").

You can:

- **Accept** the current proposal - commits it to the page
- **Reject** the current proposal - removes it without changing the page
- **Navigate** between proposals with arrow controls
- **Accept all** proposals at once
- **Reject all** proposals at once

Keyboard shortcuts: **Cmd+Opt+Enter** to accept, **Cmd+Opt+Backspace** to reject, **Cmd+Opt+Up/Down** to navigate.

This means Plane AI can propose changes to multiple sections simultaneously and you decide block by block what gets committed. Changes you reject leave the original text untouched.

The per-block proposal model is intentional. When you give Plane AI a broad instruction - "add an executive summary, a risks section, and a glossary" - it may generate all three at once. Without per-block control, you'd be forced to accept or reject the entire output. The proposal model lets you keep the summary, reject the risks section draft, and accept the glossary without manually editing anything. You're reviewing AI output the same way you'd review a colleague's tracked changes in a document.

### Editing selected text with AI

Select any text in the page editor to open the AI editing menu. The following actions are available:

| Action         | What it does                                        |
| -------------- | --------------------------------------------------- |
| **Paraphrase** | Rewords the selected text while keeping the meaning |
| **Simplify**   | Makes the text easier to read                       |
| **Elaborate**  | Expands the selected text with more detail          |
| **Summarize**  | Condenses the selected text to key points           |
| **Get title**  | Generates a title based on the selected content     |

After Plane AI generates a result, you can:

- **Replace selection** - swaps the original text with the AI output
- **Add to next line** - inserts the output below the selection (keyboard shortcut: Cmd+Enter)
- **Regenerate** - runs the action again for a different result

Before regenerating, you can set a **tone**: **Default**, **Professional**, or **Casual**. The tone affects the style of the next generation.

### AI blocks <Badge type="tip" text="Business" />

AI blocks are purpose-built content blocks you insert into a page and ask Plane AI to fill. Insert one via a slash command or the page block menu, then type your prompt inside the block - for example, "Draft a sprint retrospective template" or "Write a three-column comparison of these approaches." Plane AI generates the content directly in the block.

Once content is generated, you can revise it - ask Plane AI to elaborate or shorten it - or regenerate it entirely.

AI blocks are useful for generating first drafts, structured templates, or any section where you want to start from AI-generated content rather than a blank slate.

### Page summary

Open any page and look for the **AI summary** block at the top of the content area. If no summary exists, generate one. The summary appears in a highlighted block.

![AI summary block above the Onboarding redesign spec title with a three-sentence summary, regenerate and close icons, and Powered by Plane AI; the AI summary button is in the editor toolbar](/images/ai/plane-ai/page-summary-block.webp#border)

Controls on the summary block:

- **Regenerate** - refreshes the summary from the current page content
- **Delete** - removes the summary block from the page

If the page has been edited since the summary was generated, a **stale indicator** appears telling you the summary may be out of date.

## AI in the work item editor

Plane AI helps you write a work item's description directly inside the work item modal, without going to the chat.

### Draft a description with AI

When Plane AI is on for your workspace and you have chosen a project in the work item modal, an **AI** button (sparkle icon) appears at the bottom right of the description field. Click it to open a prompt box over the description:

1. Type what you want in the box, which shows "Ask AI anything..." until you type. For example, describe the problem and ask for a description with steps to reproduce. The prompt box doesn't read the title or the description you already wrote, so include the details Plane AI needs.
2. Press **Enter**, or click **Generate response**. Press Shift+Enter for a new line. The box shows **Generating** while Plane AI works.
3. Read the result, which replaces the prompt box. Click **Use this** to insert it into the description at your cursor. Click **Regenerate** to run the same prompt again. Click **Discard** to close the box without changing the description.

Pressing **Esc** inside the box also closes it.

Under the prompt box, a note says: _"By using this feature, you consent to sharing the message with a third-party service."_

If you click **Generate response** with an empty prompt, you see _"Enter a prompt to generate a description."_ If Plane AI returns nothing, you see _"Couldn't generate a response from this prompt. Add more detail and try again."_

## Duplicate detection

When you create a work item, Plane AI automatically checks whether similar issues already exist in your workspace. If it finds likely matches, a panel appears before the issue is saved.

![Create work item dialog with the Duplicate work items panel beside it listing MOB-35 Deep links from notifications open the wrong screen and MOB-37 Notification badge count out of sync](/images/ai/plane-ai/duplicate-detection-panel.webp#border)

The panel shows up to five potential duplicates, each with the issue ID, title, and a brief excerpt. You can:

- **Select the issues that are duplicates** and click **Mark as duplicate** - this links them as duplicates.
- **Discard** - dismisses the panel if none are actual duplicates (this also sends feedback to improve future predictions).

Duplicate detection is proactive - you don't trigger it manually. It runs every time a work item is created.

Duplicate detection runs at creation time because that's when it matters most. Once an issue is saved and work begins on it - someone assigns themselves, leaves a comment, adds it to a sprint - merging or closing it becomes disruptive. Catching the duplicate before it's saved costs nothing; catching it a week later costs everyone's attention. The proactive check is what makes it useful rather than just a search you have to remember to do.

Plane AI detects similarity through vector search, not keyword matching. It converts the work item title and description into a mathematical representation and finds existing items whose representation is mathematically close. This means it can find "fix login timeout after inactivity" as a potential duplicate of "session expires too quickly on the web app" even though they share no words in common.

## Label prediction

When you create or edit a work item, Plane AI automatically suggests labels based on the title and description as you type. After a short pause (about 1.5 seconds), a suggestion strip appears at the top of the work item form with a gradient background and a shimmer animation while loading. It shows the header **"AI suggestion for label"** followed by one chip per suggested label. A chip for a label that already exists shows that label's color. A chip for a name that doesn't exist yet shows a **+** icon.

![Create work item dialog for Push notifications arrive late on Android 14 with the AI suggestion for label strip offering Android, Bug and Performance and Apply all](/images/ai/plane-ai/label-suggestions-strip.webp#border)

- Click a chip for an existing label to apply just that label.
- Click a chip with a **+** icon to create the label with a random color and apply it to the work item.
- If the strip shows more than one chip, an **Apply all** button appears at the end. It applies every existing label and creates and applies every new one.

A chip disappears once its label is applied.

Label prediction is fully automatic - there is no button to trigger it. If you don't want a suggestion, ignore the strip and pick labels manually as you normally would.

Plane AI proposes new label names only if you have permission to create labels. Without it, you see suggestions for existing labels only. A new label goes where your workspace keeps its labels: in the project, or at the workspace level when [workspace governance](/workspace-administration/workspace-governance) is on.

The 1.5-second delay before predictions appear is deliberate. Triggering on every keystroke would generate predictions while you're still mid-sentence, producing irrelevant suggestions and wasting API calls. The debounce waits until you've paused - a signal that you've finished a thought - before asking the model for suggestions. The result is predictions that are based on something close to your final title and description, not a fragment of them.

## Convert a response to a page

Any Plane AI response can be saved as a Plane page. Under each answer is a row of icon buttons. Hover the page icon to see its tooltip, **Convert to page**, and click it. A **Save page in** dialog opens with two choices:

- **Wiki** - "Available across your workspace."
- **Project pages** - "Save this page to a specific project." Pick the project from the list, which shows only projects where you can create pages.

Click **Save**. A "Page saved successfully." notification appears with **View page** and **Copy link**. Use this to save summaries, generated plans, research answers, or any AI output you want to keep and share.

## Rewrite a response

If you're not satisfied with an answer, click the **Rewrite** icon in the row under the latest message. Plane AI runs the same query again and produces a new response. Only the latest answer has this button. The same row also has **Copy to clipboard**, **Good response**, and **Bad response**.

## Edit a message you sent

You can change a message you already sent and ask Plane AI again.

1. Hover over your message in the chat, or tab to it. The **Edit message** pencil appears next to the copy button.
2. Click the pencil. Your message turns into an editor with the original text. Mentions and skills work the way they do in the chat input.
3. Change the text and click **Update**. Click **Cancel**, or press `Esc`, to keep the original.

**Update** stays disabled until the text is not empty and differs from the original.

Plane AI answers the edited text as a new turn in the same place. Your original message and every message after it no longer appear in the conversation. Files attached to the original message stay attached to the edited one.

The pencil is not available while Plane AI is answering. If the edit fails before the answer starts, your earlier messages come back and the editor reopens with your text. When Plane AI gives a reason, it shows in a **Couldn't update your message** notification.

## Give feedback

Each AI response has **thumbs up** and **thumbs down** buttons. Thumbs up records positive feedback with no prompt. Thumbs down opens a dialog where you can add a note describing what went wrong. Both types of feedback are tracked and used to improve Plane AI over time.

## Manage conversations

### History

All conversations are saved. Access them from the left panel in the full-page view. Conversations are listed with their auto-generated titles and timestamps. Click any conversation to continue it. Use **Load More** to page through older conversations.

### Add to favorites

Favorite conversations you want to keep easy to find. Hover a conversation, click the **more actions** (three dots) button, and choose **Add to favorites**. Favorite conversations appear in the **Favorites** section above your recent chats. To remove one, open the same menu and choose **Remove from favorites**.

### Search

Use the search input in the conversation sidebar to filter conversations by title.

### Rename

Conversations are auto-titled from your first exchange. To rename, open the conversation options and select **Rename**.

### Delete

Open the conversation options and select **Delete**. Deleted conversations cannot be recovered.

## Models

Plane AI gives you a choice of models from OpenAI, Anthropic, xAI, Meta, and open models hosted by Baseten. You pick the model for your conversation; Plane AI handles everything else internally.

### Select a model

The model picker sits in the toolbar of the chat input. It shows the provider's icon and the name of the current model. Click it to open a list headed **Select a model**, and click a model to switch. The open models appear in a second group, **Open models (US-provider hosted)**. The picker doesn't appear when only one model is available. The selected model applies to all subsequent messages in the current conversation - earlier messages stay as they were.

You can switch models at any point mid-conversation.

### Available models

<!-- HOLD: Which of these models are on for Plane Cloud is not visible in plane-ee: each one appears only when its provider's API key is set, and the model a new chat starts on depends on the backend and its configuration. Confirm the Cloud list and the default. -->

| Model                   | Provider    | Context window | Web search |
| ----------------------- | ----------- | -------------- | ---------- |
| **GPT-6.1 Sol**         | OpenAI      | 1.05M tokens   | Yes        |
| **GPT-6 Luna**          | OpenAI      | 1.05M tokens   | Yes        |
| **GPT-5.6 Terra**       | OpenAI      | 1.05M tokens   | Yes        |
| **Claude Sonnet 5.5**   | Anthropic   | 1M tokens      | Yes        |
| **Claude Sonnet 4.6**   | Anthropic   | 200k tokens    | Yes        |
| **Grok 4.6**            | xAI         | 500k tokens    | Yes        |
| **Muse Spark 1.3**      | Meta        | 1.05M tokens   | Yes        |
| **DeepSeek V4.1 Flash** | DeepSeek    | 1.05M tokens   | No         |
| **GLM 5.3**             | Zhipu AI    | 200k tokens    | No         |
| **GLM 5.3 Flash**       | Zhipu AI    | 1.05M tokens   | No         |
| **Kimi K3**             | Moonshot AI | 1.05M tokens   | No         |

DeepSeek, GLM, and Kimi are open models hosted by Baseten, so they are the ones in the **Open models (US-provider hosted)** group. A model appears in the picker only when your instance has the API key for its provider, so you may see fewer models than this list.

### Choosing between models

The models differ in how they reason and write, not just in benchmark scores. The GPT models tend to be more structured and direct; Claude Sonnet tends to be more nuanced and conversational. Neither is universally better. If a response isn't landing the way you want, switching models and regenerating is the fastest way to get a different perspective.

Context windows range from 200k tokens (Claude Sonnet 4.6 and GLM 5.3) to about 1.05 million tokens. A larger window matters when you're working with very long pages, large work item lists, or extended conversations where Plane AI needs to hold a lot in view at once.

Both Claude models support Anthropic's prompt caching. Every Plane AI request carries a substantial system prompt - workspace context, tool definitions, conversation history. Processing this from scratch on every request adds latency. Prompt caching lets Anthropic reuse the processed version of the stable parts of that prompt across requests in the same session, producing faster responses on long conversations without any action needed from you. Caching is session-scoped and ephemeral - nothing is stored between sessions.

### How Plane AI uses models internally

The model you select handles your main conversation. Separately, Plane AI routes background tasks - generating chat titles, running duplicate detection, translating natural language to filter queries, handling intermediate reasoning steps - to smaller, faster models that don't need frontier-level capability. These internal tasks are invisible to you and are not affected by your model selection.

This is why operations like title generation and duplicate detection feel instant even when the main model takes longer: they run on a lightweight tier built for speed.

### Semantic search and the embedding model

Separate from the chat model, Plane AI uses an embedding model for semantic search - finding relevant work items, pages, and comments by meaning rather than exact keyword match. This model is not user-selectable and runs automatically in the background whenever Plane AI searches your workspace.

The embedding model converts text into vectors - mathematical representations of meaning. When Plane AI searches for relevant content, it compares the vector of your query against the vectors of everything in your workspace. Items that are semantically similar score as close matches even if they share no words in common. This is why Plane AI can surface "session timeout bug" when you ask about "login expires after inactivity" - the concepts are the same even though the phrasing is different, and vector similarity catches it where keyword search would not.

## What Plane AI can and cannot access

**Can access:**

- All work items, projects, cycles, modules, labels, states, views, teamspaces, and initiatives your account has access to
- Page content in projects you're a member of
- Member profiles and assignments
- Plane's own documentation
- The web (when web search is enabled)
- External tools connected via MCP connectors

**Cannot access:**

- Private pages you don't own
- Workspaces you are not a member of
- External systems not connected via MCP

## Constraints

- Guest users cannot use any Plane AI feature.
- Autopilot mode must be explicitly enabled by your workspace plan and configuration.
- Voice input requires browser microphone permission and a server-side Groq API key.
- File uploads require cloud storage (AWS S3 or compatible) to be configured.
- MCP connectors require per-user authentication setup before use. See [MCP connectors](/ai/mcp-connectors).
- Label predictions only appear when the flag is enabled and the user has label create permission in the project.
- Natural language filter conversion may fail for ambiguous or unsupported queries - the error message will indicate what went wrong.
- Chart generation is triggered by the AI based on the nature of your question - you cannot force a specific chart type, but you can ask for one explicitly.
- The LLM provider and model options available in the model switcher are determined by your workspace's server configuration, not by individual users.
- Workspace-level Plane AI must be enabled before any per-feature flags take effect.
