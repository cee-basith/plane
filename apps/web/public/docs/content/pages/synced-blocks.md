---
title: Synced blocks
description: Write a block of content once in the wiki and show it on other wiki pages. Copies update when the source changes, and you can unsync a copy or the whole block at any time.
keywords:
  [
    synced blocks,
    synced block,
    reusable content,
    sync content across pages,
    wiki,
    unsync,
    edit content from source,
    transclusion,
  ]
---

# Synced blocks <Badge type="warning" text="Enterprise Grid" />

A synced block is content you write once and show on several wiki pages. You edit it in one place, the source, and every copy on other pages updates to match. Use synced blocks for text that repeats across pages, such as a support contact, a release checklist, or a policy summary.

Synced blocks work in wiki pages only. You can't create or paste them in project pages, teamspace pages, page templates, work items, or comments.

## How synced blocks work

Every synced block has one source and any number of copies.

- **The source** lives on one page. You edit it there like any other content.
- **A copy** is read-only. It shows the source's current content and updates when the source changes. You can't type into it.

Each copy shows content only to people who can see the source page. Someone who can open the copy's page but not the source page sees **No access** instead.

## Create a synced block

1. In a wiki page, type `/synced` on an empty line at the top level of the page.
2. Choose **Synced block**. It's in the **Advanced** group of the `/` menu.
3. Write the content inside the block.

An empty source shows a hint. When you can edit the page, it reads **Add content to sync it everywhere this block appears**. When the page is read-only, it reads **Content added to the source block will appear here**. The hint is hidden while your cursor is in the empty line. A copy of a source that is still empty shows the read-only hint too.

The command doesn't appear inside lists, tables, columns, tabs, toggles, or other containers. A synced block always sits at the top level of a page.

### What a synced block can hold

A synced block holds text, headings, numbered lists, bulleted lists, and to-do lists. Inside the block you can use bold, italic, underline, strikethrough, inline code, text and background colors, links, emoji, and comments.

Inside a synced block, the `/` menu only shows **Text**, **Heading 1** to **Heading 6**, the three list types, and the color options. Anything else you paste or drop into the block, such as an image, a table, or a callout, is removed.

## Add a copy to another page

1. Hover over the source and click the **Copy synced block** icon in its toolbar. Plane shows **Synced block copied** with **Now you can paste it to any page to sync content.**
2. Open another wiki page and paste.

The pasted block is a copy, linked to the source. You can paste the same block on as many pages as you like, and more than once on the same page.

Some things to know:

- The copy icon stays unavailable for a moment after you create a block, until Plane has saved it.
- Selecting the source and copying it the usual way, with `Ctrl+C` or `Cmd+C`, also pastes as a copy. Each block has only one source, so a paste never creates a second one.
- Cutting a source and pasting it elsewhere on the same page moves the source.
- If you paste a synced block into a project page, teamspace page, work item, or comment, Plane removes it and shows **Unable to paste synced block** with **Synced block is not supported here yet.**
- Pasting into another app gives you the block's plain text.

## The synced block toolbar

Hover over a source or a copy to show its toolbar.

- **The label** reads **Edit source** on a source. On a copy, it shows how many other places use the block, for example **Synced to 3 other locations**. It reads **Synced block** while the count loads or when the block isn't used anywhere else. Click it to see where the block is used. See [See where a block is used](#see-where-a-block-is-used).
- **Copy synced block** copies the block so you can paste a copy elsewhere.
- **•••** opens the block's menu. The items depend on whether it's a source or a copy and on what you're allowed to do.

The bottom of the **•••** menu shows **Created by** with the block's creator and the date, and **Edited by** with the person who last changed the content and the date.

### Menu items on a source

