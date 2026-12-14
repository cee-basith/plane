---
title: Intake to collect and triage external work requests
description: Set up public web forms to collect bug reports, feature requests, and support tickets from external users without giving them project access.
---

# Intake Forms <Badge type="tip" text="Business" />

Now, you can easily gather bug reports, feature requests, or support tickets from external users, all by sharing a
simple form link.

## Enable Intake Forms

Head to your Project settings and toggle on the **Forms** option under the **Features** tab. This will generate a unique URL for collecting Intake work items. If the URL ever gets compromised, you can regenerate it by clicking **Renew**, ensuring only the right people can submit work items.

![Forms intake source turned on, with the Default form URL on sites.plane.so, copy and open icons, and a Renew button](/images/intake/intake-forms/intake-forms-default-url.webp#border)

## Share the link

Share the link with anyone who needs to submit a work item. They’ll land on a simple form where they can fill out their name, email, and work item details.

![Public Create a work item form for Web Platform, filled in with the name Acme Support, the email support@acme.test, the title Export to CSV drops custom property columns and a description, above the Create work item button](/images/intake/intake-forms/intake-form-public.webp#border)

## Review work items in Intake

Once users submit the form, you’ll see their work item in your project's **Intake** section. From here, you can choose to accept the work item and move it into your project workflow or reject it if it doesn’t fit your current priorities—just like any other Intake work item.

![Web Platform Intake on the Open tab with the form submission Export to CSV drops custom property columns selected: the Forms tag on its row, Pending, Accept and Decline, its description, and State Triage, assignee Priya Shah, High priority and the Bug label](/images/intake/intake-forms/intake-form-submission.webp#border)

::: info
All work items submitted through forms appear in Intake under the **Triage** state. When you accept an item into your project, you'll choose which project state it should move to.
:::

## Custom intake forms

Plane provides a default intake form structure for quick setup. However, if you need more control over what information you collect, you can build custom forms using your project's [work item types](/work-items/project-work-item-types).

When you build forms with work item types, you design the form around a specific type's properties.

This approach lets you:

- Build forms that match the structure of your work item types
- Select exactly which properties appear on the form.
- Create multiple forms for different purposes, each with its own structure.
- Collect the right information based on what users are submitting.

### Create a custom form

![Create Forms using work item types: the Report a bug form on the Bug type with its link and Renew, and a new form for the Story type titled Request a feature, with a description, the Title, Description, Acceptance criteria and Customer impact properties, Preview, Discard and Save](/images/intake/intake-forms/custom-intake-form-editor.webp#border)

1. In your project settings, go to **Features > Intake > Forms**.
2. Click **+** next to **Create Forms using work item types**.
3. In the **Select work item type** dialog, search for a type if you need to, then click the work item type the form should use.
4. Enter a **Form title**. You can also add a **Form description**.
5. Under **Properties**, click **Select properties** and choose which custom fields from that work item type to include. Fields marked **Mandatory** on the work item type start on the form and can't be removed.
6. Use **Preview** to see how the form appears to external users.
7. Click **Save** when you're ready to generate the form URL.

**Title** is always on the form. **Description** is on by default. To leave it off, open its more actions menu and click **Remove property**. Click **Add description** to put it back.

Each custom form gets its own unique URL that you can share. Users filling out the form will only see the fields you've selected, keeping their experience focused and straightforward.

### Edit or delete a custom form

**Role:** Project Admin

Each saved custom form is a card in **Features > Intake > Forms**. The card shows the form name, its work item type, a switch, a more actions menu, and the form's own link. The link appears while the form is on. See [Turn a custom form off](#turn-a-custom-form-off) for what the switch does.

- **Edit a form:** Open the more actions menu and click **Edit**. The editor opens as **Edit form details**, where you can change the title, description and properties. Click **Update** to save, or **Discard** to close without saving. You can't change a saved form's work item type.
- **Copy or open the link:** Use the copy icon to copy the link, or the open icon to open the form in a new tab. Each custom form has its own link, separate from the default form URL.
- **Renew the link:** Click **Renew** next to the link and confirm in the **Renew Form** dialog. The old link stops working and the form gets a new one. Share the new link with the people who need it.
- **Delete a form:** Open the more actions menu and click **Remove**. In the **Delete form?** dialog, click **Delete form** to confirm. Deleting a form can't be undone, and its link stops working.

<!-- SCREENSHOT NEEDED: A saved custom form card in Features > Intake > Forms with the on/off switch, the more actions menu open showing Edit and Remove, and the form link with copy, open and Renew. -->
