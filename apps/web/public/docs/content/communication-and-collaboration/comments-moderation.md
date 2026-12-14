---
title: Comments moderation
description: Hide inappropriate comments and maintain healthy discussion with moderation controls.
---

# Comments moderation <Badge type="warning" text="Enterprise Grid" />

Comments moderation allows workspace and project admins to hide inappropriate comments from view. Hidden comments are archived but not deleted, they can be unhidden at any time.

## Hide a comment

You can hide comments on any work item, project page, wiki page, teamspace page, teamspace, or initiative.

1. Locate the comment you want to moderate.
2. Hover over the comment to reveal the comment actions menu.
3. Click the **three-dot menu** (⋯) button.
4. From the menu, click **Hide comment**.
5. A modal dialog appears asking you to select a reason.

   ![Hide this comment? dialog listing the reasons Abuse, Spam, Off-topic, Sensitive info and Other with their descriptions, Off-topic selected, and Cancel and Confirm buttons](/images/communication-and-collaboration/comments-moderation/hide-comment-dialog.webp#border)

6. Click **Confirm**.

The comment is now hidden from view.

### What happens when a comment is hidden

**For everyone viewing the work item**

- The comment disappears from the comment thread
- A **hidden comment banner** appears in its place.

**In the activity log**

- An activity entry records who hid the comment and when
- The hide reason is recorded

**The comment is never deleted**

- The original comment text is preserved in the database
- The comment author still sees their own comment (marked as hidden)
- The comment can be unhidden at any time

## Viewing a hidden comment

When a comment is hidden, everyone (including the comment author) sees a banner instead of the comment text.

![Comment thread with a banner reading Alex Morgan has hidden this comment and a Show button, between Ethan Brooks's and Aisha Bello's comments](/images/communication-and-collaboration/comments-moderation/hidden-comment-banner.webp#border)

**To temporarily view the hidden comment:**

1. Click **Show** on the hidden comment banner
2. The comment expands to show the full text
3. Click **Collapse** to collapse it again

## Unhiding a comment

1. Locate the **hidden comment banner**. If you expanded it with **Show**, click **Collapse** first.
1. Hover over the banner to reveal options.
1. Click the **three-dot menu** (⋯).
1. From the menu, click **Show comment again**.
1. The comment reappears in the thread.
1. An activity entry records who unhid it and when.

## Hidden comments in replies

Comments can have nested replies. If you hide a comment:

- The entire comment and all its replies are hidden together
- Unhiding shows the comment and all original replies

Replies can also be hidden individually using the same process.

## Hidden comments in activity logs

Activity logs record all moderation actions.

These are visible in the work item's activity timeline and [audit logs](/workspaces-and-users/audit-logs).

## Hidden comments in different contexts

### Work items

Comments on work items can be hidden using the standard process. Hidden comments are collapsed in the discussion thread.

### Project pages

Project Admins can hide comments on the project's pages.

### Wiki pages

Workspace Owners and Admins can hide comments on wiki pages.

### Teamspace pages

Teamspace leads and workspace Admins can hide comments on the teamspace's pages.

### Teamspaces

Teamspace-level discussions support comment moderation.

### Initiatives

Initiative discussions support comment moderation.

### Public shared links

When a work item is shared publicly, comments are visible. Moderation still applies.

**Access:**

- Only logged-in workspace admins can hide comments
- Hidden comments do not appear on the public link
- Viewers of the public link see the hidden comment banner
