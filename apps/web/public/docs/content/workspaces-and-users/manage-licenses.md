---
title: Manage licenses
description: Upgrade to paid plans in Plane, activate license keys on self-hosted instances, manage seats, and handle subscription changes.
---

# Manage licenses

::: warning
If you are on the self-hosted Community edition and want to upgrade to the Commercial Edition, see [Upgrade from Community](https://developers.plane.so/self-hosting/upgrade-from-community).
:::

## Activate license

Activate a paid plan license on your self-hosted Plane instance using a license key from the Prime portal.

1.  Login to the [Prime portal](https://prime.plane.so/licenses) with the same email address you used to purchase one of our paid plans.

2.  Go to [Manage licenses](https://prime.plane.so/licenses). Copy the value of the **License key** for the license you want to activate.

::: info
Click the **Get more licenses** button on the [Prime portal](https://prime.plane.so/licenses/plans) to buy more licenses.
:::

3.  On the Plane app, navigate to **Workspace settings → Billing and plans**.
4.  The **Activate Workspace** section is on the page. Its description reads "Enter your license key to enable premium features for this workspace."
5.  Paste the license key in the key field (it shows `XXXX-XXXX-XXXX`).

    ![Billing and plans on a self-hosted Free workspace: the seat limit notice, the Free plan card with Sync, and the Activate Workspace section with a license key entered, the Activate button and a Purchase a license link](/images/workspaces-and-users/manage-licenses/activate-workspace-license-key.webp#border)

6.  Click **Activate**. A **Workspace activated** message confirms that your plan is now active. If the key is invalid or already in use, the section says so and points you to support@plane.so.
7.  That's it. To check your plan at any time and find additional details, just go to the **Billing and plans** tab in **Workspace settings**.

## Sync plan

If you've made changes to your subscription, like renewing your license, upgrading your plan, or adjusting seats, use **Sync** to pull those updates into your workspace.

Syncing refreshes your workspace with the latest subscription information from the Prime server, including plan type, seat count, expiration dates, and feature access.

**To sync your plan:**

1. Navigate to **Workspace settings → Billing and plans**.
2. Click **Sync**. The button reads **Syncing**, then **Synced**, or **Sync failed** if the sync didn't go through.

   ![Pro plan card marked Active with 10 seats, Renews on Nov 17, 2026, an $80 monthly total and the Self-hosted edition, the Seats section, and the License section with Sync, Status Active, Last synced, Instance ID, Bound workspace Acme and Plane version v4.0.1](/images/workspaces-and-users/manage-licenses/self-hosted-pro-license.webp#border)

3. Wait for the sync to complete. You'll see a confirmation once your workspace is updated.

Use this whenever you see a mismatch between what's in the Prime portal and what appears in your workspace, or after making any subscription changes externally.

If a license sync fails, **Billing and plans** shows a notice with a **Sync now** button. Your plan stays active until the date in the notice. After that, the workspace moves to the Free plan.

Air-gapped instances have no **Sync** button. See [Activate an air-gapped workspace](#activate-an-air-gapped-workspace).

## Activate an air-gapped workspace

An air-gapped instance can't reach the Prime server, so it activates with an offline license file (`.lic`) instead of a license key.

1. Go to **Workspace settings → Billing and plans**. The **Activate Workspace** section reads "Upload your license file to enable premium features for this workspace."
2. Under **Plane provided details**, copy the values Plane asks for when you request a license file. Click the copy button next to each one:
   - **Instance ID**
   - **Workspace ID**
   - **Workspace slug**
   - **Domain**
   - **Instance app version**
3. Send those details to Plane and get your `.lic` file.
4. In **Upload a license file**, drag the file onto the drop zone or click it to browse. The zone says "Supports .lic files".
5. Click **Activate**. A **Workspace activated** message confirms that your plan is now active.

<!-- SCREENSHOT NEEDED: Billing and plans on an air-gapped workspace showing the Activate Workspace section with the license file drop zone and the Plane provided details block listing Instance ID, Workspace ID, Workspace slug, Domain and Instance app version -->

If the file is invalid or already in use, the section shows "This license file is invalid or already in use. Check the file, or contact support@plane.so."

Once activated, the **License** section reads "This offline license file is assigned to this specific workspace and instance." You can't change seats, plan, or expiry in the app. To change them, [unlink the license](#unlink-license-key) and activate a new license file. Only people with the [Manage billing](/roles-and-permissions/permissions-matrix#billing) permission can activate a workspace.

<!-- HOLD: how a customer requests and receives the .lic file (Prime portal or support) is outside plane-ee. Confirm before naming a channel. -->

## Unlink license key

Your license key is linked to both a workspace and an instance, meaning it can only be used on one workspace on one machine at a time. If you switch machines or reinstall the Commercial edition, you’ll need to reactivate your workspace. This helps prevent any misuse of the license on multiple machines or workspaces.

To make it easier for you to move between machines or workspaces, you can unlink a license. This lets you free up your license from its current workspace, so you can reuse it on a new machine or workspace.

### In Workspace settings

Here’s how to unlink your license key from a workspace:

1. Head over to the **Billing and plans** screen of the workspace that's currently using the license.
2. In the **License** section, open the actions menu (**⋯**) and select **Unlink license key**.
3. In the **Unlink license key?** dialog, click **Unlink license key**. The plan's features stop working in this workspace right away, your data stays intact, and the workspace moves to the Free plan until you activate another license key. A **License key unlinked** message confirms it.

   This releases the license key, making it available for use on another machine or workspace.

   ![License section with Sync and its actions menu open, offering Manage subscription, Cancel subscription and Unlink license key](/images/workspaces-and-users/manage-licenses/license-actions-menu.webp#border)

4. Restart the instance using `prime-cli restart`.
5. If you’re switching machines or reinstalling the Commercial edition, see [Move Plane instance to another server](https://developers.plane.so/self-hosting/manage/migrate-plane).
6. Ensure you are connected to the internet and reactivate the new workspace using the license key you unlinked earlier.

### In Prime portal

You can also delink a license key directly from the Prime portal without accessing the Plane instance. This is useful if you've lost access to the instance or can't reach Workspace settings.

1. Log in to the [Prime portal](https://prime.plane.so/licenses).
2. Click on the license you want to delink.
3. Click Delink license.

A confirmation dialog warns that your workspace will be disconnected and you'll lose access to paid features. Click Delink license to confirm.

The license key is now released and available for reactivation on another workspace or instance.
