---
title: AI Credits
description: What your plan includes for Plane AI on Plane Cloud. Each member's included usage, the workspace pool for agents, when both reset, and what happens at a limit.
---

# AI Credits <Badge type="info" text="Pro" />

Plane AI is part of your plan. Your plan sets how much AI your team can use each month as two separate budgets that work independently.

- **Your personal allowance.** Each member gets a monthly amount for the AI they use themselves: chat, page summaries, work item descriptions, and more. It is yours alone. Nobody else can spend it, and unused amount does not carry to the next month.
- **The workspace agent pool.** Agent runs draw from one shared monthly budget for the whole workspace, separate from member allowances. Its size depends on your plan and how many paid seats you have.

Both reset at the start of every month (UTC). The [AI usage](/ai/ai-usage) screen shows where you stand.

::: info Plane Cloud
These allowances apply to Plane Cloud. Self-hosted instances use the same credits with larger allowances. See [Self-hosted instances](#self-hosted-instances).
:::

## What draws from which budget

| What you do                                                 | Draws from        |
| ----------------------------------------------------------- | ----------------- |
| Chat with Plane AI (Ask, Build, or Autopilot mode)          | Your credits      |
| Use AI in a page (summary, AI block, text rewrite)          | Your credits      |
| Generate or rewrite a work item description                 | Your credits      |
| Filter with plain language (PQL)                            | Your credits      |
| Check for duplicate work items                              | Your credits      |
| Get label suggestions                                       | Your credits      |
| Use voice input                                             | Your credits      |
| Turn on web search in your own chat                         | Your credits      |
| Chat with an agent in Plane AI                              | Your credits      |
| Run an agent (mention, assignment, schedule, or manual run) | Workspace credits |
| Agent web search, memory updates, or prompt suggestions     | Workspace credits |

**The rule:** If a person asked for it, it is that person's allowance. If an agent did it, it is the workspace pool's. Admins and owners spend their own personal allowance like everyone else. Guests cannot use Plane AI.

## When usage resets

Both budgets reset on the **first day of each calendar month at 00:00 UTC**. The reset is not tied to your billing date. Unused allowance is gone at reset - it does not carry into the next month.

The **Monthly usage** card on the Usage screen tells you the reset date, for example **Day 17/30 · Resets Oct 01, 2026**.

## Nearing a limit

When you have used 80% of your personal allowance, the Monthly usage card shows a **Nearing limit** pill and a message: "AI usage nearing limit. Plane AI capabilities will be temporarily disabled once the limit is reached." Nothing is blocked yet - it is a warning to pace the rest of the month.

![Monthly usage card at 84% used with the Nearing limit pill and the warning that Plane AI capabilities will be disabled at the limit, above the This week and Today meters](/images/ai/plane-ai-credits/monthly-usage-nearing-limit.webp#border)

The same applies to the workspace agent pool: when it reaches 80%, agents and admins see a warning, but runs continue.

## Reaching your limit

**Your credits:**

- The request that takes you over 100% **still finishes**.
- The next request is **refused** until the monthly reset.
- The Usage screen shows **Limit reached** with the reset date.
- Other members and agents are not affected.

**Workspace credits:**

- No agent in the workspace can **start** a new run.
- An agent already running **stops** as soon as the pool reaches 100%, and the run ends with: "The workspace agent budget ran out mid-run."
- Members' personal allowances are not affected.

## Per-agent limits

On top of the workspace pool, each agent can have its own monthly spending cap. When you create or edit an agent:

1. Open **Advanced** settings.
2. Set **Max credit usage** to a credit limit (for example, 5000 credits per month).

![Advanced section of the agent form, with Use connected tools as set to Each person's own accounts, Max credit usage set to 5000 credits/month, and a note that event trigger or schedule based runs always use the agent creator's connector credentials](/images/ai/plane-ai-credits/agent-advanced-max-credit-usage.webp#border)

A run needs room in **both** the agent's own limit **and** the workspace pool. If either is exhausted, the run is refused with: "This agent has reached its budget limit. Please try again later."

The agent's detail page shows:

- **Cumulative credits usage** - credits this agent has used this month
- **Monthly credit limit** - the cap you set (if any)

So you can see which agents spend the most and adjust caps if needed. Only members who can manage agents can create or edit them.

## Who sees what

| Role                     | Sees                                                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Any member               | Your own personal usage on Usage and Analytics screens                                                                       |
| Workspace admin or owner | Personal usage + Workspace tab showing entire workspace usage, breakdown by user, breakdown by agent (if agents are enabled) |
| Guest                    | Nothing (Plane AI not available to guests)                                                                                   |

See [AI usage](/ai/ai-usage) for what each screen shows.

## Self-hosted instances

A self-hosted instance runs Plane AI on your own provider keys and counts usage in the same credits. Each plan's allowances are 20 times those on Plane Cloud, and each agent's cap defaults to 20,000 credits. Your instance admin can change the limits, give someone more, or restart their count. See [AI credits and limits](https://developers.plane.so/self-hosting/govern/plane-ai/ai-credits).

## FAQs

::: details Do members share their included usage?
No. Each member has their own monthly amount, and nobody else can spend it. Only the workspace pool is shared, and only agents draw from it.
:::

::: details What does the Workspace percentage mean?
It is an overview. It combines everyone's included usage and the workspace pool into one meter. A member or the pool can be at its limit while the workspace meter still shows room.
:::

::: details Can I buy more usage mid-month?
There is no self-serve top-up. A higher plan includes more usage, and the reset comes at the start of the next month.
:::

::: details What about a trial?
During a Business trial, your workspace has the Business plan's usage limits.
:::
