---
title: Editor blocks
description: Every block you can insert with the / menu in Plane pages and other editors, grouped the way the menu groups them.
outline: [2, 3]
---

# Editor blocks

Type `/` in the editor to open the block menu. This page lists every block in it, in the same groups the menu uses.

Most blocks work anywhere Plane has a rich text editor, including pages, wiki pages, and work item descriptions. Some only work in pages. Each block below says where it's available when that's limited.

## Basics

### Text

A plain paragraph.

### Headings

Six levels of heading, **Heading 1** to **Heading 6**. Headings build the page's [outline](/pages/editor#the-page-side-panel) and its [table of contents](#table-of-contents).

### Quote

Sets text apart as a quotation or an important statement.

### Callout

A highlighted box with an icon and a background color, for tips, warnings, and calls to action. Click the icon to change it, and pick a color from the callout's menu.

### Divider

A horizontal line between sections.

### Toggle <Badge type="tip" text="Business" />

A collapsible block. Readers see the title and click to expand the content underneath. Use toggles for FAQs, optional detail, or long steps.

Type `/toggle` (or `/accordion`, `/expand`, `/collapse`, `/details`, `/summary`) to insert one. Plane inserts it open, with your cursor in the title.

- Type the title first. An empty title shows **Give this a title...**
- Press `Enter` to move into the body. The body can hold almost any block, including other toggles.
- Click the arrow next to the title to expand or collapse it.
- Press `Backspace` at the start of an empty title to remove the toggle.

Whether a toggle is open or closed isn't saved. After a reload, and for every other reader, toggles are back in their default state. Readers of read-only and published pages can still expand and collapse them.

## Lists

### Numbered list

An ordered list, for steps or rankings.

### Bulleted list

An unordered list.

### To-do list

A list of checkboxes. Click a box to mark the item done.

## Layout

### Table

Rows and columns. The block menu for a table (the **⋮⋮** handle) has **Fit to width**, **Equal-size columns**, and **Fit to text**.

Hover over the table to see a **···** handle on each row (**Row options**) and each column (**Column options**). Drag a handle to move the row or column. Click it to open its menu:

| Item                                  | What it does                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Header row** or **Header column**   | Turns the first row or column into a header. It only appears on the first row or column's handle. |
| **Background colors**                 | Shades the selected cells. The last swatch removes the color.                                     |
| **Insert left** and **Insert right**  | Adds a column next to this one. Column handles only.                                              |
| **Insert above** and **Insert below** | Adds a row next to this one. Row handles only.                                                    |
| **Duplicate**                         | Copies the row or column right after it.                                                          |
| **Clear contents**                    | Empties the cells in the row or column and keeps the row or column itself.                        |
| **Delete**                            | Removes the row or column.                                                                        |

<!-- SCREENSHOT NEEDED: A table with the first row's handle clicked and its menu open: Header row (checked), the Background colors swatches, Insert above, Insert below, Duplicate, Clear contents, Delete. -->

### Database <Badge type="warning" text="Enterprise Grid" />

A spreadsheet-style grid inside the page, with typed columns such as text, numbers, dates, people, and work items, plus search, filters, sorts, and column calculations. Type `/database` to insert one. Available in pages only. See [Databases](/pages/databases).

### Table of contents <Badge type="tip" text="Business" />

A live list of the page's headings. Available in pages only.

Type `/toc` (or `/contents`, `/outline`, `/headings`) to insert it. The block lists every heading from level 1 to 6, indented by level, and rebuilds itself whenever you add, rename, reorder, or remove a heading. Click an entry to scroll to that heading. A heading with no text shows as **Untitled heading**. Until the page has at least one heading, the block shows an empty message.

You can drag the block anywhere on the page or delete it like any other block.

### Columns <Badge type="info" text="Pro" />

Side-by-side layouts. Insert **2 Columns**, **3 Columns**, or **4 Columns**. Each column starts with an **Add content** placeholder and can hold any block.

Hover over the top of a column to see its **···** handle. Drag it to reorder the columns, or click it to open a menu with **Insert left**, **Insert right**, **Duplicate**, **Clear contents**, and **Delete**. **Clear contents** empties the column and keeps it in place. If you delete one of two columns, the block goes away and the other column's content stays on the page.