| Item           | What it does                                                                         | Who sees it                                                                              |
| -------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |
| **Unsync all** | Turns the source and every copy into regular content. See [Unsync all](#unsync-all). | The block's creator. See [Who can unsync all](#who-can-unsync-all-or-delete-the-source). |
| **Copy link**  | Copies a link that opens the page at this block.                                     | Everyone                                                                                 |
| **Duplicate**  | Adds a new, separate synced block with the same content below this one.              | People who can edit the page                                                             |
| **Delete**     | Deletes the source. See [Delete the source](#delete-the-source).                     | The block's creator                                                                      |

### Menu items on a copy

| Item                         | What it does                                                                   | Who sees it                         |
| ---------------------------- | ------------------------------------------------------------------------------ | ----------------------------------- |
| **Unsync**                   | Turns this copy into regular content. See [Unsync one copy](#unsync-one-copy). | People who can edit the page        |
| **Edit content from source** | Opens the source page, scrolls to the source, and places your cursor in it.    | People who can edit the source page |
| **Copy link**                | Copies a link that opens the page at this block.                               | Everyone                            |
| **Duplicate**                | Adds another copy of the same block below this one.                            | People who can edit the page        |
| **Delete**                   | Removes this copy from the page. The source and other copies stay as they are. | People who can edit the page        |

## Edit a synced block

Edit the source. Copies on other pages update as you type, without a reload.

From a copy, open the **•••** menu and choose **Edit content from source**. Plane opens the source page with your cursor in the block. This item only appears when you can edit the source page, and not when that page is locked or archived.

## See where a block is used

Click the label in the block's toolbar to open the **Synced to** list.

- The source page comes first, marked **Source**. The page you're on is marked **This page**. When you're on the source page, its row carries both tags.
- Click a page to open it at the block. Clicking **This page** scrolls to the block on the current page.
- Pages you can't see aren't named. They're counted at the end, for example **2 more private pages**.
- A warning icon next to the label, and the message **Viewership permission is different from the source page. Some user might not have access**, mean the source page isn't open to everyone who can see the copies. People who can't see the source page see **No access** in place of the copy. The warning never shows when you're on the source page itself.

Click **Load more** at the end of the list when the block is used on many pages.

<!-- SCREENSHOT NEEDED: the Synced to list open from a copy's toolbar, showing the source page with the Source badge, the current page with the This page badge, another wiki page, and a "1 more private page" row. -->

## Unsync one copy

Unsyncing a copy turns it into regular content you can edit. It keeps the content it showed and stops following the source. The source and other copies aren't affected.

1. Hover over the copy and open its **•••** menu.
2. Choose **Unsync**.
3. In **Unsync this block?**, click **Unsync block**.

To undo it right away, use `Ctrl+Z` or `Cmd+Z`.

## Unsync all

Unsync all ends the synced block everywhere. The source and every copy become regular, independent content with the source's latest content.

1. Hover over the source and open its **•••** menu.
2. Choose **Unsync all**.
3. In **Unsync source block?**, click **Unsync block**. The dialog says how many other locations the block is synced to.

If the block isn't used anywhere else, Plane unsyncs it without asking. Copies on other pages are converted in the background, so a page that's open somewhere else can take a moment to update.

If Plane can't unsync the block, you see **Couldn't unsync this block** with **Nothing was changed. Try again.**

## Delete the source

Deleting the source removes it from its page. Every copy turns into regular content with the source's latest content, so no text is lost.

1. Select the source and press `Backspace` or `Delete`, or choose **Delete** from its **•••** menu.
2. In **Delete source synced block?**, click **Delete & unsync copies**. The dialog says how many other pages the block is synced to.

If the block isn't used anywhere else, Plane deletes it without asking. If the delete fails, you see **Couldn't delete this block** with **Nothing was changed. Try again.**

Only the people who can [unsync all](#who-can-unsync-all-or-delete-the-source) can delete a source. For everyone else, **Delete** isn't in the menu and the keyboard doesn't remove the source.

## Who can unsync all or delete the source

Only the person who created the block can unsync all or delete the source, and only while they can edit the source page. The source page can't be locked or archived.

If the creator is no longer an active member of the workspace, workspace Owners and Admins who can edit the source page can do it instead.

Anyone who can edit a page can create synced blocks on it, paste copies into it, and unsync or delete the copies on it. For who can edit which wiki pages, see [Access and sharing](/pages/access-and-sharing#who-can-do-what).

## When a copy can't show its content

| What you see                                                               | Why                                                                                                                                                                   |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **No access** with **You don't have access to this synced block**          | You can't see the source page. Nothing about that page is shown.                                                                                                      |
| **The page with the source synced block has been archived.**               | The source page is archived. If you can open the archived page, **View archived page** opens it in a new tab.                                                         |
| **The page with the source synced block has been deleted.**                | The source page is in the trash.                                                                                                                                      |
| **The source of this synced block was removed. Showing the last content.** | Someone removed the source from its page without unsyncing it, for example with undo. The copy keeps its last content. Putting the source back reconnects the copies. |
| **This synced block isn't available.**                                     | The block no longer exists, for example because its source page was deleted permanently.                                                                              |
| **Couldn't load this synced block.** with **Try again**                    | Plane couldn't reach the server. Click **Try again**.                                                                                                                 |

## Synced blocks elsewhere in Plane

- **Duplicated pages, templates, and restored versions.** A page can hold the source of a block only once. When a source turns up on another page, for example after you duplicate a page or restore an older version, it becomes a copy of the original.
- **Moving pages.** A wiki page with synced blocks, or with nested pages that have them, can't be moved out of the wiki. Plane shows **Can't move page** with **Pages with synced blocks can't be moved out of the wiki. Unsync the blocks first.**
- **Version history.** In [version history](/pages/version-history), copies show the source's current content, not the content they showed at the time of that version.
- **Publishing.** On a [published page](/pages/publish-and-export#publish-a-page), visitors see a copy's content only if the source page is published too.
- **Export.** When you export a page as PDF or Word, copies are exported with their content, as long as you can see the source page.

<!-- HOLD: Markdown export and Copy markdown build Markdown in the browser from the page HTML, and a copy holds no content in that HTML. Confirm what a copy becomes in a Markdown export and in Copy markdown before documenting it. Needs verification. -->

- **Mobile app.** You can't create synced blocks in the mobile app.

<!-- HOLD: The mobile editor flags synced blocks: sources show their content and copies show a placeholder, per plane-ee docs/synced-blocks/architecture.md. Confirm what a copy looks like on mobile. Needs verification. -->
