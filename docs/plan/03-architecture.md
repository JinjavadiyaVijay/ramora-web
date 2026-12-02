# 03 — Technical architecture

Version numbers were checked on the web on 2 Dec 2026. Re-check them on the day the project is scaffolded.

## 1. What the site actually needs

- 20–40 pages of content, edited by developers in Git.
- A handful of interactive diagrams.
- One contact form.
- Fast on a mid-range Android phone; strong search visibility.
- No user accounts, no database, no content editors outside the team.

That is a content site. The architecture should be the smallest one that does this well and stays easy to maintain for years.

## 2. Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Astro 7** (static output) | Builds plain HTML. Ships no JavaScript unless a component asks for it. Built-in typed content, image optimisation, and font handling. |
| Language | **TypeScript 6.0** (strict) | Catches content and component mistakes at build time. Pinned below 7.0: Astro's checker does not support TypeScript 7 yet. |
| Content | **Markdown and JSON in Git**, validated by schemas | A case study with a missing field fails the build instead of shipping broken. |
| Styling | **Plain CSS with design tokens**, scoped per component | Modern CSS covers nesting, variables, and container queries. No styling dependency to upgrade. |
| Animation | **CSS first**, plus small hand-written TypeScript for the diagram and calculator. **GSAP only if a scene needs scroll-scrubbed timelines** | Scroll-driven CSS animation is supported in current Chrome, Safari, and Firefox (about 89% of users); everyone else sees the finished state. |
| 3D | **No 3D library site-wide.** One lazy-loaded model viewer on a case-study page, only when Ramora supplies a real CAD model | Abstract 3D costs 130–300 KB and says nothing. A real product model is worth its weight, on the one page that shows it. |
| Interactive components | Astro components with plain scripts. **Astro "islands" are the escape hatch**: if a future feature needs a UI framework, it can be added to that one component without touching the rest | Keeps the default at zero JavaScript without closing the door. |
| Contact form | **One small Cloudflare Worker function** + Turnstile spam check + email | Replaces Formspree, whose free tier is 50 messages a month and described as for testing. |
| Hosting | **Cloudflare Workers static assets** | Already in use. See `04-deployment.md`. |
| Analytics | **Cloudflare Web Analytics** | Free, no cookies, so no consent banner. |
| Tests | Type check, build, link check, a short browser smoke test with an accessibility scan | Enough to stop a broken deploy; small enough to keep running. |

### Alternatives considered

**Next.js.** It would work, but every page would carry React's runtime for content that never changes. Hosting it on Cloudflare needs an adapter layer; hosting it on Vercel needs the paid plan for a company site. It adds monthly security patching for server features this site would not use. *Its real advantage:* the animated component libraries are all React. This plan does not use those libraries, so the advantage does not apply.

**Keeping hand-written HTML.** Zero dependencies, but at 20+ pages the header, footer, and metadata are copied into every file, images are optimised by hand, and nothing checks the content. The current site already shows the result: four different email domains across five pages.

**Tailwind CSS 4.** A reasonable choice and build-time only. Left out because about 25 components with scoped CSS do not need it, and it would be one more thing to migrate at its next major version. If the developers who will maintain the site prefer Tailwind, switching is cheap at the start and this is the time to say so.

**React with shadcn/ui.** Not needed: the site has one form and one interactive diagram. The shadcn MCP server and the 21st.dev tools are available in this environment but would only be useful if the plan used React.

**A CMS (WordPress, Sanity).** Only worth it when non-developers edit content. They do not today. Astro's content layer can read from a CMS later without rebuilding the site.

**Lenis, three.js, Spline, Lottie, ShaderGradient.** Each costs between 76 KB and 500 KB to deliver one visual effect, and several hurt scrolling on phones.

### Dependencies that ship

Runtime: none required. Two conditional additions, each loaded only on the page that uses it: GSAP (about 3.15) if a scene needs scroll-scrubbed timelines, and a model viewer if a real 3D model is supplied.

Build and development: `astro`, `typescript`, `@astrojs/check`, `@astrojs/sitemap`, `wrangler`, `@playwright/test`, `@axe-core/playwright`. Link checking runs as a GitHub Action, not a package.

