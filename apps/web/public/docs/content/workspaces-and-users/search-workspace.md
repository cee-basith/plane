---
title: Search your workspace
description: Find work items, projects, pages, and other content across your workspace.
---

# Search workspace

Use workspace search to quickly find work items, projects, cycles, modules, pages, and other content across your entire workspace.

## Open search

Click the **Search** field in the top navigation, or press `/` to move focus to it. `Cmd/Ctrl + K` opens [Power K](/core-concepts/power-k), the command palette, which is a separate tool.

The tabbed search panel described on this page needs advanced search. On a self-hosted instance it also needs OpenSearch to be enabled. When advanced search isn't available, the top navigation shows the Power K search box instead, and `/` focuses that box.

<!-- HOLD: The tabbed search panel is gated by the ADVANCED_SEARCH feature flag (plus instance OpenSearch), and ADVANCED_SEARCH has no entry in FEATURE_TO_BASE_PLAN_MAP, so the plan is unverified. Needs confirmation before adding a plan badge. -->

![Search dropdown under the top bar's Search field with the query email: tabs for All 6, Projects, Work items 5, Cycles, Modules, Views and Pages, a Go to advanced search page entry, five work items from the GRO, WEB and MOB projects, and Priya Shah's comment on MOB-33](/images/workspaces-and-users/search-workspace/workspace-search-results.webp#border)

## How search works

Type your query and results appear after a short pause, organized by type. Use the tabs at the top to filter results:

- **All** - Shows everything across all categories
- **Projects** - Your workspace projects
- **Work items** - Work items across projects
- **Cycles** - Project cycles
- **Modules** - Project modules
- **Views** - Saved views
- **Pages** - Project pages
- **Teamspaces** - Teamspaces, when teamspaces are turned on for the workspace
- **Comments** - Work item comments

Each tab shows the number of matching results. Epics appear in the **All** tab next to work items, and don't have a tab of their own.

<Clip src="/images/workspaces-and-users/search-workspace/workspace-search-typing.mp4" poster="/images/workspaces-and-users/search-workspace/workspace-search-typing.poster.webp" alt="Typing onboarding into the search page fills the tabs with counts (All 16, Work items 8, Cycles 2, Modules 1, Pages 4, Comments 1) and lists matching work items, cycles, the Onboarding redesign module, pages and Sara Lindqvist's comment, then clearing the search empties it again" />

## Find work items

**By work item ID**  
Type the project identifier and number, such as `WEB-12`, to find that work item.

**By title or keywords**  
Search finds work items with matching text in their titles or descriptions.

## Find other content

**Projects**  
Search by project name or identifier.

**Cycles and modules**  
Search by cycle or module name.

**Pages**  
Search page titles and content. Results include project pages and wiki pages you can access.

**Work item comments**  
Search finds comments containing your keywords.

## What you can search

Search looks through:

- Work item titles and descriptions
- Project names and identifiers
- Cycle and module names
- Page titles and content
- Saved view names
- Comment text
- Teamspace names

**Search features:**

- **Real-time results** - Updates as you type
- **Partial matching** - "dev" finds "development"
- **Case insensitive** - Capitalization doesn't matter

## Search in one project

By default, search covers the whole workspace. You can limit it to one or more projects.

**From inside a project**  
Open the search panel while you're in a project. A **Search in {project}** bar sits at the top of the panel. Click it to limit results to that project.

**From the filter button**  
With the search panel open, click the filter button next to the search field. A filter row appears. Pick one or more projects from the projects you've joined. Click **Clear** to remove your selection. Closing the filter row, or closing the search panel, clears the project filter.

<!-- SCREENSHOT NEEDED: The search panel open inside a project, with the Search in {project} bar above the tabs, then the same panel with the filter row showing two selected projects and the Clear button. -->

While a project filter is on:

- Results come only from the selected projects: work items, epics, cycles, modules, views, pages and comments.
- The **Projects** and **Teamspaces** tabs are hidden, because those results aren't part of a project search.

## Open the advanced search page

Once you've typed a query, **Go to advanced search page** appears at the top of the results. It opens search as a full page with the same query and the same project filter. The page has its own search field and a **Filters** button for the project filter, and its address holds the query and the selected projects, so you can bookmark or share the link.

## Search settings

Workspace settings and project settings each have a **Search settings** field at the top of the sidebar. Use it to jump to a settings page without scanning the whole list.

<!-- SCREENSHOT NEEDED: Workspace settings sidebar with sso typed into Search settings and the Identity result highlighted. -->

**Find a page**  
Type a page name or a related word. Search matches page names, tab names and keywords, so `sso` finds **Identity**, `mcp` finds the **Connectors** tab under **Integrations**, and `tz` finds **General**. Each result shows the page and where it sits in the settings menu. The list shows up to nine results, and pages from the settings you're in (workspace or project) come first. Click a result, or use the arrow keys and press `Enter`, to open it. Hold `Cmd/Ctrl` while you click or press `Enter` to open the page in a new tab. Click the clear button in the field to start over.

**See Recents**  
Click into the empty field to see **Recents**, the settings pages you opened last, up to five, with the page you're on left out. Click a page to open it. Hover over a recent page and click **Remove from recents**, or highlight it and press `Backspace`, to take it off the list. Click **Clear** to empty the list. Recents are saved in your browser, separately for each workspace.

**Choose a project**  
Some results are project settings pages. From workspace settings, or for a page in another project, the result opens a **Choose a project** menu where you can search your projects and pick one. If only one project can open that page, the result opens it straight away, unless **Set for every project** is also offered. In project settings, one extra result can appear under **Other projects** as "{page} in another project".

For project **States**, **Labels** and **Workflows**, the menu also offers **Set for every project**. It opens **Workspace governance** in workspace settings. It appears when workspace governance is available to you and isn't turned on yet.

**What you can't see**  
Search only lists pages you can open. If nothing matches, the sidebar reads "No setting matches “{query}”. Settings you can't view are left out."

**Search settings from Power K**  
Open [Power K](/core-concepts/power-k) and type at least two characters. A **Settings** group lists up to five matching settings pages.

## What you won't see

Search only shows content you have permission to access:

- Projects you don't have access to, and the work items, cycles, modules, views and comments in them, don't appear
- Deleted items are hidden
- Items in archived projects are hidden
- Teamspaces you can't view don't appear

This keeps your search results relevant and maintains project security.

## See also

- [Power K](/core-concepts/power-k)
- [Workspace settings](/workspaces/workspace-settings)
- [Project settings](/projects/project-settings)
- [Workspace governance](/workspace-administration/workspace-governance)
