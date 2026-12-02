# 06 — Independent review of the plan

On 2 Dec 2026 the first draft of this plan was given to a separate reviewer with no part in writing it. The reviewer was asked to find what was wrong, weak, over-built, or unverified, and applied a design-critique checklist (first impression, usability, hierarchy, consistency, accessibility) to the creative direction. It also re-checked the technical claims against current documentation.

## What changed because of the review

| # | Finding | Accepted? | Change made |
|---|---|---|---|
| 1 | Gating launch on full, verified case studies would stall the project, and the lead positioning rested on the least verified material. Meanwhile the live site keeps its false details. | Yes | A first launch (v0) that needs one content call. The safe positioning line is the default; the stronger one is an upgrade. Fixing the live site's false details became an immediate step. |
| 2 | The owner asked for 3D, demos, and rich animation to be evaluated; the draft dismissed them with circular reasoning. The signal chain was a restyled version of the "four boxes" cliché, and two competitors already draw it. | Yes | Added an explicit evaluation of each option. The chain now carries a real reading through five forms. Added live demos (battery calculator; optional Bluetooth scan; exploded drawing; 3D of a real board). The prototype shows two intensities side by side. Removed the claim that no competitor uses a chain. |
| 3 | Cream paper with burnt orange and monospace labels is a widely copied "AI-made" look, and close to Shakti's palette. | Yes (a judgment, not a fact) | Paper changed to a cool grey-green. Both are shown at the prototype review. |
| 4 | The hero spec contradicted itself: all-SVG, real buttons, and a vertical phone layout do not fit together. | Yes | Stages and panels are HTML; only connectors and the pulse are drawn. Keyboard pattern, phone panel placement, layout-shift, and no-JavaScript behaviour are specified. Bespoke service figures cut to two at launch. |
| 5 | The redirect file cannot match query strings, so old `?id=` addresses could not be mapped as planned. | Yes | Four simple redirects. The old `workers.dev` address is switched off after cutover. |
| 6 | The plan still wrote as if `ramora.com` were owned, and ignored `ramoradev.com`, where the email lives. Cutover steps were missing. | Yes | `ramora.com` is treated as not owned until shown otherwise. Both owned domains are compared. Added: delete imported records, keep mail records unproxied, add DKIM by hand, renewal date. |
| 7 | Form email and the Content Security Policy were under-specified. | Yes | Added a sender address and its DNS records, headers set in the handler, hashed inline scripts, the two Cloudflare origins, and rate limiting. Formspree stays as fallback until the new form is proven. |
| 8 | "Two font files" only holds with no italic. | Yes | No italic; sizes stated; preload and fallback matching added. |
| 9 | "One orange mark per view" was unworkable, and the pale rule colour cannot be used for input borders. | Yes | Orange now means "live or actionable" only. Badges and focus ring are ink. A darker border colour added. |
| 10 | Case-study schema, work-index filters, extra structured data, and browser tests on every push were more than a 20-page site needs. No test runner was named. | Yes | Three required fields; no filters; fewer structured-data types; GitHub Actions named; browser tests run before milestones. |
| 11 | No mobile menu pattern; margin column undefined at mid widths. | Yes | Mobile menu specified; margin column appears from 1100 px; five check widths. |
| 12 | Documents referred to files that did not exist yet, and silently overrode rules in `CONTEXT.md`. | Yes | This file and the README written; the override is stated in `05`. |

## What the reviewer tried to fault and could not

- Astro static output over Next.js, and no CMS.
- Hosting on Cloudflare Workers static assets.
- Every stated contrast ratio (recomputed independently).
- The TypeScript version pin.
- CSS-first motion with fallbacks.
- Removing the AI-generated images, the "AI / ML" service, and the invented statistics.
- Copying mail records before the nameserver change, and the rollback plan.
- No smooth-scroll or WebGL libraries site-wide.
- Leaving out Tailwind ("sensible, not contrarian").

## Technical claims re-verified by the reviewer

| Claim | Result |
|---|---|
| Workers static assets honour `_headers` and `_redirects` | True. Not applied to the Worker's own responses; no query-string matching. |
| Workers custom domains need the domain's DNS at Cloudflare | True |
| One Worker can serve the static site and handle a form POST on the free plan | True |
| Turnstile is free | True |
| Astro 7 is current; a static site needs no adapter on Workers | True |
| `astro check` supports TypeScript 6, not 7 | True |
| CSS scroll-driven animations | Chrome 115, Safari 26, Firefox 159; about 89% of users |
| Cross-page view transitions | Chrome 126, Safari 18.2, Firefox partial; about 90% |
| Archivo ships as a variable font with weight and width axes | True |

## Still unverified after review

- Whether Ramora controls `ramora.com`.
- Whether the listed projects are real and shipped.
- Motion on the reference sites (read from code, not watched).
- Any measured speed: no build has been run.
- Browser support for the optional Bluetooth scan demo, beyond the general position that Safari and Firefox do not support it.
