# 05 — Roadmap, risks and open questions

## 1. Roadmap

Two tracks run side by side. The **build track** is the website. The **content track** is Ramora gathering real facts and photos. The build can start without the content, but it cannot launch without it.

| Phase | What happens | Depends on | Delivered | Review gate |
|---|---|---|---|---|
| **Now** | Fix the false details on the *live* site: fake emails and phone numbers, "500+ projects", "Loading…", the typo. A small, separate change to the old site. | Approval, and one correct set of contact details | A live site that no longer states things that are untrue | — |
| **0. Decisions** | Answer the approval questions in the README. Hold the first content call: a yes or no on each project, the contact details, whether hardware is in-house, and full facts for **one** project to use in the prototype. | — | Written decisions; one project's real facts | Plan approved |
| **1. Foundation** | Scaffold the project. Design tokens, fonts, base layout, header with mobile menu, footer. Content schemas. Automatic preview deploys and checks. Old site moved to `legacy/`. | Phase 0 | An empty but real site on a preview URL | — |
| **2. Home page prototype** | Build the Home page to finished quality, on desktop and phone, with the hero at **two intensities (quiet and live) on two paper colours**. | Phase 1; one project's facts | One finished page in comparable variants | **Design gate:** choose intensity, colour, and type before more is built |
| **3. Core pages** | Work index, case-study template, services overview, service template, How we work, Hire, About, Contact with working form. | Phase 2 approved | All page types working | Structure review |
| **4. First launch (v0)** | Load what is confirmed: services, team, contact, and each confirmed project as a short entry (what it is, what Ramora built, status). No unverified numbers. SEO, redirects, security headers, accessibility and speed audit, real-device testing. Connect the domain. | Phase 3; domain decided | **The new site live**, honest and complete in structure, thin in case-study depth | **Launch gate** |
| **5. Depth** | Case studies deepened as facts and photos arrive. Battery calculator. Bluetooth and firmware figures. Scroll motion. Upgrade the positioning line once three field projects are confirmed. | Content track | The site at full strength | Review per addition |
| **6. After that, if wanted** | Engineering notes, industry pages, Bluetooth scan demo, 3D model of a real board, a priced first-step offer. | Demand | — | — |

The first launch does not wait for full case studies. It needs one content call, not a completed dossier. Depth is added afterwards, page by page, so missing material slows individual pages and not the whole project.

### Content track (Ramora's side)

1. Confirm which projects are real and can be shown.
2. For each: parts used, duration, team size, one or two measured results, client naming permission.
3. Photos of boards, devices, the bench, app screens.
4. Team names, roles, photos.
5. One set of contact details.
6. Founding year, real counts, any certifications.

Only item 1 (as a yes or no), item 5, and one project's facts are needed for the first launch. The rest feeds Phase 5. Gather it by talking to the engineers who did the work; a checklist sent round tends not to come back.

## 2. Risks

| Risk | Likelihood | Effect | Response |
|---|---|---|---|
| Ramora does not control `ramora.com` | Real: the public record shows IONOS, not GoDaddy | Cannot launch on that address | Confirm first. Fall back to `ramora.in`, which is owned. |
| Real project facts and photos never arrive | High; this is the usual failure | A handsome site that proves little | The first launch needs only one call's worth of facts. Missing numbers are omitted and drawings stand in for photos. Depth is added after launch as material arrives. |
| Projects turn out to be concepts, not shipped work | Unknown | The "hard environments" line cannot be used | The default positioning does not depend on it. Status badges mark prototypes honestly. |
| The datasheet look feels plain to the owner | **High** without a comparison | The direction is rejected late | The Phase 2 gate shows quiet and live versions side by side on two colours, before anything else is built on the choice. |
| The service-page figures take longer than the rest of the site | Medium | Schedule slips | Two bespoke figures at launch scope; others reuse the chain. |
| Email breaks during the nameserver move | Low if the checklist is followed | Lost enquiries | Mail records copied and verified before the change; old zone kept two weeks. |
| Line drawings of devices are not good enough | Medium | Weak project visuals | Use block-level diagrams only, and prioritise getting three or four real photos. |
| Two GitHub repositories drift apart | Medium | Wrong code deployed | Choose one before connecting Cloudflare. |
| Framework and host share an owner (Cloudflare bought Astro's company in Jan 2026) | Low | Lock-in | Output is plain static files; they can be hosted anywhere. |
| Cloudflare's form-email feature is in beta | Low | Form mail stops | Resend's free tier as fallback; one function to change. |
| Plan built on version numbers that move | Certain | Minor | Re-check at scaffold time. |

## 3. Assumptions made

- The team that maintains the site can edit Markdown and use Git.
- The main audience is overseas product companies and startups.
- Product engineering is the lead business and developers-for-hire is second.
- The existing logo stays.
- English only.

This plan replaces two earlier rules in `CONTEXT.md` section 9: "keep the current look: dark theme, sphere hero video" and "no rewrites without a reason". It keeps the others: stay fast, and never publish candidate data.

## 4. What was not verified

- Motion on the eleven reference sites was read from their code, not watched in a browser. `nothing.tech` and `starlink.com` blocked direct fetching; their typography notes come from third-party write-ups.
- No build was run and nothing was measured on a real phone. The performance figures are targets.
- Competitors' own claims and headcounts are theirs.
- `ramoratech.com` and `ramoratechnologies.com` could not be looked up.
- Whether the current hero video plays in Safari on the present host. Cloudflare's documentation suggests it may not. The new design has no video.

## 5. Independent review of this plan

See `06-plan-review.md` for the review and what changed because of it.
