---
title: Trash
description: Deleted work items and pages go to Trash, where you can restore them or delete them for good within 60 days.
keywords:
  [
    trash,
    restore deleted work item,
    restore deleted page,
    recover deleted,
    undo delete,
    permanently delete,
    empty trash,
    retention,
    wiki trash,
  ]
---

# Trash

When you delete a work item or a page, Plane moves it to Trash instead of removing it right away. It stays there for 60 days. Until then you can restore it to where it was, or delete it permanently.

## What goes to Trash

- **Work items**, including epics, sub-work items, and work items deleted from [Intake](/intake/overview).
- **Pages**: wiki pages, project pages, and teamspace pages.

Projects, cycles, modules, and views don't use Trash yet. Deleting one of those is still permanent. Deleting a project doesn't add its work items or pages to Trash either.

Everything that belongs to the item goes with it: comments, attachments, links, and property values. Deleting through the [Plane API](https://developers.plane.so/api-reference/introduction) moves items to Trash too.

### Sub-work items and nested pages

Deleting a parent moves everything nested under it to Trash as one item:

- Deleting a work item moves all of its sub-work items, at every level, along with it.
- Deleting a page moves all of its [nested pages](/pages/nested-pages) along with it, including nested pages other people created and private ones.

Only the item you deleted appears as a row in Trash. Restoring it brings the whole tree back. To keep a sub-work item or nested page out of Trash, move it out of its parent before you delete the parent.

A sub-work item or nested page you deleted on its own before you deleted its parent keeps its own row in Trash. It doesn't come back when you restore the parent.

## Move an item to Trash

Deleting works the same way it always has. The action and the confirmation now say **Move to trash**.

1. Open the work item or page, or right-click it in a list.
2. Click the **•••** menu and choose **Move to trash**.
3. In the confirmation dialog, click **Move to trash**.

If the item has sub-work items or nested pages, the dialog says they'll move to Trash with it.

After a work item moves, Plane shows "WEB-42 moved to trash", with your work item's ID, and a **View** button that opens Trash. After a page moves, Plane shows "Moved to trash".

You can also move work items to Trash in bulk from [bulk operations](/core-concepts/issues/bulk-ops), from [Power K](/core-concepts/power-k), or by dragging a card onto the drop zone in the board layout. Moving several pages at once shows the full list of pages, and the total count, before you confirm.

Pages no longer need to be archived before you delete them.

## Open Trash

There are two Trash lists:

| Trash               | Where to find it                                                                                                                                   | What it lists                                   |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| **Workspace Trash** | **Trash** in the workspace sidebar, or in the **More** menu if you haven't pinned it. You can also choose **Trash** from a project's **•••** menu. | Work items, project pages, and teamspace pages. |
| **Wiki Trash**      | **Trash** in the wiki sidebar, under **Archived**.                                                                                                 | Wiki pages.                                     |

To keep Trash in your sidebar, see [Customize navigation](/workspaces-and-users/customize-navigation).

Each row shows:

- **Title** of the item. Pages without a title show as "Untitled".
- **Entity**: **Work item** or **Page**.
- **Deleted from**: the project, teamspace, collection, or parent page the item was in.
- **Deleted on**: when it moved to Trash.
- **Deleted by**: who moved it.

Search by title with the search box. Use **Sort by** to order the list by **Name** or **Date trashed**, ascending or descending. The newest items come first by default. Plane remembers your sort order for each Trash list.

You only see items you could open if they weren't deleted. Work items in projects you can't access, [restricted work items](/work-items/work-item-security) outside your audience, and pages you don't have access to don't appear, even for admins.

## Restore an item

1. Open Trash and find the item.
2. Click the **•••** menu on its row and choose **Restore**.

Plane shows "Work item “Fix login timeout” restored successfully", with the item's type and title. The item goes back to the project, parent work item, collection, or parent page it was deleted from, with everything that moved to Trash with it.

### Restore several items at once

1. Select the rows you want.
2. In the bar that appears, click **Restore**.

The bar shows how many items you selected and how many of them you can act on. It only restores the items you're allowed to restore. If you can't act on any of the selected items, it says "You can only restore or delete items you moved to trash, or pages you own."

If you select a parent and its child together, Plane restores the parent first, so the child can follow.

### What comes back

Most things come back exactly as they were. A few links depend on what changed while the item was in Trash:

- **Cycles.** A work item doesn't go back into a cycle that was completed while it was in Trash.
- **Assignees.** Assignees who are no longer members of the project aren't restored.
- **States, types, and estimates.** If the work item's state was deleted, it moves to the project's default state. If its work item type was deleted, it gets the project's default type. If its estimate point was deleted, the estimate is cleared.
- **Collections.** A wiki page whose collection was deleted comes back in the [General collection](/pages/collections#the-general-collection).
- **Parent pages.** A nested page whose parent page was permanently deleted comes back as a top-level page in the same place.
- **Sharing.** A page comes back shared only with people who are still in the workspace. Favorites and published links come back with it.

When a work item comes back without a cycle or an assignee, Plane shows "Restored without some links" and names what didn't come back. The work item's activity records the deletion, the restore, and anything that wasn't restored.

### When an item can't be restored

An item can't go back if the place it came from isn't there. Plane leaves it in Trash and tells you why:

| Situation                                                 | Message                                                                                                                         |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| The parent work item is in Trash                          | "Its parent work item is in trash. Restore the parent first, then restore this work item."                                      |
| The parent page is in Trash                               | "Its parent page is in trash. Restore the parent page first, then restore this page."                                           |
| The parent work item was permanently deleted              | "Its parent was permanently deleted, so there's nowhere to restore this work item. You can remove it from the trash."           |
| The project or parent work item was deleted outside Trash | "Its project or parent work item was deleted, so there's nowhere to restore this work item. You can remove it from the trash."  |
| The page's project, teamspace, or parent page was deleted | "Its project, teamspace or parent page was deleted, so there's nowhere to restore this page. You can remove it from the trash." |

If you restore several items and some can't go back, Plane shows "Some items can't be restored" with the number restored, the number left in Trash, and the reason for each one.

## Delete items permanently

Permanently deleting an item removes it and everything that moved to Trash with it. You can't undo it.

1. Click the **•••** menu on the item's row and choose **Delete permanently**. To delete several items, select them and click **Delete permanently** in the bar.
2. Type `confirm` in the dialog.
3. Click **Delete permanently**.

Plane shows "Work item “Fix login timeout” permanently deleted." The deletion finishes in the background. If it fails, the row shows **Couldn't delete**. Delete it again, or restore it.

### Empty trash

**Empty trash** permanently deletes every item in the Trash list you have open that you're allowed to delete. Emptying the workspace Trash doesn't touch the wiki Trash, and the other way around.

1. Click **Empty trash** next to the retention banner.
2. Type `confirm` and confirm.

Owners and admins empty everything they can see. Members delete only the items they moved to Trash and the pages they own. Everything else stays in Trash.

## How long items stay in Trash

Items stay in Trash for 60 days from the day they were deleted. A nightly job then deletes them permanently. The banner at the top of Trash shows the number of days.

<!-- HOLD: Retention on self-hosted instances. The period comes from the instance setting TRASH_RETENTION_DAYS (default 60), and the nightly purge only runs when TRASH_PURGE_ENABLED=1, which defaults to off in apps/api/plane/settings/common.py. Confirm what self-hosted instances ship with and whether to document either variable here. Needs verification. -->

Work items and pages in Trash can't be restored once their project is deleted. When Plane permanently removes the deleted project, it removes them too, however long they've been in Trash.

## Who can do what

| Role             | Open Trash | Restore and permanently delete                                    |
| ---------------- | :--------: | ----------------------------------------------------------------- |
| Workspace Owner  |    Yes     | Any item they can see                                             |
| Workspace Admin  |    Yes     | Any item they can see                                             |
| Workspace Member |    Yes     | Items they moved to Trash, and pages they own, whoever moved them |
| Workspace Guest  |     No     | Nothing                                                           |

Guests can still delete the items they're allowed to delete, but they can't open Trash. Their confirmation dialog says "A workspace admin can restore items in the trash within 60 days."

Rows you can see but can't act on have no **•••** menu.

[Custom roles](/roles-and-permissions/custom-roles) get the Trash access their [permission scheme](/roles-and-permissions/permission-schemes) grants. A role that can view Trash but not manage it can see items but can't restore or delete them.

<!-- HOLD: The exact names of the Trash permissions in the permission scheme editor. The backend defines trash:view and trash:manage (apps/api/plane/permissions/definitions.py), but no UI label was found. Needs verification. -->

## Related pages

- [Create and manage work items](/work-items/create-and-manage-work-items#delete-a-work-item)
- [Organize pages](/pages/organize-pages#delete-a-page)
- [Nested pages](/pages/nested-pages)
- [Member roles](/roles-and-permissions/member-roles)
