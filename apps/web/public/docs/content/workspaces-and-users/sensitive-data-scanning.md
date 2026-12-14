---
title: Argus sensitive data scanning
description: Find exposed credentials, PII, financial identifiers and government IDs in work items, comments, pages and other workspace content. Run scans, triage findings, tune detectors and maintain an allow list.
---

# Argus <Badge type="warning" text="Enterprise Grid" />

Argus, also called sensitive data scanning, finds personal data (PII), credentials and other sensitive values that people have pasted into your workspace. Think of an AWS key dropped into a bug report, a customer's card number in a comment, or a passport number in an intake submission. You run a scan, Plane lists what it found and where, and your admins decide what to do with each finding.

![The Scan result page in Workspace settings for a scan of all projects, with 2 Critical, 3 High, 8 Medium and 0 Low findings above the findings table. Its rows show an AWS access key ID in review, a connection string with credentials, email addresses found in a page and in intake submissions, and two payment card numbers found in comments, one resolved and one marked not sensitive, each with its confidence, status and action](/images/workspaces-and-users/sensitive-data-scanning/scan-findings-hero.webp#border)

Scanning runs inside your Plane deployment. Content is read from your own database and nothing is sent to Plane or to any third party.

:::info Access
Only workspace **Admins** can open Argus. Members and guests can't see the page, the findings, or the counts.
:::

:::warning Self-hosted instances (Commercial Edition)
On a self-hosted instance, your instance admin has to set up the scanner service before anyone can run a scan. See [Configure sensitive data scanning](https://developers.plane.so/self-hosting/govern/sensitive-data-scanning).
:::

## What gets scanned

A scan reads the plain-text content of:

- Work items (descriptions)
- Comments
- Pages
- Custom properties (text properties)
- Intake submissions
- Projects (descriptions)

Attachments are not scanned.

## What it detects

Detectors are grouped into packs. Each detector has a default severity and a confidence score, and many check a checksum so that a random string of digits isn't reported as a card number.

| Pack                     | Detects                                                                                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Global financial         | Payment card numbers (Luhn-checked), IBAN, SWIFT/BIC codes                                                                                                                |
| Global contact & network | Email addresses, phone numbers, IPv4 and IPv6 addresses, MAC addresses                                                                                                    |
| Credentials and secrets  | AWS access keys, GCP service account keys, Azure connection strings, private key blocks, JSON web tokens, connection strings with passwords, generic high-entropy secrets |
| United States            | Social Security numbers, ITIN, EIN, passport numbers, ABA routing numbers                                                                                                 |
| United Kingdom & EU      | National Insurance numbers, NHS numbers, EU VAT numbers                                                                                                                   |
| India                    | Aadhaar, PAN, GSTIN, IFSC codes, voter IDs                                                                                                                                |
| Customer-defined         | Your own regex patterns, such as internal account or customer reference formats                                                                                           |

## How Plane handles the values it finds

Plane never stores, logs or displays the sensitive value itself. A finding records where the value is (the work item, page or comment and the position in the text), which detector matched, its category, severity and confidence. To recognise the same value across scans, Plane keeps a one-way fingerprint of it, not the value. To see the actual text, open the source item.

## Open Argus

Go to **Workspace settings → Argus**. The settings sidebar, the page title and the breadcrumb all use the name Argus. The page has three tabs: **Scan**, **Detectors** and **Allow list**.

If the page says **Argus isn't enabled**, your plan doesn't include it. If it says **Argus isn't set up**, the scanner service isn't running or isn't reachable on a self-hosted instance. Ask your instance admin to follow [Configure sensitive data scanning](https://developers.plane.so/self-hosting/govern/sensitive-data-scanning).

## Run a scan

1. Open the **Scan** tab and click **Run scan**.
2. In **Configure scan**, pick the scope:
   - **Projects**: all projects, or only the ones you select.
   - **Content types**: all types, or a subset such as only pages and comments.
   - **Only content updated between**: all time, the last 7, 30 or 90 days, or a custom date range.
   - **Rate limit (rows per second)**: how fast the scanner reads from the database. Lower it on a large workspace if you want to keep load on the database down during working hours.
3. Click **Run scan**.

![Configure scan dialog with Select project set to All projects, Content types set to All types, Only content updated between set to Last 30 days and Rate limit (rows per second) set to 500, with Cancel and Run scan buttons](/images/workspaces-and-users/sensitive-data-scanning/configure-scan-dialog.webp#border)

The scan runs in the background, so you can keep working. If you stay on the **Scan** tab, Plane shows a **Scan complete** notification with the number of findings when it finishes, or **Scan couldn't finish** if it fails. The notification has a **View findings** or **View scan** button that opens the scan.

While a scan runs you can **Pause**, **Resume** or **Cancel** it. Cancelling keeps the findings recorded up to that point. If a scan fails partway, nothing in your workspace changes, and you can run it again.

### Scan history

The **Scan history** table lists every scan with who started it, when, which projects it covered, its result and its status. Open **Scan details** on a row to see that scan's findings.

Use the search box above the table to find a scan by who started it, project, date or status. Use the filter control next to the search box to narrow the list:

| Filter              | Options                                                                                               |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| **Scanned by**      | Members who started a scan. You can search the list.                                                  |
| **Scanned on**      | **All time**, **Last 7 days**, **Last 30 days** or **Last 90 days**.                                  |
| **Project scanned** | Any project. You can search the list or choose **Select all**. A scan of all projects always matches. |
| **Scan status**     | **Completed** or **Failed**.                                                                          |

The table shows 25 scans per page. Use the per-page control below it to show 50, 75 or 100.

The row menu has these actions:

| Action                   | When it appears                                       |
| ------------------------ | ----------------------------------------------------- |
| **Pause**                | While the scan is in progress.                        |
| **Resume**               | While the scan is paused.                             |
| **Cancel**               | While the scan is in progress or paused.              |
| **Rerun scan**           | Always. Opens **Configure scan** with the same scope. |
| **Copy link**            | Always. Copies a link to the scan.                    |
| **Download scan report** | On a completed scan that found something. See below.  |

#### Download a scan report

**Download scan report** saves a CSV of the findings from one scan, named `scan-<scan ID>.csv`. Use it to hand a single scan's results to an auditor or to the team that cleans up the source. To export findings across the workspace instead, see [Export findings](#export-findings).

The file has one row per finding with these columns: `id`, `severity`, `detector_id`, `entity_type`, `entity_url`, `field_path`, `confidence`, `status`, `first_detected_at` and `last_seen_at`. It holds locations and metadata only, never the sensitive values. Values that start with a spreadsheet formula character are prefixed with an apostrophe so they open as text.

Workspace admins can download it, as with the rest of Argus. If the report can't be built, Plane shows **Couldn't export findings. Please try again.**

![Scan tab of Sensitive data scanning with the Run scan button and the Scan history table: three scans of all projects by Alex Morgan, on Oct 29 (completed, one high-severity finding), Oct 21 (cancelled) and Oct 09 (completed, with 2 critical, 3 high and 8 medium findings)](/images/workspaces-and-users/sensitive-data-scanning/scan-history.webp#border)

## Review findings

Each finding shows what was found (the detector, such as **Payment card number**), where it was found, severity, confidence and status. Click the location to open the work item, page or comment that contains it.

Filter findings by category, severity, status, detector, project and content type. Turn on **Group by secret** to collapse every occurrence of the same value into one row. This helps when one leaked key appears in twenty comments. Grouped rows count locations across the whole workspace, not only the current scan.

### Severity and categories

Severity is **Critical**, **High**, **Medium** or **Low**. Each detector has a default, which you can override on the **Detectors** tab. Categories group findings by kind: financial instruments, government identifiers, credentials and secrets, contact data, and customer-defined.

### Triage a finding

Use the **Actions** menu on a finding:

![Actions menu open on an open Acme account number finding, offering Mark as in review, Mark as non sensitive, and Mark as non sensitive and add to allow list](/images/workspaces-and-users/sensitive-data-scanning/finding-actions-menu.webp#border)

| Action                                          | Result                                                                                                                                                                      |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mark as in review**                           | Status changes to **In review**. Use it while someone cleans up the source.                                                                                                 |
| **Mark as non sensitive**                       | Status changes to **Not sensitive**. You can add a note explaining why.                                                                                                     |
| **Mark as non sensitive and add to allow list** | Marks the finding not sensitive and creates an allow-list entry, so future scans skip the same value. Other open findings with the same value are marked not sensitive too. |
| **Mark as resolved**                            | Status changes to **Resolved** once the value has been removed from the source.                                                                                             |

Plane doesn't edit or redact your content. To remove a leaked value, edit the source item, and rotate the credential if it was a secret.

When you rescan, findings whose value no longer appears in the source become **Stale**.

### Export findings

On a scan's result page, click **Export**. On the **Scan** tab, click **Download** or open its menu and choose **Export CSV**. Either way you get the findings for offline review or for an auditor. The export covers the whole workspace and applies the severity, category, status, detector and project filters. It doesn't apply the search box or the content-type filter. The file contains locations and metadata only, never the sensitive values. The download link works once and expires after 15 minutes.

## Tune detectors

The **Detectors** tab lists every detector, grouped by pack. For each one you can:

- Turn it on or off for the workspace. Turn off packs that don't apply to you, such as India government IDs for a team with no Indian customers.
- Set **Min confidence**. Findings below that score aren't reported. Raise it if a detector is noisy.
- Set a **Severity override** to replace the detector's default severity.

![Detectors tab with a search box and the Add custom pattern button. The Global financial pack is open, listing Payment card number, IBAN and SWIFT / BIC code, each with its confidence and severity, an on switch and a pencil icon. The Global contact & network, Credentials and secrets and United States packs are collapsed](/images/workspaces-and-users/sensitive-data-scanning/detectors-tab.webp#border)

Changes apply to the next scan.

### Add a custom pattern

Use custom patterns for identifiers specific to your company, such as `ACCT-[0-9]{8}`.

1. On the **Detectors** tab, click **Add custom pattern**.
2. Enter a **Name**, the **Regex pattern**, a **Category**, a **Severity** and a **Base confidence**.
3. Paste sample text under **Test patterns** and click **Test** to see what the pattern matches. The sample text isn't saved.
4. Click **Create pattern**.

![Add custom pattern dialog with Name Acme account number, Regex pattern ACCT-[0-9]{8}, Category Customer defined, Severity High and Base confidence 90%. Under Test patterns, the sample text Refund for ACCT-20481937 approved gives 1 match found, with ACCT-20481937 highlighted](/images/workspaces-and-users/sensitive-data-scanning/add-custom-pattern-dialog.webp#border)

Plane rejects patterns that don't compile, that match an empty string, or that are too complex.

## Maintain the allow list

The **Allow list** tab holds values that future scans never report. Use it for test card numbers, your own support email domain, or a demo project full of fake data.

![Allow list tab with the Add entry button and three entries: the project Growth Experiments (Experiment copy only), the domain acme.test (Our own addresses) and the literal value 4111 1111 1111 1111 (Payment provider test card)](/images/workspaces-and-users/sensitive-data-scanning/allow-list-tab.webp#border)

Click **Add entry** and choose an entry type:

| Entry type        | Suppresses                                         |
| ----------------- | -------------------------------------------------- |
| **Literal value** | One exact value, for example `4111 1111 1111 1111` |
| **Regex**         | Any value matching the pattern                     |
| **Domain**        | Email addresses on that domain                     |
| **Project**       | Every finding in the selected project              |

An entry can apply to the whole workspace or to one project. Add a **Reason** so teammates know later why the value is safe to ignore. Deleting an entry means matching values are reported again in future scans.

## Audit trail

Plane records every scan you start, every triage decision, every detector or allow-list change, and every export and download, along with who did it and when.