## 3. Repository structure

```
ramora/
├─ src/
│  ├─ content/               The words. Editing the site mostly means editing here.
│  │  ├─ work/               one Markdown file per case study
│  │  ├─ services/           one Markdown file per service
│  │  ├─ team.json
│  │  └─ faq.json
│  ├─ content.config.ts      schemas: which fields each content type must have
│  ├─ config/
│  │  └─ site.ts             company name, contact details, navigation. One place only.
│  ├─ styles/
│  │  ├─ tokens.css          colour, type, spacing. The design system in one file.
│  │  ├─ base.css            reset and element defaults
│  │  └─ prose.css           styling for Markdown bodies
│  ├─ layouts/               Base, Page, CaseStudy, Service
│  ├─ components/
│  │  ├─ layout/             Header, Footer, Section, Container
│  │  ├─ ui/                 Button, StatusBadge, Figure, SpecTable, Tag
│  │  ├─ blocks/             Hero, CaseRow, CaseMeta, IssuesResolved, FAQ, ContactForm…
│  │  └─ diagrams/           SignalChain, OwnershipChain, per-service figures
│  ├─ lib/                   seo.ts (metadata and structured data), small helpers
│  ├─ assets/                images, processed at build time
│  └─ pages/                 routes only; each file is a few lines assembling blocks
├─ worker/
│  ├─ contact.ts             the form handler
│  └─ contact.test.ts
├─ public/                   favicon, robots.txt, _headers, _redirects, default share image
├─ tests/                    smoke.spec.ts
├─ docs/                     this plan, plus DESIGN.md and CONTENT-GUIDE.md once built
├─ legacy/                   the current site, kept until launch, then deleted
├─ astro.config.ts
├─ wrangler.jsonc
└─ package.json
```

### How the modules stay independent

- **Content never contains layout, and components never contain copy.** Changing a case study touches one Markdown file.
- **Company facts live in `config/site.ts` only.** The email address exists in one place.
- **Design values live in `tokens.css` only.** Components refer to tokens, never to raw colours or sizes.
- **Each component is one file** with its markup, scoped styles, and (rarely) script. Deleting a component deletes everything about it.
- **Dependencies point one way:** pages → layouts → blocks → ui → tokens. Diagrams depend on tokens only.
- **Pages are thin.** A page file lists blocks in order and passes content in.

### Naming

Components in `PascalCase.astro`. Content files and URLs in `kebab-case`. Design tokens as `--color-ink`, `--space-6`, `--font-mono`.

### Housekeeping this rebuild should include

- Move `ats-tracker/` to its own private repository. It is an internal tool that handles candidates' personal data and has nothing to do with the website.
- Drop the unused 251 MB video and the AI-generated images. `images/` is 273 MB today.
- Decide between the two GitHub repositories (`ramora` private, `ramora-website` public) and deploy from one.

## 4. Content model

**Case study** (`src/content/work/*.md`):
`title`, `summary` (one sentence with the result), `status` (shipped / field-trial / prototype), `environment`, `industry`, `client` (name, or "under NDA"), `year`, `duration`, `team`, `owned` (which chain segments Ramora built), `parts` (MCU, radio, sensors), `stack`, `results` (each a number with its unit and what was measured), `issues` (problem, what was done, outcome), `deliverables`, `images` (each with alt text and a real/drawing flag), and the body text.

Only `title`, `summary`, and `status` are required. Everything else is optional, and a block with no data is not rendered. A study without verified numbers still builds; it simply shows no numbers. This lets the site launch with thin case studies and deepen them as facts arrive.

**Service** (`src/content/services/*.md`): `title`, `summary`, `segment` (its place on the chain), `problems`, `capabilities` (named, each optionally linked to a project that used it), `faq`, body.

**Team** and **FAQ**: plain JSON lists.

## 5. Animation implementation

