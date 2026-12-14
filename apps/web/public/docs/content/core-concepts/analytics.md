---
title: Analytics to visualize work data and track performance
description: Visualize work item data, track team capacity, measure progress, and create custom charts.
---

# Analytics

Transform your entire workspace data into actionable insights with Analytics. Get instant answers to complex questions, forecast demand, track progress across all dimensions, and make data-driven decisions with confidence.

![The Overview tab of workspace Analytics with totals for users, admins, members, guests, projects, work items, cycles and intake, the Project Insights radar chart with its summary, and the Active Projects list with each project's progress](/images/core-concepts/analytics/analytics-overview-hero.webp#border)

The enhanced visualization experience brings your data to life with interactive charts featuring hover details and tooltips that provide instant context as you explore your metrics.

## Analytics access levels

Plane Analytics operates at multiple levels to provide the right insights:

- **Workspace level**  
  Workspace Owners, Admins, and Members can open Analytics at the workspace level. You can locate it on the left sidebar. Guests can't. A custom workspace role can include or leave out the **View Analytics** permission.

- **Project level**  
  Project Admins, Contributors, and Commenters can open project-specific analytics. Navigate to your project and find Analytics in the top navigation bar.

- **Cycle and Module level**  
  Drill down into specific cycles or modules for focused insights. Access through the respective Cycle or Module views with Analytics in the top bar.

## Analytics types

The new analytics experience provides comprehensive views across seven key areas:

### Overview

Get a bird's-eye view of your entire workspace with essential performance indicators that drive strategic decision-making. The workspace metrics section displays comprehensive user statistics including total users, admins, members, and guests, alongside project count and distribution across your organization. You can monitor the overall work item count across all projects and track active cycles and intake statistics to understand your team's current workload.

### Projects analysis <Badge type="info" text="Pro" />

![The Projects tab of Analytics with totals for all, on-track, off-track and at-risk projects, the Projects by status bar chart with draft, execution and planning bars, and the Search box and Export as csv button](/images/core-concepts/analytics/analytics-projects-tab.webp#border)

The Projects analytics tab gives you a clear snapshot of how all your projects are performing across your workspace. Right at the top, you'll see the big picture numbers - your total project count along with a health check showing how many are on-track, off-track, or at risk. This instant overview helps you quickly spot if anything needs your attention.

The _Projects by status_ chart breaks things down by where each project sits in its lifecycle. You can see how many projects are still in draft phase versus those that are actively in execution. It's a handy way to understand your project pipeline and see if you've got a good balance between planning and doing.

Below that, you'll find a detailed table that shows you the nitty-gritty details - how many team members are involved, the number of work items, which cycles and modules are part of the project, and even how many pages and views have been created. There's also an intake column that tracks incoming requests or ideas for each project.

What's really useful here is that you can search through all your projects if you're looking for something specific, and of course, export everything to CSV if you want to do some deeper analysis or create reports for stakeholders.

### Users analysis

<!-- HOLD: plan for the Users tab not confirmed. -->

The Users tab sits between Projects and Work items. It shows how work is spread across the people in your workspace.

<!-- SCREENSHOT NEEDED: The Users tab of workspace Analytics with the four total cards, the Work items resolved vs pending chart with a few users, and the member table with the Search box and Export as csv button -->

At the top, four cards show **Total Users**, **Total Admins**, **Total Members**, and **Total Guests**.

The _Work items resolved vs pending_ chart shows one stacked bar per member. Each bar splits into **Resolved** and **Pending** work items. Pending counts work items in the started, unstarted, and backlog state groups. Hover over a bar to see the projects behind it. The chart shows 50 members at a time. Use the arrows beside **Showing 1-50 of N** to move between pages.

Below the chart, a table lists each member with these columns:

- **Member Name**
- **Started**
- **Unstarted**
- **Completed**

Type in the **Search** box to find a member by name. Select **Export as csv** to download the table. The project filter at the top right of Analytics narrows the totals, the chart, and the table to the projects you pick. Suspended members stay in the list but move to the bottom of each page.

### Work items analysis

![The Work items tab of Analytics with totals for all, started, backlog, unstarted and completed work items, and the Created vs Resolved area chart by month with its Resolved and Created legend](/images/core-concepts/analytics/analytics-created-vs-resolved.webp#border)

The Work Items tab is where you can really dig into what your team is actually working on day-to-day. The top section gives you the essential numbers at a glance -total work items with state-based breakdown, showing started, backlog, unstarted, and completed counts to give you a complete picture of your team's workload distribution. It's a great way to get a sense of your team's current workload and how much is getting done versus how much is piling up.

The _Created vs Resolved_ chart tells about your team's workflow patterns. The green area shows your resolution rate - how many items are actually getting closed out over time. The gap between created and resolved items gives you a visual sense of whether you're keeping up with demand or if things are starting to pile up.

#### Customized insights

![Customized Insights on the Work items tab with the Work item, Priority and Add Property selectors, a bar chart of work items by priority, and the Priority table with counts for Medium, High, Low and Urgent and an Export as csv button](/images/core-concepts/analytics/analytics-customized-insights.webp#border)

The interactive chart builder lets you choose what you want to measure and then break it down by any dimension that matters to you - whether that's priority, assignee, state, labels, or cycles. You can quickly spot things like priority distribution imbalances, workload concentration among team members, or bottlenecks in specific workflow states. The visual breakdown makes it easy to see proportions and identify outliers at a glance.

You can easily export all your analytics data to CSV format, making it simple to dive deeper into the numbers using spreadsheets or other analysis tools you prefer.

### Cycles analysis <Badge type="info" text="Pro" />

![The Cycles tab of Analytics with totals for all, current, upcoming and completed cycles, and the Cycle progress chart showing each cycle's completion percentage, colored by Current, Upcoming, Completed and Draft](/images/core-concepts/analytics/analytics-cycle-progress.webp#border)

The Cycles tab gives you a comprehensive look at how your sprints and cycles are performing across your workspace. The summary metrics at the top provide an instant snapshot of your cycle pipeline - you can see your total cycle count broken down into current, upcoming, and completed cycles, which helps you understand your team's sprint cadence and planning horizon.

The _Cycle progress_ lollipop chart shows each cycle's completion percentage as a dot on top of a vertical stem, giving you an immediate visual sense of how different sprints are progressing. You can quickly spot cycles that might be falling behind or identify patterns in how your team typically performs throughout a sprint. The color coding makes it easy to distinguish between current work, future planning, and completed cycles at a glance.

What makes this view particularly valuable is the detailed hover information that appears when you examine individual cycles. You get a complete breakdown of the work within each cycle - how many items are completed, started, unstarted, in backlog, or cancelled. This level of detail helps you understand not just whether a cycle is on track, but why it might be ahead or behind schedule.

The cycle table at the bottom provides all the essential management information in one place - who's leading each cycle, which project it belongs to, the planned timeline, and current completion percentage. This makes it easy to spot potential issues like cycles that are running over their planned end dates or identify which team leads might need support.

This kind of cycle analysis is invaluable for sprint retrospectives and improving your team's estimation accuracy over time. You can identify patterns in cycle performance and use that data to make better decisions about sprint planning and workload distribution.

### Modules analysis <Badge type="info" text="Pro" />

![The Modules tab of Analytics with totals for all, completed, in-progress, planned and paused modules, and the Module progress chart showing each module's completion percentage, colored by module state](/images/core-concepts/analytics/analytics-module-progress.webp#border)

The Modules tab gives you visibility into how your bigger pieces of work are progressing. The summary at the top shows your module pipeline - you can see how many modules are completed, actively in progress, still in planning, or paused.

The _Module progress_ lollipop chart is really useful for getting a visual sense of where everything stands. Each dot on a stem represents a module, and you can quickly scan across to see which ones are making good progress, which might be stalled, or which are just getting started. The color coding helps you distinguish between different module states at a glance - whether something's in backlog, planned, in progress, completed, or cancelled.

When you hover over any module in the chart, you get a detailed breakdown of the work within it - how many work items are completed, started, unstarted, or cancelled. It's especially helpful for spotting modules that might look like they're progressing but actually have a lot of work still sitting unstarted.

The table gives you all the management essentials - who's leading each module, which project it belongs to, planned timelines, and current completion status. This makes it easy to identify modules that might need attention, whether that's because they're running behind schedule, don't have a clear lead assigned, or are sitting at 0% completion when they should have started by now.

### Intake analysis <Badge type="info" text="Pro" />

![The Intake tab of Analytics with totals for all, accepted, declined and duplicate intake work items, and the Intake Trends line chart by month for accepted and declined work items](/images/core-concepts/analytics/analytics-intake-trends.webp#border)

The Intake tab gives you valuable insights into how work requests flow into your system and how your team manages that incoming demand. The summary metrics at the top provide a quick overview of your total intake volume along with the breakdown of what's been accepted, declined, or marked as duplicate. This helps you understand both the volume of requests coming in and how effectively your team is triaging and processing them.

The _Intake trends_ chart is particularly useful for understanding demand patterns over time. You can see when request volume spikes or dips, which helps with capacity planning and understanding seasonal patterns in your workload. The timeline view shows both accepted and declined requests, giving you insight into not just when demand is high, but also when your team's filtering process is most active.

This kind of trend analysis is really valuable for predicting future demand and understanding whether your intake process is keeping up with the flow of requests. If you see periods where lots of requests come in but very few get accepted or declined, it might indicate bottlenecks in your triage process.

The project breakdown table at the bottom shows how intake is distributed across different areas of your organization. This helps you identify which projects are generating the most requests, and how different areas handle their intake processing. You can spot patterns like certain projects having higher acceptance rates, or identify areas where requests might be sitting unprocessed.

## Export analytics

You can export comprehensive data from every analytics view with our CSV export functionality, giving you the flexibility to perform deeper analysis using your preferred external tools. The export process is designed for simplicity with one-click data downloads that include detailed datasets containing all relevant metrics and dimensions from your selected view.

Workspace Owners, Admins, and Members can export workspace analytics. In a project, Admins and Contributors can export project analytics. A custom workspace role can include or leave out the **Export Analytics** permission.

---

Analytics transforms raw data into strategic insights, helping you optimize team performance, predict bottlenecks, and drive successful project outcomes.
