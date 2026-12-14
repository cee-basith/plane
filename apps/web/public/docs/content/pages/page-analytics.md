---
title: Page analytics
description: See how many people view a page, who viewed and edited it, and how the pages in a wiki collection are used.
---

# Page analytics <Badge type="tip" text="Business" />

Page analytics show how a page is used: how many times it's viewed, by whom, and who has contributed to it. Collections get analytics across all their pages. Analytics work for project pages, wiki pages, and teamspace pages.

![Onboarding redesign spec open in the editor with the Analytics side panel: total views, unique views, nested pages and attachments, a views chart for the last 7 days, and the page's contributors with Alex Morgan marked Owner](/images/pages/page-analytics/page-analytics-panel.webp#border)

## Open a page's analytics

Open the page's **•••** menu and choose **Analytics**. The analytics open in the side panel. Close the panel with the close button at its top.

### Summary

Four numbers at the top of the panel:

- **Total views**, every view of the page
- **Unique views**, the number of different people who viewed the page
- **Nested pages**, the number of pages nested under this page
- **Attachments**, the number of files uploaded to the page

These four numbers cover all time. The time range doesn't change them.

Below them, the **Views** chart plots total and unique views for each day. Hover over a day to see its numbers. Use the menu next to the chart title to choose **Last 7 days**, **Last 30 days**, or **Last 90 days**. It starts on **Last 7 days**. Click **Export** to download the chart's data as a CSV file named after the page.

### Overview tab

**Contributors** lists the people who edited the page and when they last did. The page's owner always appears, marked **Owner**. The list shows five people at first. Click **Show all** to see more, or use the search box to find someone.

### Viewers tab

**Viewers** lists the people who opened the page and when they last viewed it. Use the search box to find someone, or click **Show all** to see the full list. The Viewers tab covers the last 365 days. Each list shows at most 50 people, although the count above it shows the full total.

## Collection analytics

Open a wiki [collection](/pages/collections) and click **Open analytics** in its header. The panel covers every page in the collection:

- **Total pages** in the collection
- **Total views** across all of its pages
- **Total contributors**, the people who own pages in the collection
- A **Views** chart over the selected range, showing total and unique views per day. Choose **7d**, **30d**, **90d**, or **All**, and click **Export** to download the data. Someone who reads five pages in the collection counts as one unique viewer.
- **Contributors**, listing each page owner and how many pages they own
- **All pages**, a searchable table of the collection's pages and their views. Choose 10, 25, 50, or 100 rows per page.

![Analytics panel of the Engineering collection with total pages, total views, total contributors, a 30-day views chart, contributors with their page counts, and the first rows of the All pages table](/images/pages/page-analytics/collection-analytics-panel.webp#border)

## How views are counted

- Opening a page counts as a view. Views by the same person within an hour of each other count once, so refreshing doesn't inflate the numbers.
- Edits by the same person within 30 minutes of each other count as one contribution.
- **The page owner's own views aren't counted** in any of the view numbers.
- Days follow UTC.
- Once a page is deleted, its analytics are gone.

<!-- HOLD: Deleted pages now go to Trash (/workspaces/trash) and can be restored for 60 days. The page's PageActivity and PageLog rows go to Trash with it and come back on restore (apps/api/plane/trash/handlers/page/plan.py), but it isn't confirmed that analytics read from those rows. Confirm whether a restored page gets its analytics back, then reword this line. Needs verification. -->

## Who can see analytics

On wiki pages and teamspace pages, anyone who can open the page can see its analytics. On project pages, project Admins, Contributors, and Commenters can see them. Project Guests can see analytics only for pages they created. Private pages stay private: only the people who can open them see their analytics.