| Piece | How |
|---|---|
| Signal chain | Stages and panels in HTML, laid out with flexbox (row on desktop, column on phones). Connectors and the pulse drawn with SVG and CSS |
| Stage selection | A small script following the standard tabs pattern for keyboard and screen readers. Panel area has a reserved height so opening one does not shift the page. Without JavaScript, all panels are shown in order |
| Battery calculator | A plain form and about 40 lines of arithmetic; works without any library |
| Section reveals | CSS scroll-driven animation inside `@supports`, so older browsers simply show the content |
| Page-to-page transition | The browser's native cross-page view transition; no script |
| Reduced motion | One media query in `base.css` switches all of the above off |

Each script is included only on the pages that use it. The hero diagram's script is small enough to load with the page.

The expensive part of this list is not the hero. It is the bespoke figure for each service page. Launch scope is two (Bluetooth and firmware); the rest reuse the chain.

## 6. SEO

- Every page: unique title and description, canonical URL, Open Graph and share-card tags, generated from one helper.
- Structured data: `Organization` site-wide, `Article` on case studies, `BreadcrumbList`. Others only if a specific search feature justifies them.
- `sitemap.xml` generated at build. `robots.txt` in `public/`.
- Clean URLs. The four current `.html` addresses redirect to their new section. The old `?id=` variants are not mapped one by one: the redirect file cannot match query strings, and those addresses have only ever existed on the temporary `workers.dev` hostname, so there is almost nothing in search engines to preserve.
- Real text everywhere, including inside diagrams.
- Pages written with concrete, quotable facts. Competitors now track AI assistants as a lead source, and assistants quote specifics.
- One default share image at launch; per-case-study images later if wanted.

## 7. Security

- No server, no database, no login: very little to attack.
- Response headers for pages set in `public/_headers`: a Content Security Policy, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and a ban on framing. That file does not apply to the form handler's own responses, so the handler sets its headers itself.
- The Content Security Policy uses Astro's built-in support to hash the small inline scripts and styles Astro generates. It allows this site plus two Cloudflare origins: `challenges.cloudflare.com` (Turnstile) and `static.cloudflareinsights.com` (analytics).
- Form handler: verifies the Turnstile token on the server, validates and length-limits every field, includes a hidden trap field for bots, rate-limits by address, sends only to a fixed inbox, and returns no internal error detail.
- Secrets live in Cloudflare, never in Git.
- Fonts and the site's own scripts are self-hosted. The only third-party scripts are the two Cloudflare ones above.
- Until the new form is proven on the production domain, the existing Formspree form stays as the fallback.
- Dependency updates checked monthly.

## 8. Performance budget

Targets for the Home page on a mid-range Android phone over 4G. These are goals to measure against during the build, not results.

| Measure | Target |
|---|---|
| Largest Contentful Paint | under 2.0 s |
| Cumulative Layout Shift | under 0.05 |
| Interaction to Next Paint | under 150 ms |
| JavaScript delivered | under 30 KB compressed without GSAP |
| Total page weight | under 400 KB |
| Font files | 2 (`woff2`, Latin subset, no italic), about 105 KB together; headline font preloaded with a metric-matched fallback |
| Lighthouse mobile | performance ≥ 90, accessibility ≥ 95 |

The current Home page loads a 3.7 MB video and a 532 KB logo.

## 9. Testing and quality checks

Checks on every push run in **GitHub Actions**, which can block a merge. (Cloudflare's own build only deploys; it does not gate pull requests.)

| Check | Tool | When |
|---|---|---|
| Types and content schemas | `astro check` | Every push |
| Build succeeds | `astro build` | Every push |
| Internal links resolve | a link-check action over `dist/` | Every push |
| Form handler logic | Node's built-in test runner | Every push |
| Pages render, navigation and mobile menu work, form validates, no console errors | Playwright smoke test | Before each milestone review and before launch |
| Accessibility rules | axe, inside the smoke test | Same |
| Speed | Lighthouse, by hand | Before each milestone review and before launch |
| Real devices | One Android, one iPhone | Before launch |

## 10. Documentation to maintain

- `CONTEXT.md` (already exists): rewritten at launch to describe the new project.
- `docs/DESIGN.md`: the design system as built.
- `docs/CONTENT-GUIDE.md`: how to add a case study or a service, with the field list.
- `docs/rebuild/`: this plan, kept as the record of why decisions were made.
