# Ramora website (new)

The rebuilt marketing site for Ramora Technologies. Not live yet: it runs on your own computer only.
The old site lives in a separate folder and repository and is not touched by anything here.

## See it

```
npm install
npm run dev
```

Then open http://127.0.0.1:4321/

## Check it builds

```
npm run check     # types and content
npm run build     # writes the finished site to dist/
```

## Change the content

| To change | Edit |
|---|---|
| Company name, email, phone, address, menu | `src/config/site.ts` |
| A project | `src/content/work/<project>.md` |
| A service page | `src/data/services.ts` |
| A blog post | `src/content/blog/<post>.md` |
| Colours, fonts, spacing | `src/styles/tokens.css` |

### Publish a blog post

Add a Markdown file to `src/content/blog/`. The file name becomes the address.

```
---
title: "The title"
description: "One or two sentences. Shown in the list and in search results."
date: 2026-12-10
kind: "Engineering note"   # or "Project story" or "Company"
---

The post, in Markdown.
```

### Confirm a project

Each file in `src/content/work/` has commented-out fields at the top (status, scope, client, year, results).
Fill in what is confirmed and remove the `#`. Anything left out is not shown. Until `status` is set, the
site shows a dashed "To confirm" tag on that project.

## Where things are

```
src/config/site.ts     company facts, in one place
src/styles/            tokens.css is the design system; base.css the shared styles
src/layouts/           the page shell (head, header, footer)
src/components/        one file per component, with its own styles
src/content/           projects and blog posts (Markdown)
src/data/services.ts   the six service pages
src/pages/             one file per address
docs/plan/             the research and the plan this site was built from
```

## Not done yet

- Real logo (a placeholder mark is in the header).
- Everything marked "To confirm" on the site.
- The contact form opens the visitor's email app. Before launch it should post to a server-side handler.
- Going live: see `docs/plan/04-deployment.md`.
