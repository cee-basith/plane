---
title: Manage workspaces
description: Create a workspace, set its name, URL, logo, and timezone, and understand how to leave, delete, or transfer a workspace.
---

# Workspace management

## Create a workspace

1. Open the workspace switcher at the top of the sidebar and choose **Create workspace**.
2. Name your workspace. Up to 80 characters, using only letters, numbers, spaces, hyphens, and underscores. Characters such as `.`, `:`, and `/` aren't allowed, so the name can't be a URL.
3. Set your workspace's URL. Plane suggests one based on the name. You can edit it, up to 48 characters, using letters, numbers, and hyphens.
4. Choose how many people will use this workspace. This is required.
5. Click **Create workspace**.

![Create your workspace form with the name Acme Studio, the URL app.plane.so/acme-studio, 11-50 people selected, and the Create workspace and Go back buttons](/images/workspaces/manage-workspaces/create-workspace-form.webp#border)

:::warning Choose your URL carefully
The workspace URL **cannot be changed after creation**. Pick something durable, ideally your company name. Everything else, including the workspace name, can be changed later.
:::

Some URLs are reserved by Plane and cannot be used. If the one you want is taken or reserved, Plane tells you while you type and you can pick another.

There is no limit on how many workspaces you can create or belong to. On self-hosted deployments, an instance administrator can turn off workspace creation, in which case only they can create workspaces and **Create workspace** doesn't appear in the switcher.

### What you get in a new workspace

A new workspace is not empty. Plane sets up:

- **Your membership as the owner**, with full control of the workspace.
- **A sample project** with example work items, states, labels, cycles, and modules, so you can see how things fit together. Delete it once you are ready to add your own.
- **A wiki** with a default collection named General.
- **Default project states** and work item relation types.

## General settings

Go to **Workspace settings → General** to manage the basics.

![Workspace settings General page for Acme with the logo tile, Upload logo, Workspace name Acme, Company size 11-50, Workspace URL app.plane.so/acme, Workspace Timezone UTC and a dimmed Update workspace button](/images/workspaces/manage-workspaces/general-settings.webp#border)

| Setting                | Can it change | Notes                                                |
| ---------------------- | ------------- | ---------------------------------------------------- |
| **Logo**               | Yes           | Upload an image to represent the workspace.          |
| **Workspace name**     | Yes           | Up to 80 characters. Same characters as at creation. |
| **Company size**       | Yes           | The same options offered at creation.                |
| **Workspace URL**      | **No**        | Shown for reference. Click it to copy the full URL.  |
| **Workspace timezone** | Yes           | Sets the default timezone for the workspace.         |

Save with **Update workspace**.

Owners and admins can edit these settings. Members and guests can open the page but see everything read-only.

## Switch between workspaces

If you belong to more than one workspace, use the workspace switcher at the top of the sidebar. Your current workspace is listed first. Plane remembers your last workspace and takes you back there next time you sign in.

The switcher also holds **Create workspace**, **Workspace invites**, and **Sign out**.

## Accept an invitation

When someone invites you, you receive an email with a link. You can also see everything waiting for you at **Workspace invites** in the workspace switcher, select the invitations you want to accept, and join them in one step. Plane then takes you into the workspace.

## Leave a workspace

Open **Workspace settings → Members**, find yourself in the list, click the three-dot menu at the end of your row, and choose **Leave**. Plane asks you to type the workspace name to confirm, then click **Leave workspace**. You will lose access to the workspace, and this cannot be undone.

You cannot leave if any of these is true:

- **You are the only owner.** Make another member an owner first, or delete the workspace. This applies even if the workspace has admins.
- **You are the only admin and there is no other owner or admin.** Promote someone else first, or delete the workspace.
- **You are the only member of a project and its admin.** Resolve that project first, for example by adding another member to it.

When you leave, your work is not deleted. Work items you created or were assigned stay where they are, along with your comments and pages. Your membership is deactivated rather than erased, so history stays intact. If you are invited back later, your membership is restored.

## Delete a workspace

> **Role:** Workspace owner. Admins cannot delete a workspace.

1. Go to **Workspace settings → General**.
2. Scroll to **Delete this workspace** and choose **Delete**.
3. In the confirmation dialog, type the workspace name where it says **To continue, type the workspace name below.** You don't type any other phrase.
4. Click **Delete workspace**.

:::danger Deleting a workspace is permanent
Deleting a workspace erases its projects, pages, and data for every member. It cannot be recovered. Only continue if you are certain.
:::

**If you have a paid subscription or an active trial, cancel it first.** Plane blocks deletion until then and points you to billing.

## Transfer ownership

An owner can promote another member to owner through the members page. Open **Workspace settings → Members**, find the person, and change their role to **Owner** from the dropdown.

However, there is no way for an owner to demote themselves or transfer their ownership away. If you need to remove the current owner and make someone else the sole owner:

- **Plane Cloud:** contact Plane support with the new owner's email and your workspace slug.
- **Self-hosted:** your instance administrator can make the change via the management command.

Until then, you can promote multiple people to owner so the workspace is not dependent on one person.

## Related

- [What is a workspace](/workspaces/overview)
- [Members and invitations](/workspaces/members)
- [Workspace features](/workspaces/workspace-features)
- [Billing and plans](/workspaces-and-users/billing-and-plans)
