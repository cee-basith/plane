---
title: Organize pages
description: Find, sort, and filter pages, and keep them tidy with favorites, moving, duplicating, archiving, and deleting.
---

# Organize pages

This page covers finding pages and the everyday actions you take on them. For the bigger organizing tools, see:

- [Nested pages](/pages/nested-pages) to build a hierarchy of pages and sub-pages.
- [Collections](/pages/collections) to group wiki pages into folders.
- [Page labels](/pages/page-labels) to tag pages and filter by tag.

## Where the actions are

An open page has a row of icons in its header and a **•••** menu.

| In the page header                                                          | In the **•••** menu                                                                                                                                                                                                       |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Lock**, **Copy link**, **Favorite**, **Comments**, **Share**, **Publish** | **Full width**, **Sticky toolbar**, **Copy markdown**, **Version history**, **Analytics**, **Make a copy**, **Move page**, **Make private** or **Make public**, **Export**, **Archive** or **Restore**, **Move to trash** |

![Onboarding redesign spec header with Share, Unsubscribe and lock, link, star and comment icons, and the ••• menu open with Full width, Sticky toolbar, Copy markdown, Version history, Analytics, Make a copy, Move page, Make private, Export and Archive](/images/pages/organize-pages/page-options-menu.webp#border)

**Share** also shows on project pages you own. There it only has the switch between **Private** and **Everyone in the project**. Sharing with specific members is for wiki pages. See [Access and sharing](/pages/access-and-sharing#change-a-page-s-access).

In a page list, each row has its own menu with **Open in new tab**, **Copy link**, **Make a copy**, **Move**, **Lock**, **Make private** or **Make public**, **Archive**, and **Move to trash**. You can also right-click a row.

## Find pages

### Project and teamspace page lists

A project's **Pages** section has three tabs: **Public**, **Private**, and **Archives**. Teamspaces have **Public** and **Archived** only.

- **Search** matches page titles, not page content.
- **Sort** by **Name**, **Date created**, or **Date modified**, ascending or descending.
- **Filters** narrow the list by **Favorites**, **Created date**, **Created by**, and [**Labels**](/pages/page-labels).

![Mobile App Pages on the Public tab with the Filters menu open, listing Favorites, Created date, Created by and Labels](/images/pages/organize-pages/page-list-filters.webp#border)

Plane remembers your sort and filters in this browser.

### The wiki

Open [Library](/pages/library) to browse collections and find recent, favorite, shared, or private pages. To see the pages in one collection, open that collection in the [wiki sidebar](/pages/wiki#the-wiki-sidebar).

### Everywhere

Use the command menu (`Cmd + K` on Mac, `Ctrl + K` on Windows) to search pages across the workspace.

## Favorite a page

Click the star in the page header, or press `Shift + F`. Favorites are personal. They don't change who can see the page.

Favorited pages show first in project page lists, match the **Favorites** filter, and appear in the wiki sidebar's **Favorites** section. Archiving a page removes it from everyone's favorites.

## Move a page <Badge type="info" text="Pro" />

Moving puts a page in a different place in the workspace.

1. Open the page's **•••** menu and choose **Move page**. In a page list, choose **Move** from the row's menu instead.
2. Search for the destination. Depending on where the page is now, you can pick another project, a teamspace, the wiki, or a specific wiki collection.

   ![Move page dialog for Push notifications v2 rollout plan, now in Mobile App, listing wiki collections and projects, with the Teamspaces group starting at the bottom of the scrolling list; Move is disabled until you pick a destination](/images/pages/organize-pages/move-page-dialog.webp#border)

3. Click **Move**.

What moves and what changes:

- The page's nested pages move with it.
- If the page was nested, it's detached from its parent and becomes a top-level page in the destination.
- Moving a page out of the wiki removes it from its collection and removes any shares on it.
- If you move a page into a wiki collection and it can't be added to that collection, the page still moves to the wiki and stays in **General**.

A page can't be moved while it's locked or archived. **Private and shared pages can't be moved to a teamspace**, because teamspace pages are always public. Make the page public first.

Page owners can always move their pages. Project and workspace Admins, and teamspace leads for teamspace pages, can move any page they can see.

### Move a nested page to the top level

To take a nested page out from under its parent without sending it somewhere else, open **Move page** and pick the project, teamspace, or wiki collection the page is already in. It's marked **Current** and only appears in the list when the page is nested. The hint under the list reads "Moves out of _parent page_ to the top level of this project." For a teamspace or a collection, it says so instead of "project".

Click **Move**. For a project or teamspace page, Plane shows **Moved to the top level** with an **Undo** button that puts the page back under its parent. If the move fails, Plane shows "Couldn't move the page to the top level. It's still nested under its parent page. Try again." A wiki page moves to the top level of its collection and Plane shows **Page moved successfully.** There's no **Undo** for it.

If you can edit a nested page in a project or teamspace page list but can't move pages between places, **Move** in the row's menu still works. The dialog then lists only the page's own project or teamspace.

## Duplicate a page

Choose **Make a copy** from the **•••** menu. Plane copies the page, all of its nested pages, and their images and attachments. Each copy gets " (Copy)" added to its title, and you become the owner of the copies. The copy stays in the same project, teamspace, or collection as the original.

Editing the copy doesn't change the original. Only the owner of a private page can duplicate it.

## Archive a page

Choose **Archive** from the **•••** menu, or press `Shift + R`. The page moves to **Archives** in the wiki sidebar and in a project's **Pages** section, or to the **Archived** tab in a teamspace. Archiving also:

- archives all of its nested pages
- unpublishes it if it was [published](/pages/publish-and-export#publish-a-page)
- removes it from everyone's favorites

Archived pages are read-only.

To bring a page back, open it and choose **Restore**. Its nested pages come back with it. You can't restore a nested page while its parent is still archived. Plane tells you so and offers **Go to parent page**, where you can restore the parent instead.

Page owners can always archive and restore their pages. Admins can archive any page, and so can teamspace leads for teamspace pages.

## Delete a page

Deleting a page moves it to [Trash](/workspaces/trash), where you can restore it for 60 days. You don't need to archive a page before you delete it.

1. Open the page, or find it in a page list.
2. Choose **Move to trash** from the **•••** menu.
3. Click **Move to trash** to confirm.

The page's nested pages move to Trash with it, in the wiki, in projects, and in teamspaces. That includes nested pages other people created and private ones. To keep a nested page, move it out of the page before you delete the page.

Wiki pages go to the wiki's Trash, which has its own **Trash** link in the wiki sidebar. Project and teamspace pages go to the workspace Trash. Restoring a page from Trash brings back its nested pages and puts it back where it was. See [Restore an item](/workspaces/trash#restore-an-item).

The people who can delete a page haven't changed. See [Access and sharing](/pages/access-and-sharing).

If you'd rather keep a copy, [export the page](/pages/publish-and-export#export-a-page) first.

## Keyboard shortcuts

These work while a page is open. On Windows and Linux, use `Ctrl` in place of `Cmd`.

| Action                          | Shortcut          |
| ------------------------------- | ----------------- |
| Lock or unlock                  | `Shift + L`       |
| Make public or private          | `Shift + A`       |
| Archive or restore              | `Shift + R`       |
| Add to or remove from favorites | `Shift + F`       |
| Copy page URL                   | `Cmd + Shift + ,` |
