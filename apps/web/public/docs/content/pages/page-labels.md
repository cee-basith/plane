---
title: Page labels
sidebar_label: Page labels
description: Tag pages with workspace-wide labels, filter page lists by label, and manage the label list.
---

# Page labels <Badge type="tip" text="Business" />

Page labels tag pages so you can group and find them, for example everything tagged `runbook` or `RFC`. A label has a name and a color, and a page can have as many labels as you like.

Labels belong to the workspace. The same list is available on project pages, wiki pages, and teamspace pages. Page labels are separate from work item labels.

## Add labels to a page

You can add labels from three places:

- The page's **Info** tab in the [side panel](/pages/editor#the-page-side-panel). Click **Add label**.
- The labels area on the page's row in a page list.
- The **Labels** column when you [view a collection](/pages/collections#work-in-a-collection).

Search for a label and select it. To remove one, click the **x** on it.

![Info tab of a page's side panel with the labels picker open under Add label: a Search labels field and the labels Spec, RFC, Runbook, Meeting notes, Decision, Policy and Release notes, each with its color dot](/images/pages/page-labels/page-label-picker.webp#border)

### Create a label while tagging

If the label you want doesn't exist yet, type its name and choose **Create "\<name\>"**. Plane creates the label with a random color and adds it to the page. You need permission to create page labels for this option to appear. By default that's workspace Owners and Admins.

## Who can change a page's labels

- **Project pages.** The page owner and project admins. Other project members who can edit the page may still see the label picker, but Plane rejects their change and shows "Failed to update page labels".
- **Teamspace pages.** Anyone who can edit the page.
- **Wiki pages.** The page owner and workspace Admins.

Nobody can change the labels on a locked or archived page.

## Filter pages by label

Open **Filters** in a page list or collection view and pick one or more labels. The list shows pages that have any of the selected labels.

## Manage the label list

Workspace Admins manage the label list in **Workspace settings › Wiki**, under the page labels section.

- **Add label** creates a label with a name and color.
- Use a label's menu to **edit** its name or color, or **Delete label**.

![Wiki workspace settings with the Wiki breadcrumb, the Wiki title and its on/off card, then the Labels section with an Add label button and the labels Spec, RFC, Runbook, Meeting notes, Decision, Policy and Release notes, with the Decision label's menu open showing Edit and Delete label](/images/pages/page-labels/page-labels-settings.webp#border)

Label names are unique within a workspace. Deleting a label removes it from every page that has it. The pages themselves aren't affected.
