---
title: Import data from Confluence
description: Import data from Confluence to Plane.
---

# Confluence importer <Badge type="tip" text="Business" />

The Confluence to Plane importer lets you transfer your Confluence pages and content to Plane. This is useful when you want to bring your documentation, notes, and structured content from Confluence into your Plane workspace as pages.

The importer takes exported Confluence content and converts it into Plane pages. It preserves your page structure, including subpages, and maintains the hierarchical organization of your Confluence space. You choose where the pages land: in the Wiki, in a project, or in a teamspace.

Plane supports both XML and HTML Confluence exports. XML is the preferred format and is selected by default in the Confluence importer. HTML remains available as a legacy format for existing HTML exports.

## Export your Confluence content

First, you need to export your content from Confluence:

1. Navigate to your Confluence space.
2. Go to **Space settings** (you can find this in the space sidebar or settings menu).
3. In the left sidebar, expand **General** if it's not already expanded.
4. Click on **Export space**.
5. In the export options:

- **File format**: Select **XML**. XML is the preferred format for Confluence imports.
- **HTML (legacy)**: HTML exports are also supported for existing exports. If you need to export HTML, choose **Export each item, with attachments. Comments are excluded.**

6. Click **Export**.
7. The system will process your export and show a progress bar with time elapsed, time remaining, and completion percentage.
8. Once complete, you'll see "Export complete. Download here.". Click the download link.
9. Confluence will generate a ZIP file containing your exported content.

## Import Confluence content

Once you have your exported ZIP file:

1. Go to the **Imports** section in your Plane workspace.
2. Click **Import** next to the Confluence option.
3. On the **Select Destination** step, set the options below, then click **Next**.

   ![Select Destination step of the Confluence importer, with Export format set to XML, Destination Type set to Wiki, and Create collection automatically selected; Upload Confluence Exported ZIP is the next step](/images/importers/confluence/confluence-select-destination.webp#border)
   - **Export format**: choose **XML** or **HTML**. XML is selected by default; choose **HTML** only when importing a legacy HTML export.
   - **Destination Type**: choose where the pages go. See [Choose a destination](#choose-a-destination).

4. On the **Upload Confluence Exported ZIP** step, add your export in one of two ways:
   - Drop the ZIP file in the upload area, or click **Select File** and pick it. The upload starts as soon as you choose the file, and a progress bar shows how far it has got. Keep the window open until you see "Upload complete!", then click **Start Import**.
   - Under **Import from URL**, paste the public URL of your ZIP export, then click **Upload**. The URL must start with `https://`. The import starts straight away, so there is no separate **Start Import** click.
5. The import runs in phases. Once finished, the status changes to "Finished".
6. After the import completes, your Confluence pages are in the destination you chose. The page hierarchy from Confluence is preserved, with main pages and their subpages organized in the same structure.

::: tip Resume an interrupted upload
If you leave the page before a file upload finishes, the upload step shows **Continue your upload** with the percentage already sent and the file name. Select the same ZIP file again to carry on from where it stopped, or click **Discard** to start over.
:::

### Choose a destination

**Destination Type** offers up to three options:

| Destination   | Where the pages go                                                                      | When it appears                             |
| ------------- | --------------------------------------------------------------------------------------- | ------------------------------------------- |
| **Wiki**      | The workspace [Wiki](/pages/wiki), organized in a collection                            | When Wiki is available in your workspace    |
| **Project**   | The project's pages. After you pick **Project**, choose one in **Select Project**       | Always                                      |
| **Teamspace** | The teamspace's pages. After you pick **Teamspace**, choose one in **Select Teamspace** | When [Teamspaces](/teamspaces) is turned on |

Plane selects **Wiki** by default when it is available, and **Project** otherwise. **Select Project** lists the projects you have joined, and **Select Teamspace** lists the teamspaces you belong to. You can't continue until you pick one.

When you choose **Wiki**, also choose how Plane handles the collection:

- **Create collection automatically**: Plane creates a new collection from the Confluence space details, named after the space.
- **Import to an existing collection**: pick a collection from the **Select collection** dropdown. The dropdown is disabled when your workspace has no collections.

For a project or teamspace destination, Plane doesn't create a collection. Pages go directly into that project or teamspace.

<!-- SCREENSHOT NEEDED: Select Destination step of the Confluence importer with Destination Type set to Project and the Select Project dropdown open -->

## Imported fields

How Confluence elements are handled depends on the export format. XML is the default, and the table that follows is for XML exports. The HTML table is for legacy HTML exports.

### XML export

An XML import also brings in the people, comments, diagrams and HTML content around your pages:

- **Users**: Plane adds the people in the export to your workspace as inactive members. People who are already workspace members keep their current status. For a project or teamspace destination, they are also added to that project or teamspace. A person without an email address in the export is skipped, and their content is attributed to you, the person who ran the import.
- **Comments**: page comments are imported as page comments. Replies become top-level comments, so threads are not kept. Inline comments stay attached to the text they were written on, and keep their resolved state.
- **Attachments**: files are uploaded to Plane and shown as attachment cards where the page embeds them.
- **Gliffy diagrams**: imported as [Draw.io diagrams](/pages/editor-blocks#draw-io-diagrams) you can edit. When Plane can't convert a diagram, it imports the diagram's image instead.
- **HTML macros**: the content of **HTML** macros (including the HTML for Confluence app) is imported as an [HTML artifact](/pages/editor-blocks#html-artifact).

| Confluence                                                                   | Plane                                                                                      |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Text and background colors                                                   | Text and background colors                                                                 |
| Subpages                                                                     | Nested pages                                                                               |
| Page layouts with several columns                                            | [Columns](/pages/editor-blocks#columns)                                                    |
| Expand macros                                                                | [Toggle](/pages/editor-blocks#toggle) blocks                                               |
| Info, note, tip, warning and panel macros                                    | Callouts                                                                                   |
| Code and no-format macros                                                    | Code blocks                                                                                |
| Task lists                                                                   | To-do lists                                                                                |
| Math macros (LaTeX Math, Easy Math)                                          | Block and inline equations                                                                 |
| Status macros                                                                | Plain text with the status label. The color is not kept.                                   |
| Links to other Confluence pages                                              | Links to the imported pages. Links that Confluence shows as cards become page cards.       |
| Embedded external links (Loom, YouTube, Figma)                               | [Embed](/pages/editor-blocks#embed) blocks                                                 |
| Attached files (file viewer macros)                                          | Attachment cards                                                                           |
| User mentions                                                                | Mentions of the imported members. A mention of a person Plane could not import is removed. |
| Other macros Plane does not support                                          | A warning callout with the macro name, its parameters and any content inside it            |
| Table of contents, page tree, recently updated and similar navigation macros | Removed                                                                                    |

### HTML export (legacy)

| Confluence                 | Plane                               |
| -------------------------- | ----------------------------------- |
| Markdown                   | Markdown                            |
| Videos                     | Links                               |
| Embeds                     | Links                               |
| Attachments                | Links                               |
| Text and background colors | Text and background colors          |
| Links                      | Links                               |
| Subpages                   | Nested pages                        |
| Page mentions              | Links                               |
| User mentions              | Link (Atlassian user)               |
| Table background colors    | Not imported                        |
| Block highlight            | Text highlight (not supported)      |
| Columns                    | Rendered Vertically (not supported) |
| Comments                   | Not supported                       |
| Databases                  | Tables                              |
| Collapsible                | Callout                             |
