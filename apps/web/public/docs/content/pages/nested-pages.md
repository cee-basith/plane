---
title: Nested pages
description: Build a hierarchy of parent and child pages in projects, the wiki, and teamspaces, and learn what child pages inherit from their parent.
---

# Nested pages <Badge type="tip" text="Business" />

Nested pages let you put pages inside other pages, the way you'd put files in folders. A handbook can hold a page per team, and each team page can hold its own runbooks. There's no limit on how deep the hierarchy goes.

Nested pages work in project pages, wiki pages, and teamspace pages.

![Release runbook open in the wiki, with the sidebar tree showing it nested under Mobile team and Engineering handbook in the Engineering collection](/images/pages/nested-pages/nested-pages-hero.webp#border)

## Create a nested page

**From the editor.** In the parent page, type `/page` and press `Enter`. Plane creates a new page inside the current one and adds a block for it where your cursor is. Click the block to open the new page.

![Mobile team wiki page with three nested page blocks and /page typed below them, with the slash menu showing Page highlighted above Link pages and Table of contents](/images/pages/nested-pages/page-slash-command.webp#border)

**From the wiki sidebar.** Hover over a page and click **+**. Plane creates a page nested under it and opens it.

## What a nested page inherits

A new nested page starts with its parent's settings, and some changes to the parent flow down to every page beneath it.

| Setting                                                                 | When you create a nested page | When you change the parent later                            |
| ----------------------------------------------------------------------- | ----------------------------- | ----------------------------------------------------------- |
| [Public or private](/pages/access-and-sharing#public-and-private-pages) | Same as the parent            | All nested pages change with it                             |
| [Shares](/pages/access-and-sharing#share-a-private-wiki-page) (wiki)    | Gets the parent's shares      | Shares apply to all nested pages                            |
| [Published](/pages/publish-and-export#publish-a-page)                   | Published if the parent is    | Publishing or unpublishing the parent includes nested pages |
| [Collection](/pages/collections) (wiki)                                 | Same collection as the parent | Moving the parent moves its nested pages                    |
| Archived                                                                | n/a                           | Archiving the parent archives all nested pages              |
| Locked                                                                  | n/a                           | You can choose to lock or unlock all nested pages too       |

When you move a page under a new parent, it takes on that parent's shares, and its published state follows the new parent.

Because of this, you can't share one nested page on its own. Share the top-level page instead.

## Rearrange the hierarchy

Drag a page to change where it sits:

- In the **wiki sidebar**, drag a page onto another page to nest it, or between pages to move it up a level or reorder it.
- In a **project page list**, drag a page onto another page to nest it.
- In the **editor**, drag a page from the sidebar onto a nested page block to move it under that page.
- In the **Move page** dialog, pick the project, teamspace, or collection the page is already in to move it out to the top level. See [Move a nested page to the top level](/pages/organize-pages#move-a-nested-page-to-the-top-level).

<Clip src="/images/pages/nested-pages/drag-page-to-nest.mp4" poster="/images/pages/nested-pages/drag-page-to-nest.poster.webp" alt="In the wiki sidebar, Code review guidelines is dragged onto Mobile team and appears nested under it, above Release runbook, On-call guide and Device test matrix" />

If the move changes who can see the page, for example dropping a private page under a public one, Plane asks you to confirm first. A page can't be dropped into one of its own nested pages.

## Find your way around

- The wiki sidebar and the project page list show nested pages indented under their parent. Click the arrow next to a page to expand or collapse it.
- Breadcrumbs at the top of each page show the full path. Click any part of the path to go there.
- The **Nested pages** column in a [collection](/pages/collections#work-in-a-collection) and the count in [page analytics](/pages/page-analytics) show how many pages sit under a page.

## Work with nested page blocks

Each nested page appears as a block in its parent. From the block you can open the page, archive it, or delete it.

Deleting a nested page block asks whether to delete the page itself. Confirming moves the page and every page nested under it to [Trash](/workspaces/trash), where you can restore them for 60 days.

## Archive, restore, and delete

- Archiving a parent archives every page beneath it. Restoring the parent brings them back.
- You can't restore a nested page while its parent is archived. Restore the parent first.
- Deleting a page, archived or not, moves it and all of its nested pages to [Trash](/workspaces/trash). Restoring it from Trash brings the nested pages back with it.
- A nested page whose parent was permanently deleted comes back from Trash as a top-level page in the same place.

See [Organize pages](/pages/organize-pages#archive-a-page) and [Trash](/workspaces/trash) for the details.

## Export a page and its nested pages

When you [export](/pages/publish-and-export#export-a-page) a page that has nested pages to PDF or Word, turn on **Include nested pages** to get the whole tree in one ZIP file.

## If your plan doesn't include nested pages

Nested pages you already have stay in place, but they become read-only. A banner on each one says **Nested pages require a paid plan**. Click **Download data** to get a copy of the page by email, or upgrade to edit them again.
