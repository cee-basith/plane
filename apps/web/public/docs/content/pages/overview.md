---
title: Pages
description: What Plane pages are, where they live (projects, the wiki, and teamspaces), and how the three kinds of pages differ.
---

# Pages

Pages are Plane's documents. Use them for specs, meeting notes, runbooks, decision records, onboarding guides, and anything else your team writes down. Every page opens in the same collaborative editor, so several people can write in it at once, comment inline, and embed live work items next to the text.

![The Onboarding redesign spec page in Mobile App, with the AM and PS avatars in the header, the formatting toolbar, a callout, a Goals list, Scope to-dos with two checked, and an embedded work item card for Personalized onboarding checklist](/images/pages/overview/pages-hero.webp#border)

## Where pages live

A page always belongs to one place. That place decides who can see it and which features it gets.

| Kind of page        | Lives in                                        | Who can see it                                                                                |
| ------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **Project pages**   | The **Pages** section of a project              | Project members (public pages), or only the page owner (private pages)                        |
| **Wiki pages**      | The workspace [Wiki](/pages/wiki)               | Workspace Owners, Admins, and Members (public pages), or the owner and people they share with |
| **Teamspace pages** | The **Pages** tab of a [teamspace](/teamspaces) | Teamspace members. Teamspace pages are always public to the teamspace.                        |

Use project pages for documentation tied to one project's work. Use the wiki for knowledge that crosses projects and teams, like company policies or architecture decisions. Use teamspace pages for a team's own processes and guidelines.

You can [move a page](/pages/organize-pages#move-a-page) between these places later.

## What each kind of page supports

Most features work the same everywhere. These are the differences.

| Feature                                                                                   | Project pages | Wiki pages | Teamspace pages |
| ----------------------------------------------------------------------------------------- | :-----------: | :--------: | :-------------: |
| [Public and private pages](/pages/access-and-sharing)                                     |       ✓       |     ✓      |   Public only   |
| [Share a page with specific members](/pages/access-and-sharing#share-a-private-wiki-page) |       —       |     ✓      |        —        |
| [Collections](/pages/collections)                                                         |       —       |     ✓      |        —        |
| [Publish to the web](/pages/publish-and-export#publish-a-page)                            |       ✓       |     ✓      |        —        |
| [Link pages block](/pages/editor-blocks#link-pages)                                       |       —       |     ✓      |        —        |
| [Link to a work item](/work-items/work-item-details#link-pages)                           |       ✓       |     ✓      |        —        |
| [Nested pages](/pages/nested-pages)                                                       |       ✓       |     ✓      |        ✓        |
| [Page labels](/pages/page-labels)                                                         |       ✓       |     ✓      |        ✓        |
| [Inline comments](/pages/collaboration#inline-comments)                                   |       ✓       |     ✓      |        ✓        |
| [Version history](/pages/version-history)                                                 |       ✓       |     ✓      |        ✓        |
| [Page analytics](/pages/page-analytics)                                                   |       ✓       |     ✓      |        ✓        |
| [Export](/pages/publish-and-export#export-a-page)                                         |       ✓       |     ✓      |        ✓        |
| [Page templates](/templates/page-templates)                                               |       ✓       |     ✓      |        ✓        |

## Turn pages on or off

**Project pages** are on by default for every new project. A project admin can turn them off or on again in **Project settings › Features › Pages**.

**The wiki** is on by default for every workspace. A workspace admin can turn it off in **Workspace settings › Wiki**. While the wiki is off, wiki pages can't be opened.

## Find your way around this section

- [Create pages](/pages/create-pages) covers every way to start a page, including templates and imports.
- [Organize pages](/pages/organize-pages) covers favorites, search, sorting, moving, duplicating, archiving, and deleting.
- [Access and sharing](/pages/access-and-sharing) explains public and private pages, sharing, locking, and who can do what.
- [Write in the editor](/pages/editor) covers formatting, mentions, and the page's side panel. [Editor blocks](/pages/editor-blocks) lists every block you can insert.
- [Databases](/pages/databases) adds a spreadsheet-style grid to a page, with typed columns, filters, sorts, and calculations.
- [Collaboration](/pages/collaboration) covers live co-editing and inline comments.
- [Version history](/pages/version-history), [Page analytics](/pages/page-analytics), and [Publish and export](/pages/publish-and-export) cover what happens after the page is written.

## Troubleshooting

### Page content not visible

**Issue**
Page content is not visible to Members, even when the page is public. The title appears but the content does not, and only the page creator can see it. Sometimes content shows on some pages and not others.

**Cause**
When you run an external reverse proxy, it has to forward the HTTP upgrade headers that WebSocket connections need. The page editor syncs over WebSockets, and the default proxy configuration doesn't handle them.

**Solution**
Add WebSocket support to your external proxy configuration. For NGINX, include these settings:

```bash
proxy_http_version 1.1;
proxy_set_header Upgrade $http_upgrade;
proxy_set_header Connection "upgrade";
```

For more on running Plane behind an external reverse proxy, see [External reverse proxy](https://developers.plane.so/self-hosting/govern/reverse-proxy).
