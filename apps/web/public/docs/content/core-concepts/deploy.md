---
title: Publish projects
description: Publish a project as a public board that anyone with the link can read, choose its layouts, allow comments, reactions and votes, and unpublish it when you're done.
keywords:
  [
    publish project,
    public board,
    public roadmap,
    share project publicly,
    unpublish,
    deploy,
    public page,
    allow comments,
    voting,
  ]
---

# Publish projects

Any project you build in Plane can be turned into a public page, creating a fully navigable website. This makes it easy for your users and customers to see your latest features or when bug fixes roll out, with no sign-up required.

![Web Platform published as a public board, signed out: Backlog, Todo, In Progress and In Review columns of cards with work item IDs, titles, states, priorities, labels, dates, upvote and downvote counts (four cards near the top have votes), a thumbs-up reaction on Duplicate invite emails after resend and two on Audit log export to CSV, the add-reaction icon on every card, and List and Board icons in the layout switcher](/images/core-concepts/deploy/published-project-board.webp#border)

## How to publish a project

Only project admins can publish a project in Plane. Here's how:

1. Open your Plane workspace and navigate to the project you want to publish.
2. Click the ellipsis **...** icon next to the project name to open the project menu.
3. Select **Publish project**. The **Publish project** dialog opens.
4. Under **Views**, select the layouts to publish. You need at least one.
5. Turn on **Allow comments**, **Allow reactions** and **Allow voting** as you need them. All three start off.
6. Click **Publish**.

The dialog now shows the public link with a **Copy link** button and the line "This project is now live on web". Click the open icon to view the published page in a new tab.

![Publish project dialog for a published project: the public link on sites.plane.so with the open icon and Copy link, comments, reactions and voting on, Views set to List, Board and Timeline, and Update settings next to Cancel and Unpublish](/images/core-concepts/deploy/publish-project-dialog.webp#border)

The dialog's footer reminds you: "Anyone with the link can access". The link has the shape `https://<host>/<space path>/issues/<anchor>`, where the anchor is unique to the published project. The dialog has no domain option, so the board is always served from your Plane site's public address.

**Publish project** appears in the menu only for projects you're a member of and that aren't archived.

## Publish features

### Layout options

Choose which layouts viewers get. **List** and **Board** are always available. **Table**, **Calendar** and **Timeline** are available when your workspace has them. Turn on more than one to give viewers more flexibility. If you clear every layout, Plane keeps List on, and if you try to publish with none selected it says "Please select at least one view layout to publish the project."

#### Attribute privacy

**Visible on the public board:**

- Project name
- Work item ID, title and description
- State, priority and labels
- Start date and due date
- Assignees, shown as avatars with their names
- The cycle and modules a work item belongs to
- Comments
- Reactions, with the names of people who reacted
- Upvotes and downvotes, with the names of people who voted

**Not visible:**

- Attachment files and link URLs
- Relations
- Project settings

Work item cards in the List and Board layouts show state, priority, labels, assignees, dates, cycle and modules, and can also show counts of sub-work items, attachments and links. The work item's detail view shows state, priority, due date and labels. Viewers can filter by cycle, module, assignee, creator, label and dates.

### Commenting options

When **Allow comments** is on, users can sign up on the public board and add comments to work items, which is ideal for gathering feedback and showing progress.

![Peek of SCIM 2.0 users endpoint on the public board, signed out: its description, 3 upvotes, 1 downvote, 2 party and 3 thumbs-up reactions, In Progress state, High priority, no due date, the Backend label, a Sign in to add your comment prompt, and public comments from Daniel Kim and Priya Shah](/images/core-concepts/deploy/public-work-item-peek.webp#border)

Comments your team posts in Plane don't appear on the public board until the author switches them to public. See [Show comments on a published project](/communication-and-collaboration/comments-and-activity#show-comments-on-a-published-project).

### Upvotes and downvotes

When **Allow voting** is on, users can upvote or downvote any work item on the deployed board. This helps project managers or owners prioritize which work items need attention.

### Work item reactions

When **Allow reactions** is on, users can react to work items on the public board using predefined emoticons. This provides a quick way for team members and the public to express their sentiments about specific work items, aiding in gauging overall opinion and urgency.

## Change publish settings

1. Open the project menu and select **Publish project**.
2. Change the layouts or switches.
3. Click **Update settings**.

The button appears only once you've changed something. Plane shows "Publish settings updated successfully!"

## Unpublish a project

1. Open the project menu and select **Publish project**.
2. Click **Unpublish**.
3. In the **Unpublish project** dialog, click **Unpublish**.

The dialog warns: "This takes the published page offline. Anyone with the link will no longer be able to view this project." After that, the link stops working for everyone.

## See also

- [Publish views](/core-concepts/views)
- [Project settings](/projects/project-settings)
