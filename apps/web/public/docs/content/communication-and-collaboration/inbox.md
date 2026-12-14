---
title: Notifications Inbox
description: Learn how to use Plane's notifications inbox — filter by type, mark as read, snooze, archive, and use stacked notifications to quickly catch up on work item activity.
---

# Inbox

The Inbox is a space for tracking and managing updates to work items you're connected with. Whether you're assigned to a work item, its creator, mentioned in a discussion, or subscribed to its updates, you'll find everything here. It's where all your in-app notifications live.

The inbox has two tabs: **All** and **Mentions**. Each tracks its own unread count. The **Inbox** icon in the top navigation shows a red dot when either tab has unread notifications.

![Inbox in full view: the All tab with 5 unread and Mentions with 2, seven notification cards with actor avatars and relative times, and Group notifications by project open on the right at its comments from Jonas Weber and Daniel Kim](/images/communication-and-collaboration/inbox/inbox-hero.webp#border)

## Where to find Inbox

Click the **Inbox** icon in the top navigation to open the inbox. Clicking a notification opens the work item in a panel on the right — you stay in the inbox.

Use the **All** tab for everything except @-mentions — state changes, field updates, comments, assignments. Use the **Mentions** tab to see only notifications where someone @-tagged you.

::: tip Email notifications
All inbox notifications are also sent to your email by default. You can [customize your email notification preferences](/communication-and-collaboration/notifications#set-your-notification-preferences) in Profile Settings.
:::

### Manage notifications in your inbox

Hover over any notification card to reveal three action buttons:

- **Mark read / unread** — toggles the unread indicator
- **Archive** — removes it from your default view; you can still find archived notifications by turning on Show archived in the menu
- **Snooze** — hides it until a time you choose

To clear everything at once, use **Mark all as read** in the inbox header. To reload the list, click **Refresh** next to it.

### Search your notifications

Click the **Search** icon next to the filter icon to open the search box, then type. The list updates as you type and matches the notification text or the work item name. Click the **x** in the box to clear it, or click it again when the box is empty to close the search. Pressing `Escape` also closes it. While a search is active, a dot shows on the **Search** icon.

### Filter your notifications

Use the **filter icon** (**Inbox Filters**) to narrow your notifications. You can combine filters from different categories. Each category opens a submenu where you pick one or more options:

- **Connection** — how you're linked to the work item:
  - **Assigned to me** — notifications for work items where you're an assignee
  - **Created by me** — notifications for work items you created
  - **Subscribed by me** — notifications for items you're subscribed to but didn't create or get assigned to
- **Notification from** — the member whose action triggered the notification
- **Priority** — the priority of the work item
- **State group** — the state group of the work item: Backlog, Unstarted, Started, Completed or Cancelled
- **Assignee** — members assigned to the work item
- **Projects** — the project the work item belongs to
- **Work item type** — the type of the work item. This filter appears only when work item types are turned on for the workspace.

![Inbox Filters menu open under the filter icon with Connection, Notification from, Priority, State group, Assignee and Projects, and the Connection submenu showing Assigned to me, Created by me and Subscribed by me, none checked](/images/communication-and-collaboration/inbox/inbox-filters-menu.webp#border)

### Display options and sorting

Click the **Sort by** icon, next to the filter icon, to open the display options. The icon shows a count when any of these toggles is on:

- **Show unread** — only unread notifications
- **Show snoozed** — only snoozed notifications, including ones whose snooze time has already passed
- **Show archived** — only archived notifications

**Show snoozed** and **Show archived** can't both be on: turning one on turns the other off. **Show unread** can be combined with either.

Under **Sort by**, pick one order:

- **Most recent** (the default) — newest first
- **Oldest first**
- **Priority** — highest priority first, from Urgent down to None, with the newest first within each priority
- **Unread first** — unread notifications at the top. This option isn't offered while **Show unread** is on.

## Choose how the inbox opens

The inbox has two views:

- **Full Screen** (the default) — clicking the **Inbox** icon opens the inbox as its own page. The notification list is on the left and the selected work item opens on the right.
- **Compact** — clicking the **Inbox** icon opens the inbox as a popover over the page you're on.

To switch, click the **Select default view** icon in the inbox header and pick **Compact** or **Full Screen**. Plane saves your choice to your profile and uses it every time you open the inbox. In the compact view, you can also click the **Full Screen** icon in the header to open the full-page inbox.

## Notification card content

Each notification card shows:

- **Who did it** — the actor's avatar (or a bell icon for due date reminders)
- **What they did** — a one-line summary, e.g. "Alice added assignee Bob" or "Carol set due date to Jan 15"
- **Which work item** — the project identifier and sequence number, and the work item name
- **When** — a relative timestamp, e.g. "3 hours ago"
- **Unread dot** — a small coloured dot on the left edge when unread
- **Snoozed indicator** — if snoozed, the timestamp is replaced with "Till {date}, {time}"

## Snooze options

| Option  | Hides until               |
| ------- | ------------------------- |
| 1 day   | Tomorrow at the same time |
| 3 days  | Three days from now       |
| 5 days  | Five days from now        |
| 1 week  | One week from now         |
| 2 weeks | Two weeks from now        |
| Custom  | A date and time you pick  |

![Snooze menu open on the Notification badge count out of sync card with 1 day, 3 days, 5 days, 1 week, 2 weeks and Custom, below the card's speech-bubble (mark as read), archive and clock (snooze) icons](/images/communication-and-collaboration/inbox/notification-snooze-menu.webp#border)

## Stacked notifications <Badge type="info" text="Pro" />

Notifications are grouped by work item. Instead of one card per event, you get one card per work item covering all the changes to it.

The stacked card shows:

- The work item name and identifier
- Avatars of everyone who made changes
- An unread count badge for the group
- The time of the most recent notification

![Inbox list with the All and Mentions tabs and five stacked notification cards, each with the work item name and ID, the avatars of who made changes and the time of the latest one; four unread cards carry a count badge, and Notification badge count out of sync shows 3 with Daniel Kim's and Jonas Weber's avatars](/images/communication-and-collaboration/inbox/notification-cards.webp#border)

Hovering over a stacked card opens a preview showing all the individual changes inside it — each one with the actor, what changed, and when.

Clicking a stacked card marks all grouped notifications as read and, in full-page view, opens the work item with the relevant activity items scrolled into view and highlighted. The highlight fades after 5 seconds.

Actions on a stacked card — read/unread, archive, snooze — apply to all notifications in the group at once.

## See also

- [Subscribers](/communication-and-collaboration/subscribers)
- [Notifications](/communication-and-collaboration/notifications)
