---
title: Account settings
description: Reference for personal account settings including profile, preferences, notifications, security, and personal access tokens.
---

# Account settings

Account settings control your personal profile, interface preferences, notification preferences, security options, and personal access tokens. These settings apply across all workspaces you belong to.

The settings dialog has five tabs: **Profile**, **Preferences**, **Notifications**, **Security**, and **Personal Access Tokens**.

## Access account settings

1. Click your profile picture in the sidebar.
2. Select **Settings**

![User menu open from the avatar at the top right of Plane, with Alex Morgan and alex.morgan@acme.test on the cover, then Settings, Preferences and Sign out](/images/core-concepts/account/settings/user-menu.webp#border)

## Profile

Manage your personal information and account visibility across workspaces. All profile information is visible to other members in your workspaces.

![Profile settings dialog on the Profile tab with Alex's cover image and Change cover, First name Alex, Last name Morgan, Display name Alex Morgan, the email alex.morgan@acme.test and Deactivate account](/images/core-concepts/account/settings/profile-settings-dialog.webp#border)

**Profile picture and cover image**

- Profile picture appears throughout Plane (work items, comments, assignments).
- Cover image displays at the top of your profile page.
- Click **Change cover** to upload a custom cover image.

**Personal information**

- **First name** - Your given name (required)
- **Last name** - Your family name
- **Display name** - Name shown in work items and mentions (required)
- **Email** - Your account email address. The field is read-only. See [Change your email](#change-your-email).

### Change your email

The **Change email** link appears under the **Email** field only when your instance can send email. If you don't see it, you can't change your email from the settings dialog.

1. Under **Email**, click **Change email**.
2. Enter the address in **New email** and click **Continue**. If another account already uses that address, Plane shows "Email already exists. Please use a different one."
3. Plane sends a unique code to the new address. Enter it in **Unique code** and click **Confirm**.

When the change succeeds, Plane shows "Email updated successfully. Please sign in again." and signs you out. Sign in again with the new address.

<!-- SCREENSHOT NEEDED: Change email dialog on the second step, with the new email entered and the Unique code field showing the helper text "Verification code sent to your new email." -->

**Account deactivation**  
You have the option to deactivate your account, which removes you from all the workspaces you are associated with. However, please note that deactivating your account will not delete the work items or any other entities created by you.

## Preferences

Customize your interface appearance and behavior.

### Theme

Your selected theme applies across all workspaces and devices where you're logged in.

**Default:** Light theme

**Theme options:**

- **System preference** - Automatically matches your operating system's theme preference
- **Light** - Light color scheme
- **Dark** - Dark color scheme
- **Light high contrast** - Light color scheme with enhanced contrast
- **Dark high contrast** - Dark color scheme with enhanced contrast
- **Custom theme** - Create your own color scheme

**Custom theme**  
When you select **Custom theme** from the theme dropdown, a **Customize your theme** panel opens. Set these options:

- **Choose color mode** - Select **Light mode** or **Dark mode** for the generated palette.
- **Neutral color** - A hex color (required). Plane builds the neutral colors of the interface from it.
- **Brand color** - A hex color (required). Plane builds the accent color of interactive elements from it.

Click **Set theme** to generate the palette and apply it. The panel also has **Download config** to save your theme settings as a file and **Import config** to load a saved file.

Custom themes aren't available in the desktop app. The desktop app uses your system theme, and your saved theme preference stays in place for the web app.

### Smooth cursor

Adds animation to cursor movement for a more fluid experience when navigating through editors. It is off by default.

### Comment submit shortcut

Choose the keyboard shortcut that submits a comment: **Enter** or **Ctrl + Enter** (**⌘ + Enter** on macOS). The default is **Enter**. See [Comment submit shortcut](/communication-and-collaboration/comments-and-activity#comment-submit-shortcut) for how it works in the comment editors.

### Opening Plane links

<!-- HOLD: the Opening Plane links preference shows only when the DESKTOP_LINK_HANDOFF feature flag is on for the workspace, and the instance flag cannot be read from code. Confirm it is on for Cloud and self-hosted customers. -->

Choose what happens when you open a Plane link in your browser:

- **Ask** - Plane suggests opening the link in the desktop app now and then, without getting in your way.
- **Desktop** - Links open straight in the desktop app.
- **Browser** - Links stay in this browser.

This preference is stored in your browser, not your Plane account, so it doesn't carry to other browsers or devices. It doesn't appear inside the desktop app. After you open a link in the desktop app, the description shows when the app was last opened. See [Desktop and mobile apps](/devices/desktop) for the apps.

### Timezone and language

**Timezone:**

- Sets display format for all times throughout Plane.
- Affects notifications, activity logs, start dates, end dates, and timestamps.

**Language:**

- Controls interface language.
- Supported languages (21): English, French, Spanish, Japanese, Simplified Chinese, Traditional Chinese, Russian, Italian, Czech, Slovak, German, Ukrainian, Polish, Korean, Brazilian Portuguese, Indonesian, Romanian, Vietnamese, Turkish, Norwegian Bokmål, Bulgarian

**First day of the week:**

Changes the starting day for all calendar displays throughout Plane, including:

- Project timelines
- Due date pickers
- Calendar views
- Date range selectors

**Weekend days:**

- Sets which days are treated as non-working time. Select one or more days.
- The default is Saturday and Sunday.
- In the calendar layout, these days are hidden unless you turn on **Show weekends** in the layout's display options.

## Notifications

Control email notification preferences for work item updates. Email notifications supplement in-app notifications visible in the [Inbox](/communication-and-collaboration/inbox) section.

All notifications apply only to work items where you are the creator, assigned to, or explicitly subscribed.

### Notification types

**Property changes**

- Notifies when work item properties change (assignees, priority, estimates, etc.)
- Applies to work items you created, are assigned to, or subscribed to

**State change**

- Notifies when work items move to different states
- Applies to work items you created, are assigned to, or subscribed to

**Work item completed**

- Notifies only when work items reach completed state
- Subset of state change notifications

**Comments**

- Notifies when someone adds a comment to work items you're involved with
- Applies to work items you created, are assigned to, or subscribed to

**Mentions**

- Notifies when someone mentions you in comments or descriptions

## Security

Manage account access credentials. Password must meet security criteria (minimum length, complexity requirements as configured by your instance).

### Change password

- **Current password** - Your existing password (required). Plane hides this field if it set your password automatically when you signed up.
- **New password** - Your new password (required). It must be different from your current password.
- **Confirm password** - Re-enter new password (required)

**Workspaces that enforce SSO**

If your email belongs to a workspace that requires single sign-on, you can't change your password. Plane shows "No password to change" with the message "Your workspace signs you in through your identity provider, so there's no Plane password to change." See [SSO](/authentication/sso) for enforcement.

## Activity

Your activity feed isn't part of the settings dialog. It is the **Activity** tab on your profile page. See [Your work](/your-work).

## Personal Access Tokens

Create tokens to authenticate API requests from external systems and applications. The **Personal Access Tokens** tab lists your tokens with their name, status, creation date, expiry, and last use. Use the search box to find a token.

### Create a token

1. Open **Personal Access Tokens** and click **Add access token**.
2. In the **Create token** dialog, enter a title (required, up to 255 characters). Add a description if you want one.
3. Choose when the token expires: **1 week**, **1 month**, **3 months**, **1 year**, or **Custom**. With **Custom**, pick a date from tomorrow onward. The dialog shows the exact expiry date and time. To create a token that never expires, turn on **Never expires** instead.
4. Click **Generate token**.

Plane then shows the secret key and downloads a CSV file with the title, description, expiry, and secret key. Copy the key and store it somewhere safe. You can't see the key again after you click **Close**.

<!-- SCREENSHOT NEEDED: Create token dialog with a title entered, the expiry selector showing 1 month, and the Never expires switch off -->

### Disable, enable, or delete a token

Open the row menu of a token to choose **Disable token** or **Enable token**, or **Delete**.

### When access tokens are disabled

If your instance administrator disables access tokens, a banner reads "Access tokens are disabled". Existing tokens are inactive and can't be used. You can still view and revoke them. To revoke a token, open its row menu and select **Delete**. The confirmation dialog, **Delete access token**, warns that any application using the token loses access to Plane data and that you can't undo this.

For how to use a token, see the [API reference](https://developers.plane.so/api-reference/introduction).
