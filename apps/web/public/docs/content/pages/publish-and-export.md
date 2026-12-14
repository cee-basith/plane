---
title: Publish and export
description: Publish a page to the web with a public link, and export pages as PDF, Word, or Markdown, including their nested pages.
---

# Publish and export

Two ways to get a page in front of people outside Plane: publish it to a public link, or export it as a file.

## Publish a page <Badge type="info" text="Pro" />

Publishing gives a page a public web link. Anyone with the link can read the page without a Plane account. Use it for release notes, public documentation, or updates for clients and stakeholders.

You can publish project pages and wiki pages. Teamspace pages can't be published.

1. Open the page and click **Share** at the top right, then open the **Publish** tab. If you can publish the page but can't share it, the button reads **Publish** and the dialog opens on the Publish tab.
2. Click **Publish** in the dialog.
3. The dialog shows the page's public link with a copy icon and an open icon, and the note **Anyone with the link can access**. A **Live** badge appears next to the header button, and a green dot appears on the **Publish** tab. Click the copy icon to share the link, or **View site** to open it.

   ![Publish tab of the Share dialog for Mobile 3.8 release notes: the page's public link on sites.plane.so with copy and open icons, Anyone with the link can access, and Unpublish, Cancel and View site buttons](/images/pages/publish-and-export/publish-page-dialog.webp#border)

To take the page down, open the dialog again and click **Unpublish**. If the header button reads **Unpublish**, click it to open the dialog.

Things to know:

- Publishing a page also publishes its [nested pages](/pages/nested-pages), and nested pages you add later are published too. Unpublishing works the same way.
- Archiving a page unpublishes it.
- The published page is read-only. Comments aren't shown and visitors can't add any.
- A [synced block](/pages/synced-blocks) copy on a published page shows its content only if the source page is published too.
- Visitors can copy the page's link, or report the page to Plane from its **•••** menu. See [Report a published page](/pages/report-page).
- Page owners can always publish their pages. Admins can publish any page they can see.

## Export a page

Open the page's **•••** menu and choose **Export**. Then pick your options:

- **Format.** **PDF**, **Word (DOCX)**, or **Markdown**.
- **Content.** **Everything**, or **No images** to leave images out.
- **Page format.** For PDF, pick a page size: **A4**, **A3**, **A2**, **Letter**, **Legal**, or **Tabloid**.
- **Include nested pages.** For PDF and Word, turn this on to export the page and all of its nested pages. It only appears when the page has nested pages, and it's off by default.

![Export page dialog with Format set to PDF, Content set to Everything, Page format set to A4, Include nested pages turned on, and Cancel and Export buttons](/images/pages/publish-and-export/export-page-dialog.webp#border)

Click **Export**. The dialog shows the export's progress, and the file downloads when it's ready. If the download doesn't start, click **Download**. When it finishes, click **Close** to dismiss the dialog. If the export fails, click **Try again**. Click **Cancel** to stop an export in progress. Leaving the page also cancels it, and Plane warns you first.

With **Include nested pages** on, you get a ZIP file with one document per page. An export can include up to 100 pages. For a bigger tree, export a smaller branch or turn off **Include nested pages**.

<!-- TODO(plan-tag): PAGE_DOCX_EXPORT. Confirm tier for Word (DOCX) export and add a <Badge>. -->

## Copy a page as Markdown

To paste a page somewhere else, choose **Copy markdown** from the **•••** menu. Plane copies the whole page to your clipboard as Markdown.

Both **Copy markdown** and the **Markdown** export format follow the same rules:

- The page title comes first, as a heading 1.
- To-do items become Markdown task list items, including to-dos nested inside other lists.
- Each work item embed becomes a link to the work item, in the form `[PROJ-12 Name](link) (State)`. The state is left off when the work item has none.
