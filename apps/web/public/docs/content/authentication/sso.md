---
title: Single sign-on (SSO)
description: Configure SAML or OIDC authentication to let your team sign in to Plane using corporate identity provider credentials.
---

# Single sign-on (SSO) <Badge type="tip" text="Business" />

Single sign-on (SSO) lets your team sign in to Plane using your organization's identity provider instead of managing separate passwords. This centralizes authentication, improves security, and simplifies user management.

## Verify your domain

Before configuring SSO, you must verify ownership of your organization's email domain. This ensures only authorized administrators can configure authentication for that domain.

![Identity settings with acme-eu.test pending and acme.test verified under Domain management, an Add domain button, and Configure buttons for SAML and OIDC under Single sign-on](/images/authentication/sso/identity-settings.webp#border)

::: warning
Each domain can only be verified in one workspace at a time. If you've already verified a domain in another workspace, you'll need to remove it there first.
:::

### Add your domain

1. Navigate to **Workspace Settings → Identity**.
2. Under **Domain management**, click **Add domain**.
3. Enter your domain (for example, `acme.com`) and click Add domain.
4. In the **Verify your domain** modal that appears, copy the **TXT record value**.

   ![Verify your domain dialog for acme-eu.test with DNS instructions, the TXT record value, and I'll do it later and Verify domain buttons](/images/authentication/sso/verify-domain-dialog.webp#border)
   ::: tip
   Click **I'll do it later** if you need time to access your DNS. Your domain will appear with a _Pending_ status. To resume verification later, click the **⋯** menu next to your domain and select **Verify**.
   :::

### Add the DNS record

1. Sign in to your DNS provider.
2. Create a new TXT record:
   - **Host/Name**: `@` (or leave blank for root domain).
   - **Value**: Paste the TXT record value from Plane.
   - **TTL**: Use default or 3600.
3. Wait for DNS propagation. The **Verify your domain** dialog says this usually takes a few minutes but may take up to 72 hours.
4. Return to Plane and click **Verify domain**.

Once verified, the status changes to _Verified_ and you can configure SSO.

::: tip
DNS propagation times vary by provider. If verification fails immediately, wait and try again; it can take up to 72 hours. You can check if the TXT record is live using `dig TXT yourdomain.com` or online DNS lookup tools.
:::

### Domain statuses and removing a domain

Each domain under **Domain management** shows one of three statuses: _Verified_, _Pending_, or _Failed_. Click the **⋯** menu next to a domain to act on it:

- **Verify** appears for a domain that is not verified yet. Use it to check the DNS record again.
- **Delete** opens the **Delete domain** dialog. Confirm with **Delete**. This can't be undone.

While [SSO enforcement](#enforce-single-sign-on) is on, Plane refuses to delete a verified domain and tells you to turn enforcement off first.

## Configure SSO

Plane supports two authentication protocols. Choose the one that matches your identity provider.

### OIDC (OpenID Connect)

OIDC works best with modern cloud identity providers like Google Workspace, Auth0, Okta, and Keycloak.

#### Get Plane connection details

1. Navigate to **Workspace Settings → Identity**.
2. Click **Configure** next to **Enable OIDC**.
3. Click **Get setup details** and copy these values from the **Web** tab:
   - **Origin URL**
   - **Redirect URL**
   - **Logout URL**

   You'll use these when configuring your IdP.

   The **Mobile** tab lists a separate **Origin URL**, **Redirect URL**, and **Logout URL**. Add them to your IdP the same way, alongside the web values.
   <!-- HOLD: confirm with the team that the OIDC Mobile tab values are meant for sign-in from Plane's mobile apps. The UI labels them "Mobile details" without saying more. -->

   ![Setup details dialog for OIDC with the Origin URL, Redirect URL and Logout URL to copy into your identity provider](/images/authentication/sso/oidc-setup-details.webp#border)

#### Register Plane in your identity provider

The exact steps vary by provider, but generally:

1. Sign in to your identity provider.
2. Create a new **Web Application** or **OIDC Client**.
3. Paste the **Redirect URL** from Plane into the redirect URI field.
4. Configure the application:
   - Application type: **Web Application**.
   - Enable authorization code flow.
   - Request scopes: `openid`, `email`, `profile`.
5. Save and note the **Client ID** and **Client Secret** your IdP generates.

#### Configure OIDC in Plane

![OIDC settings with the client ID, a masked client secret, and the authorize, token, user info and logout URLs from login.acme.test filled in](/images/authentication/sso/configure-oidc-form.webp#border)

1. Return to Plane and enter the following details from your identity provider:

   | Field               | Description                                                        |
   | ------------------- | ------------------------------------------------------------------ |
   | **Client ID**       | The application ID from your IdP                                   |
   | **Client secret**   | The secret key for authentication                                  |
   | **Authorize URL**   | The endpoint where users see the login screen                      |
   | **Token URL**       | The endpoint Plane uses to exchange authorization codes for tokens |
   | **Users' info URL** | The endpoint that returns user profile information                 |
   | **Logout URL**      | _(Optional)_ Where users go after signing out                      |

2. Choose how to save:
   - Click **Configure and enable** to save the details and turn on OIDC.
   - Click **Configure only** to save the details without turning OIDC on. You can turn it on later with the **Enable OIDC** switch at the top of the page.

   **Configure and enable** and **Configure only** appear while the **Enable OIDC** switch is off. Once the switch is on, they're replaced by **Save changes**.

### SAML 2.0

SAML works well with traditional enterprise identity providers like Okta, Azure AD, and on-premise Active Directory.

#### Get Plane connection details

1. Navigate to **Workspace Settings → Identity**.
2. Click **Configure** next to **Enable SAML**.
3. Click **Get setup details** and copy these values from the **Web** tab:
   - **Entity ID / Audience / Metadata information**
   - **SSO URL**
   - **SLO URL**

   The **Mapping** tab lists the IdP attributes Plane expects. You'll use it in the next step.

#### Create a SAML application in your IdP

1. Sign in to your identity provider.
2. Create a new **SAML 2.0 Application**.
3. Configure the service provider settings:
   - **Entity ID / Audience**: Paste the Entity ID from Plane.
   - **ACS URL / SSO URL**: Paste the SSO URL from Plane.
   - **SLO URL**: Paste the SLO URL from Plane.
4. Configure attribute mapping to match the **Mapping** tab in Plane's setup details. Send the `email` attribute in the SAML assertion, and optionally `first_name` and `last_name`. Set the **Name ID format** to `emailAddress`.

   | IdP                | Plane            |
   | ------------------ | ---------------- |
   | **Name ID format** | `emailAddress`   |
   | `first_name`       | `user.firstname` |
   | `last_name`        | `user.lastname`  |
   | `email`            | `user.email`     |

5. Save and copy your IdP's SAML configuration:
   - **SSO URL** (sign-in endpoint)
   - **Entity ID**
   - **X.509 Certificate**

#### Configure SAML in Plane

![SAML settings with the entity ID, SSO URL and logout URL from login.acme.test and an X.509 certificate filled in](/images/authentication/sso/configure-saml-form.webp#border)

1. Return to Plane and enter the following details from your identity provider:

   | Field           | Description                                                 |
   | --------------- | ----------------------------------------------------------- |
   | **Entity ID**   | Your IdP's unique identifier                                |
   | **SSO URL**     | The endpoint where Plane redirects users for authentication |
   | **Logout URL**  | _(Optional)_ Where users go after signing out               |
   | **Certificate** | The X.509 certificate from your IdP                         |

2. Choose how to save:
   - Click **Configure and enable** to save the details and turn on SAML.
   - Click **Configure only** to save the details without turning SAML on. You can turn it on later with the **Enable SAML** switch at the top of the page.

   **Configure and enable** and **Configure only** appear while the **Enable SAML** switch is off. Once the switch is on, they're replaced by **Save changes**.

### Switch between SAML and OIDC

Only one SSO method is active at a time. If SAML is active and you enable a configured OIDC provider (or the reverse), Plane opens the **Switch SSO Method to OIDC?** dialog (**Switch SSO Method to SAML?** in the other direction). It warns that enabling the new method automatically disables the active one, and that people signing in with the old method can't access Plane until they use the new one. Click **Switch** to continue or **Cancel** to keep the current method.

## How SSO works in Plane

Once SSO is enabled:

- When users visit your Plane workspace, they see the **Sign in with Single Sign-On** button.

  ![Plane sign-in page with Sign in with Single Sign-On above the email field and Continue](/images/authentication/sso/sign-in-with-sso.webp#border)

- Clicking it redirects them to your identity provider.
- After authentication, they're signed in to Plane automatically.
- Their Plane account is created automatically on first sign-in if it doesn't exist.

## Enforce single sign-on

Enforcement requires members at your verified domains to sign in through your identity provider. It closes the other sign-in methods for them: passwords, unique codes, and social logins.

<!-- HOLD: plan and availability for SSO enforcement are not confirmed in code (the CLOUD_SSO_ENFORCEMENT flag has no entry in the plan map). Add a plan badge once confirmed. -->
<!-- HOLD: the API accepts the enforcement switch only from a workspace Admin, but the UI permission for the Identity page could not be confirmed as the same rule. Add who can turn it on once confirmed. -->

1. Navigate to **Workspace Settings → Identity**.
2. Under **Single sign-on**, turn on **Enforce single sign-on**. The description reads "Require members at your verified domains to sign in through your identity provider."

   The switch stays disabled until you have an enabled identity provider and at least one verified domain. Under the switch, Plane shows **Enable an identity provider to enforce single sign-on** or **Verify a domain to enforce single sign-on**, whichever applies.

3. In the **Enforce single sign-on?** dialog, read the warning and click **Enforce SSO**.

The dialog tells you what happens:

- Everyone in the workspace is signed out, including you.
- Members at your verified domains must sign back in through your identity provider. Passwords, unique codes, and social logins stop working for them.
- Anyone covered who doesn't have an account in your identity provider can't get back in, so check your own access first.
- Members whose email domain isn't verified in this workspace keep their current sign-in methods.

After you turn enforcement on, a member who enters an email at a verified domain on the sign-in page goes straight to your identity provider. Members at those domains can't set or change a Plane password.

To turn enforcement off, switch **Enforce single sign-on** off. No confirmation appears. Plane shows **SSO enforcement turned off**, and members can sign in with other methods again.

While enforcement is on, Plane also blocks changes that would quietly reopen password sign-in. You can't delete a verified domain or turn off the active provider until you turn enforcement off first. The error reads "Turn off SSO enforcement first. Without this, members would be able to sign in with a password again."
