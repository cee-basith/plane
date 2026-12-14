---
title: Import data from Notion
description: Import data from Notion to Plane.
---

# Notion importer <Badge type="tip" text="Business" />

The Notion to Plane importer lets you transfer your Notion pages and content to Plane. This is useful when you want to bring your documentation, notes, and structured content from Notion into your Plane workspace as pages.

The importer takes exported Notion content and converts it into Plane pages. It preserves your page structure, including subpages, and maintains the hierarchical organization of your Notion workspace. You choose where the pages land: in the Wiki, in a project, or in a teamspace.

## Export your Notion content

1. Open the Notion page you want to export.
2. Click the three-dot menu (⋯) in the top-right corner of the page.
3. Select **Export** from the dropdown menu.
4. In the export dialog:

- **Export format**: Choose **HTML**
- **Include databases**: Select **Current view**
- **Include content**: Choose **Everything**
- **Include subpages**: Toggle this **ON**
- **Create folders for subpages**: Toggle this **ON**
- **Export comments**: Toggle this **OFF** (unless you want comments included)

::: info
Only HTML exports from Notion are supported. Make sure to select HTML as your export format.
:::

5. Click **Export**.
6. Notion will generate a ZIP file containing your exported content.

::: warning Nested ZIP files
Some Notion exports contain a nested ZIP file inside the main export ZIP. If your export has this structure, you'll need to extract the inner ZIP file before uploading to Plane.

To check and extract on Mac or Linux, run this in terminal:

```bash
unzip your-notion-export.zip
```

This will extract the contents, including any inner ZIP file. Upload the extracted inner ZIP file to Plane, not the outer one.
:::

## Import Notion content

Once you have your exported ZIP file:

1. Go to your Workspace settings.

2. Select **Imports** on the left pane and click **Import** next to Notion.

3. On the **Select Destination** step, choose where the pages go in **Destination Type**, then click **Next**. See [Choose a destination](#choose-a-destination).

4. On the **Upload Notion Exported ZIP** step, add your export in one of two ways:
   - Drop the ZIP file in the upload area, or click **Select File** and pick it. The upload starts as soon as you choose the file, and a progress bar shows how far it has got. Keep the window open until you see "Upload complete!".

     ![Upload Notion Exported ZIP step of the Notion importer, with an Upload Notion Export drop zone and a Select File button, an Import from URL field below it, and Back and Upload buttons; Select Destination is the step before it](/images/importers/notion/notion-upload-zip.webp#border)

   - Under **Import from URL**, paste the public URL of your ZIP export, then click **Upload**. The URL must start with `https://`. The import starts straight away, so skip the next step.

5. Click **Start Import** to begin processing your Notion data.
6. The import runs in phases. Once finished, the status changes to "Finished".

7. After the import completes, your Notion pages are in the destination you chose. The page hierarchy from Notion is preserved, with main pages and their nested pages organized in the same structure.

::: tip Resume an interrupted upload
If you leave the page before a file upload finishes, the upload step shows **Continue your upload** with the percentage already sent and the file name. Select the same ZIP file again to carry on from where it stopped, or click **Discard** to start over.
:::

### Choose a destination

**Destination Type** offers up to three options:

| Destination   | Where the pages go                                                                      | When it appears                             |
| ------------- | --------------------------------------------------------------------------------------- | ------------------------------------------- |
| **Wiki**      | The workspace [Wiki](/pages/wiki)                                                       | When Wiki is available in your workspace    |
| **Project**   | The project's pages. After you pick **Project**, choose one in **Select Project**       | Always                                      |
| **Teamspace** | The teamspace's pages. After you pick **Teamspace**, choose one in **Select Teamspace** | When [Teamspaces](/teamspaces) is turned on |

Plane selects **Wiki** by default when it is available, and **Project** otherwise. **Select Project** lists the projects you have joined, and **Select Teamspace** lists the teamspaces you belong to. You can't continue until you pick one.

<!-- SCREENSHOT NEEDED: Select Destination step of the Notion importer with Destination Type set to Teamspace and the Select Teamspace dropdown open -->

## Imported blocks

Here's how different Notion elements are handled during import:

| Notion                     | Plane                               |
| -------------------------- | ----------------------------------- |
| Markdown                   | Markdown                            |
| Videos                     | Links                               |
| Embeds                     | Links                               |
| Attachments                | Links                               |
| Text and background colors | Text and background colors          |
| Page icons                 | Page icons                          |
| Page banner                | Not imported                        |
| Links                      | Links                               |
| Subpages                   | Nested pages                        |
| Page mentions              | Links                               |
| User mentions              | Text (Not imported)                 |
| Table background colors    | Not imported                        |
| Block highlight            | Text Highlight (not supported)      |
| Columns                    | Rendered vertically (not supported) |
| Comments                   | Not supported                       |
| Databases                  | Tables                              |
