---
title: Add or remove seats
toc_max_heading_level: 4
description: Manage paid seats in your workspace
---

# Add or remove seats

Manage the number of paid seats in your workspace to control your subscription costs. Seats determine how many Admins and Members you can have.

::: info
Guests don't use a seat. Each paid seat includes 5 Guests. Admins and Members use a seat as soon as they're invited, so pending invitations hold seats too. See [The Seats card](/workspaces-and-users/billing-and-plans#the-seats-card).
:::

## Add seats

Add seats when you need to invite more Admins or Members than your current seat count allows.

1. Navigate to **Workspace settings → Billing and plans** (or **Workspace settings → Members**).
2. Click **Manage seats**, or open its menu and select **Add seats**.
3. Enter the number of seats to add and click **Continue**.
4. Review the prorated charge for today, your revised renewal, and your new seat total, then click **Confirm**.

   ![Add 2 seats dialog saying you'll be charged $9.60 today for the rest of this billing period, with Prorated charge today $9.60, Revised monthly renewal $96.00 and Total seat capacity 12, and the Back, Cancel and Confirm buttons](/images/workspaces-and-users/add-remove-seats/add-seats-confirm-dialog.webp#border)

::: info Billing impact

- New seats are charged to your card on file right away, for the rest of the current billing period.
- Future bills include the full price of all seats.

:::

### When an invite needs more seats

If you invite more Admins or Members than you have free seats for, the invite dialog warns "These invites need # more seats." with the note "Admins and members use a seat as soon as they're invited. Guests don't use seats." Click **Add # seats** to buy them without leaving the dialog.

If the Admins and Members fit in your free seats but the Guests go over the Guest allowance, the dialog says "These invites go over your guest limit. Remove some guests to continue."

People who can't add seats see a message to ask a workspace admin. If the subscription is paused or set to end, the message asks them to have an admin restart or renew it first, and for an admin the **Add # seats** button stays disabled until then.

## Remove unused seats

Remove unused seats to reduce your subscription cost. You can only remove seats that aren't held by an Admin, a Member, or a pending invitation for one of those roles. Check the **Available** counter on the **Seats** card to see how many that is.

::: tip
If you want to remove seats currently in use, remove the members first or change their role to Guest. See [Manage members](/core-concepts/workspaces/members), then remove the unused seats.
:::

1. Navigate to **Workspace settings → Billing and plans** (or **Workspace settings → Members**).
2. Open the **Manage seats** menu and select **Remove unused seats**.
3. Review how much your next invoice goes down and click **Remove seats**.

   ![Remove unused seats? dialog saying you have 1 unused seat and removing it lowers your next invoice by $8.00, that the unused time left is credited to that invoice, with the Keep seats and Remove seats buttons](/images/workspaces-and-users/add-remove-seats/remove-unused-seats-dialog.webp#border)

This removes all paid seats not held by Admins, Members, or their pending invitations. Your next invoice drops to the new seat count, and the unused time left on the removed seats is credited to it. Your current invoice isn't refunded.

::: info When seats can't be changed
Seat controls are turned off while a subscription is [scheduled for cancellation](/workspaces-and-users/billing-and-plans#cancel-and-return-to-the-free-plan) or [paused](/workspaces-and-users/billing-and-plans#paused-subscriptions). Renew or restart the subscription first. During a trial there are no seats to buy. If you're billed by invoice, contact [Plane support](/support/get-help) to change seats. On an air-gapped instance, seats come from the license file: [unlink it and activate a new one](/workspaces-and-users/manage-licenses#activate-an-air-gapped-workspace).
:::
