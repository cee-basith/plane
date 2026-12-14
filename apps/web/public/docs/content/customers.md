---
title: Customer management to track client requests and priorities
description: Track client requests, link work items to specific customers, and prioritize tasks based on customer importance.
---

# Customers <Badge type="tip" text="Business" />

The Customers feature transforms how you organize and prioritize work by placing your clients at the center of your process. Instead of managing tasks in isolation, Customers creates direct connections between your work items and the people they serve, helping teams make better decisions about what to prioritize and ensuring customer requests receive proper attention.

With Customers, you can create comprehensive client profiles, track specific requests, link those requests to your work items, and maintain important context about why certain work matters throughout your organization.

![Bluefin Logistics customer record with its website and description, and the Requests tab showing two of its three requests: Bulk export of delivery reports, with Add source and Link work items buttons, and SSO with their identity provider, with Add source and two linked work items. The Properties panel lists email, website, size, industry, contract status, stage, revenue, customer tier, region, renewal date, account manager and seats](/images/customers/customer-detail.webp#border)

## Enable Customers

1. Go to [Workspace Settings](https://docs.plane.so/core-concepts/workspaces/overview#access-workspace-settings).
2. Select the **Customers** tab on the right pane.
3. Turn on the **Enable customers** switch. Alternatively, click **Enable** in the Custom properties section.

## Configure customer properties

![Customers settings with Enable customers turned on, the default properties Customer name, Description, Email, Website, Employees, Industry, Stage, Contract Status and Revenue, and the custom properties Customer tier, Region, Renewal date, Account manager and Seats with an Add new property button](/images/customers/customer-properties-settings.webp#border)

### Default properties

Plane comes with essential customer fields pre-configured. These properties appear on every customer record and help organize your customer data consistently.

- **Customer name**
- **Description**
- **Email**
- **Website**
- **Employees**
- **Industry**
- **Stage**
- **Contract status**
- **Revenue**

**Contract status** is one of **Active**, **Pre-contract**, **Signed**, or **Inactive**. **Stage** is one of **Lead**, **Sales qualified lead**, **Contract negotiation**, **Closed won**, or **Closed lost**.

### Custom properties

You can extend customer records with properties specific to your business. Custom properties appear in customer records alongside default properties.

1. Navigate to **Workspace Settings → Customers**.
2. Expand the **Custom properties** section.
3. Click **Add new property**.
4. Enter a **Title** and an optional **Description**.
5. Choose a **Property type**. See [Property types](#property-types).
6. Set the options for the type, then click **Create**.

<!-- SCREENSHOT NEEDED: Create new custom property dialog on Workspace Settings > Customers with the Property type list open, showing Text, Number, Dropdown, Boolean, Date, Member picker and URL. -->

#### Property types

Customer properties support these types:

| Type          | What members enter                                                                   |
| ------------- | ------------------------------------------------------------------------------------ |
| Text          | Text.                                                                                |
| Number        | A number.                                                                            |
| Dropdown      | One or more of the options you define. Choose **Single select** or **Multi select**. |
| Boolean       | True or false.                                                                       |
| Date          | A date.                                                                              |
| Member picker | One or more workspace members. Choose **Single select** or **Multi select**.         |
| URL           | A URL.                                                                               |

You choose the type when you create the property. You can't change it afterward, and for Dropdown and Member picker you can't switch between single and multi select either.

#### Property settings

- **Mandatory property:** Plane requires a value for this property on every customer record. Boolean properties can't be mandatory. If the property has a default value, Plane asks you to confirm because making it mandatory removes the default.
- **Default value:** Number, Dropdown and Member picker properties can have a default value. It is optional. A mandatory property can't have one.
- **Active:** Plane shows only active properties on customer records and in the Create customer record dialog. To hide a property without deleting it, edit it and clear **Active**.

<!-- HOLD: The Active checkbox starts unchecked in the create dialog (the form state is empty), but the API default for a new property is active. Confirm what a new property does and whether the checkbox should start checked. -->

#### Edit, reorder, disable or delete a property

- To edit a property, open its options menu (three dots) and select **Edit**, change the fields, and click **Update**.
- To reorder properties, drag a property up or down in the list. Customer records show properties in this order.
- To remove a property, open its options menu and select **Delete**. Plane asks whether to disable it instead. Click **Yes, disable it** to hide the property and keep its values. Click **No, delete it** to delete the property. Deleting a property can cause you to lose the values already entered for it.

## Create customer records

![Create customer record dialog filled in for Willowbrook Foods with email, description, website, industry Retail, 640 employees, stage Contract negotiation, contract status Pre-contract, revenue 120000, customer tier Growth, region North America, a renewal date and account manager Maya Rodriguez](/images/customers/create-customer-dialog.webp#border)

1. Navigate to **Customers** in the sidebar.
2. Click **Create customer record** in the top-right corner.
3. Enter the required information. Here you will see the default and custom properties (if any).
4. Click **Create customer record**.

## View and manage your customers

![Customers list with seven customers, each with a logo tile, its website, a request count from 0 to 3 and an options menu](/images/customers/customers-list.webp#border)

The Customers page displays all your customer records. Each customer appears with their logo and website for easy identification.

1. To find a customer, click the search icon above the list and type part of the customer's name.
2. Click on a customer record to view all details.
3. Use the options menu (three dots) for actions:
   - **Edit** - Update customer information.
   - **Copy link to customer** - Share the customer record.
   - **Delete** - Remove the customer record.
4. To update customer information:
   - Click the options menu (three dots) and select **Edit**.
   - Update any fields as needed.
   - Click **Update customer** to save your changes.

The customer page has two tabs in the main area, **Requests** and **Linked work items**, each with a count. The **Properties** panel on the right lists the customer's **Email**, **Website**, **Size**, **Industry**, **Contract Status**, **Stage**, and **Revenue**, then any custom properties. At the bottom it shows who created the customer, when it was created, and when it was last updated. **Size** is the **Employees** property, so it keeps the name **Employees** in settings and in the create dialog. Use the toggle in the page header to show or hide the Properties panel.

## Create and manage customer requests

Customer requests serve as the bridge between what your clients need and the actual work your team performs. Each request captures a specific client requirement or feedback that can then be translated into actionable work items in your projects.

### Add a request

![Add request dialog with the name Route optimization for multi-stop deliveries, a description of the request, and Add source and Link work items buttons](/images/customers/add-request-dialog.webp#border)

1. Open a customer record.
2. Go to the **Requests** tab.
3. Click **Add request**.
4. Name your request and add a description.
5. Add source links to document where the request originated and connect it directly to work items in your project that will fulfill this request.
6. Click **Create request**.

### Edit, copy a link to, or delete a request

Each request card has an options menu (three dots). Right-clicking the card opens the same menu.

- **Edit** opens the **Update request** dialog. Change the name, description or source, then click **Update request**.
- **Copy link** copies a link to the customer record that holds the request. Plane confirms with a **Link copied** message.
- **Delete** asks you to confirm. Deleting a request removes it permanently and you can't undo it.

**Edit** and **Delete** appear only if you have permission to edit or delete the request.

### Attach files to a request

Attachments belong to a request that already exists, so add them after you create the request.

1. On a request card, open the **Attachments** section. The number next to the title is the attachment count.
2. Click the plus icon in the section header. You can also click the **Attach** icon at the bottom left of the **Update request** dialog.
3. Choose a file.

You can upload one file at a time. A file that is over the upload size limit is rejected, and the message shows the limit. Open an attachment by clicking its row. To remove one, open its options menu, select **Delete**, and confirm.

<!-- SCREENSHOT NEEDED: A request card on a customer record with the Attachments section expanded, showing the count, the plus icon in the header, and two attached files with their sizes. -->

### Search requests

Use the search icon next to **Add request** to filter a customer's requests by name. Clear the search to see all requests again.

### Link work to requests

- Add source information
  1. From a request, click **Add source**.
  2. Enter the URL for the source.
  3. Click **Submit**.

- Connect existing work items
  1. From a request, click **Link work items**.
  2. Search and select relevant work items.
  3. Click **Add selected work items** to confirm.
  4. In the work item properties panel, a new **Customers** field displays all associated customers. This connection helps your teams instantly see which customers are impacted by or have requested specific work items, maintaining customer context throughout your workflow.
  5. Admins can hover over the **Customer** name to view details.

  ![Project structure properties of a work item with Cycle Sprint 23, Modules Offline mode, Customers Tidewater Energy and Bluefin Logistics with their logo tiles and Add customer, Milestone Offline mode beta, and Releases Acme 4.3 and Mobile 3.10](/images/customers/work-item-customers-property.webp#border)

### Add a request from a work item

You can also add a request from the work item itself, which links the work item to the request.

1. Open a work item.
2. In the toolbar under the description, click the **Customer request** button. This button appears only when Customers is on and you can see customers.
3. In the **Add request** dialog, choose a customer.
4. Name the request, add a description and an optional source, then click **Create request**.

Plane adds the work item to the new request. The work item's **Requests** section lists the requests linked to it. Use the plus icon in that section to add another, or the search icon to filter them by name. You can't change the customer of an existing request from here.

<!-- SCREENSHOT NEEDED: A work item detail page with the Customer request button highlighted in the toolbar and the Add request dialog open, showing the customer dropdown, name field, description and Add source button. -->