![A 3 Columns block with iOS, Android and Backend headings, each over a to-do list with its first item checked](/images/pages/editor-blocks/columns-block.webp#border)

### Tabs <Badge type="tip" text="Business" />

A block that holds several tabs, so related sections share one space. Insert **Horizontal tabs** (labels along the top) or **Vertical tabs** (labels down the side). The block starts with **Tab 1** and **Tab 2**, and each tab holds its own content.

![A Horizontal tabs block with Beta, Store review and Rollout tabs, Store review selected and showing its paragraph](/images/pages/editor-blocks/tabs-block.webp#border)

- Double-click a tab label to rename it. Press `Enter` or click away to save.
- Use the layout controls on the block to switch between horizontal and vertical. Your tabs and content stay as they are.
- You can't put a tabs block inside another tabs block.

Readers of read-only and published pages can switch tabs but can't change them.

## Media

### Image

Upload an image or drop one in. Hover over it for a toolbar with **Align** (left, center, right), **Fit to width**, **Download**, **Open in new tab**, and a full-screen viewer with zoom. Drag the image's edges to resize it.

### Attachment <Badge type="info" text="Pro" />

Upload a file and show it as a card in the page. Most file types are accepted. Executable and script files such as `.exe`, `.bat`, `.sh`, and `.php` are blocked.

The maximum file size depends on your plan. On self-hosted Plane, your instance settings set the limit.

Word, Excel, and PowerPoint attachments in pages can be [edited in Microsoft Office](/pages/edit-ms-office-files).

When the attachment is a video, open the **⋮⋮** menu and choose **Show preview** to turn it into a player.

![A store-preview.mp4 attachment card, selected, with its block menu open: Show preview, Copy link, Delete, Duplicate](/images/pages/editor-blocks/video-attachment-show-preview.webp#border)

### Video <Badge type="info" text="Pro" />

Upload a video and play it in the page. Type `/video` to insert the block. Supported formats are MP4, MPEG, OGG video, WebM, QuickTime, AVI, and WMV.

![A video block for store-preview.mp4, paused on its first frame, an Acme onboarding screen, with the player controls along the bottom](/images/pages/editor-blocks/video-block.webp#border)

To collapse a video into a file link, open the **⋮⋮** menu and choose **Show as attachment**.

### Embed <Badge type="info" text="Pro" />

Embed content from another site, such as a YouTube video, a Figma file, or a Google Doc. Type `/embed`, paste the link, and Plane builds the embed.

The block menu lets you switch how the link shows: **Convert to Embed**, **Convert to Link**, or **Convert to Rich Card**. Embeds aren't available in comments.

![A rich card embed for acme.test titled A first look at offline mode, with its description and thumbnail, selected, with its block menu open: Convert to Link, Convert to Embed, Copy link, Delete, Duplicate](/images/pages/editor-blocks/embed-block-convert-menu.webp#border)

### Links as inline chips

A link can also sit inside a line of text as a small chip. When you paste a web address into an empty line, a **Display as** menu opens with **Inline**, **Anchor**, and **URL**, plus **Embed** and **Rich card** where embeds are available. Pick **Inline** to turn the link into a chip. To change an existing link, hover over it and pick **Inline**, **Anchor**, or **URL** from the **Link display** menu in the toolbar that appears. **URL** shows the address itself.

<!-- SCREENSHOT NEEDED: A paragraph with an inline link chip to a Plane page (page icon and title) next to a chip for an external site (favicon and site name). -->

What a chip shows depends on where the link goes:

- **A Plane page in the same workspace.** A link to a wiki, project, or teamspace page shows the page's icon and current title, and it follows the page when someone renames it. If you gave the link its own text, the chip shows that text instead. Click the chip to open the page in the same tab.
- **A page you can't open.** The chip shows **No access**.
- **A deleted page.** The chip shows the page's title with a **Deleted** badge, or **This page has been deleted** when no title is available.
- **A page that can't be found.** The chip shows **Not found**. If Plane can't check the link, it shows **Couldn't load link**, or the link's own text if it has some.
- **Any other web link.** The chip shows the site's name and icon, or just its domain if Plane can't read them. Click the chip to open the link in a new tab.

## From Plane

These blocks bring other Plane content into the page. They're available in pages only.

### Work item <Badge type="info" text="Pro" />

Embeds a work item from the project as a card that shows its current details. To reference a work item inline instead, [mention it](/pages/editor#mention-work-items) with `@`.

![A work item block for MOB-31 Personalized onboarding checklist with its state, priority, dates, assignees, module, cycle, estimate, sub-work item, attachment and link counts, Feature label and releases](/images/pages/editor-blocks/work-item-embed-block.webp#border)

### Page

Creates a new [nested page](/pages/nested-pages) inside the current page and adds a block that links to it. Type `/page` to insert it.

### Link pages <Badge type="tip" text="Business" />

A list of wiki pages that keeps itself up to date. Instead of maintaining a list of links by hand, you pick a source and the block shows every page that matches. Available in wiki pages only.

Type `/link pages` to insert the block, then choose a **Source**:

- **Parent pages** shows the pages nested under a page you pick. Set **Nesting level** to **All** or to 1 to 6 levels deep.
- **Created by** shows pages created by the members you pick.

![A Link pages block in Engineering handbook listing the pages nested under it: Architecture decision records with ADR-012: Offline sync storage and ADR-013: Push provider migration, and Mobile team with Release runbook, On-call guide and Device test matrix](/images/pages/editor-blocks/link-pages-block.webp#border)

The block updates as pages are created, renamed, archived, or deleted. It loads a batch of pages at a time. Click **Show more** to load the rest. Archived pages aren't listed.

### Link dashboard widgets <Badge type="warning" text="Enterprise Grid" />

Embeds one widget from an existing [dashboard](/dashboards), such as a chart, table, or number. The widget stays in sync with your data.

1. Type `/` and search for **Link dashboard widgets**.
2. Choose a dashboard, then the widget you want.

Hover over the block and click **Change widget** to pick a different one, or choose **Delete** from the block menu to remove it. You need at least one dashboard with widgets before you can embed one.

### Widget <Badge type="warning" text="Enterprise Grid" />

Adds a chart built from work item data straight into the page, without creating a dashboard first. Type `/widget`, pick a chart type, and configure the data in the panel that opens. Chart types and settings match [dashboard widgets](/dashboards#widget-types-and-models). Available in project and wiki pages.

## Advanced

### Code

A code block with syntax highlighting. Pick the language from the dropdown on the block, which you can search. Click **Copy code** to copy the contents.

### Synced block <Badge type="warning" text="Enterprise Grid" />

Content you write once and show on other wiki pages. Copies are read-only and update when the source changes. Type `/synced` to insert one at the top level of a page. Available in wiki pages only. See [Synced blocks](/pages/synced-blocks).

### Mermaid diagram

A code block for [Mermaid](https://mermaid.js.org/) diagram syntax, such as flowcharts, sequence diagrams, and graphs. Type `/mermaid` to insert it. Use the block's **Preview** and **Code** toggle to switch between the rendered diagram and its source.

### HTML artifact <Badge type="tip" text="Business" />

Embeds an uploaded HTML file as a live, interactive block, such as a prototype, a self-contained report, or a chart exported as HTML. Scripts in the file run, so buttons and tabs inside it work. Only `.html` and `.htm` files are accepted.

Hover over the block for its toolbar:

- **Open in new tab** and **View full screen**, for everyone.
- **Replace file**, **Download**, and **Delete artifact**, while you're editing.

Drag the bottom edge to change the block's height. The height is saved with the page.

HTML artifacts run in a sandboxed frame, isolated from Plane. The file can run its own scripts and open links, but it can't read your Plane session, your workspace data, or the rest of the page. Only embed files you trust. Deleting the block also deletes the uploaded file, unless the same file is used elsewhere in the page.

### Block equation and inline equation <Badge type="tip" text="Business" />

Math written in LaTeX.

- **Block equation** puts a formula on its own centered line. Insert it from the `/` menu or type `$$` on both sides of the formula, for example `$$ \int_a^b f(x)\,dx $$`.
- **Inline equation** keeps a formula inside a sentence. Insert it from the `/` menu or type `$` on both sides, for example `$ a^2 + b^2 = c^2 $`.

Plane checks the LaTeX and shows an error if it can't render it.

![A centered block equation for the activation rate, a sentence with the inline equation r7 ≥ 0.40, and the inline equation's LaTeX editor with Done](/images/pages/editor-blocks/math-equations.webp#border)

### Draw.io diagrams <Badge type="tip" text="Business" />

::: tip Prerequisites
[Connect the Draw.io integration](/integrations/draw-io) in Workspace settings before you add Draw.io blocks.
:::

Draw diagrams and whiteboards inside a page with the Draw.io editor. Available in pages only.

- **Draw.io diagram** opens the full Draw.io editor with its shape libraries, for flowcharts, architecture diagrams, and org charts.
- **Draw.io board** opens a simpler whiteboard for freehand sketching and brainstorming.

Click the placeholder to start editing. Both editors have **Save** and **Exit** buttons. Click a saved diagram to edit it again.

![A saved Draw.io diagram in a page: a threat model with trust zones, services, data stores, and tables of assets, security controls and threat actors](/images/pages/editor-blocks/draw-io-diagram.webp#border)

### AI block <Badge type="tip" text="Business" />

A block that Plane AI fills in for you. Type `/ai` to insert it, then choose what it should do:

- **Summarize Page** writes a summary of the page.
- **Custom Prompt** follows your own instruction, like drafting a section or restructuring notes.

Click **Generate**. You can then **Regenerate**, **Refine** the prompt, **Rewrite**, **Use this** to keep the result, or **Discard** it. Available in pages only, and it uses your [Plane AI credits](/ai/plane-ai-credits).

![An AI block set to Custom Prompt with the prompt Draft a short announcement for the offline mode beta, three generated paragraphs, and Delete, Regenerate and Use this](/images/pages/editor-blocks/ai-block-result.webp#border)

## Inline

These blocks sit inside a line of text.

### Emoji

Type `/emoji` to open the picker, or `:` followed by a word, like `:smile:`, for suggestions.

### Date <Badge type="info" text="Pro" />

A date shown as a small pill. Type `/date` (or `/calendar`, `/deadline`, `/due`) to insert it, then click the pill and pick a date from the calendar. The date shows as, for example, `Jan 15, 2025`. In read-only pages it shows as plain text.

### Status <Badge type="info" text="Pro" />

A colored label for marking a section's state without creating a work item. Type `/status` (or `/label`, `/badge`, `/tag`) to insert it. It starts as **STATUS** in gray. Click it to change the text and pick one of six colors: Gray, Emerald, Crimson, Yellow, Indigo, or Purple. In read-only pages it can't be changed.

## Text colors and background colors

The last two groups in the menu apply one of eight colors to the text or its background: Gray, Peach, Pink, Orange, Green, Light blue, Dark blue, and Purple. Choose **Default** to remove the color.
