# Ramora website rebuild — plan

Status: **awaiting approval.** Nothing has been built, changed, or deployed. Written 2 Dec 2026.

## Executive summary

Ramora's current site looks dated, but its real weakness is evidence. The statistics are template numbers, the client names are placeholders, the project images are AI-generated, and the contact details disagree with each other. A new design around the same content would look better and convince no one.

The recommendation is a rebuild on two tracks:

1. **A new site** in a "field datasheet" style: cool paper background, ruled lines, numbered figures, spec tables, one orange signal colour, and a hero in which a real sensor reading travels from device to phone to cloud. It impresses with things only an embedded engineering company could put on a website (a working battery-life calculator, real measurements, eventually a 3D model of a real board), not with effects any template can buy.
2. **A content intake**: one call to confirm which projects are real and collect one correct set of contact details, then deeper facts and photos added after launch.

Technically it is a static site built with Astro, plain CSS, and almost no JavaScript, hosted where the site already is (Cloudflare), deployed automatically from GitHub. No React, no database, no CMS, no 3D library.

One finding changes the launch plan: **`ramora.com` is registered at IONOS since 1999, not at GoDaddy.** The domains at GoDaddy are `ramora.in` and `ramoradev.com`. See `04-deployment.md`.

## The documents

| File | Covers |
|---|---|
| [01-business-and-market.md](01-business-and-market.md) | What Ramora is, what on the current site is unverified, competitor analysis, where Ramora can stand apart |
| [02-design-direction.md](02-design-direction.md) | Reference-site research, evaluation of 3D and animation libraries, the creative direction, design system, sitemap, every page |
| [03-architecture.md](03-architecture.md) | Stack and alternatives, repository structure, content model, animation, SEO, security, performance budget, testing |
| [04-deployment.md](04-deployment.md) | Domain and DNS findings, hosting, cutover steps, launch checklist, rollback, access needed |
| [05-roadmap-and-risks.md](05-roadmap-and-risks.md) | Phases, risks, assumptions, what was not verified |
| [06-plan-review.md](06-plan-review.md) | The independent review and the twelve changes it caused |
| [07-seo-and-brand-research.md](07-seo-and-brand-research.md) | Keyword per page, blog plan, SEO checklist, and what US, UK and Japanese engineering brands do |
| [08-cinematic-experience.md](08-cinematic-experience.md) | Cinematic and interactive scroll experiences: sites inspected, how they work, ranked opportunities for Ramora. Awaiting a decision |

## Decisions needed before building

| # | Decision | Recommendation |
|---|---|---|
| 1 | **Which domain?** Check GoDaddy → My Products. Is `ramora.com` there, or is there an IONOS login for it? | If not owned: `ramora.in`, with company email moved onto it |
| 2 | **Creative direction:** the field-datasheet look, chosen finally at a prototype review that shows two intensities on two colours | Approve to prototype stage |
| 3 | **Positioning line:** "The device and its app, built by one team" now; "Connected devices for places that are hard on electronics" once three field projects are confirmed | As stated |
| 4 | **Stack:** Astro, plain CSS, no React. Say now if the developers who maintain it would rather have Tailwind | As stated |
| 5 | **Fix the live site's false details now** (fake emails and phone, "500+ projects", "Loading…")? A small separate change to the old site | Yes |
| 6 | **Which repository deploys?** `ramora` (private) or `ramora-website` (public) | One; and move `ats-tracker` to its own private repository |
| 7 | **Is "Hire developers" a main line or secondary?** | Keep in the main menu unless told otherwise |
| 8 | **A priced first step** (fixed-scope feasibility study or Bluetooth audit)? | Worth doing; a business decision |
| 9 | **Relationship to Shakti AI Tech Labs:** should the site mention it? | Unknown; needs an answer |

## Information needed from Ramora

For the first launch (one call):

- A yes or no on each of the ten listed projects: real? shipped? may it be shown?
- One email address, one phone number, one postal address.
- Is hardware and PCB design done in-house?
- Full facts for one project, to build the prototype around.

After launch, to deepen it: parts, durations, measurements, and client permissions per project; photos of boards, devices, and the bench; team names, roles, and photos; founding year and real counts.

## What would be built, in one paragraph

About twenty pages: Home, a Work index with a page per confirmed project, a Services overview with five or six service pages, How we work, Hire, About, Contact. Work comes first in the menu because proof is what a buyer is looking for. Every page shares one grid, two typefaces (Archivo and IBM Plex Mono), and one accent colour. The site launches thin and honest, then gains depth page by page as real material arrives.
