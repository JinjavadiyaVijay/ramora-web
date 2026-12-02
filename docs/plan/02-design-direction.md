# 02 — Design research, creative direction and site structure

Research date: 2 Dec 2026. Revised after independent review (see `06-plan-review.md`).

## 1. What the reference sites teach

Eleven reference homepages were fetched as HTML and CSS (fonts, colours, and sizes below come from those files). Shakti AI Tech Labs and the current Ramora site were viewed in a browser. Motion on the eleven was not watched in a browser, so motion notes for them are inferred from their code.

| Site | The decision worth learning from | Use for Ramora? |
|---|---|---|
| teenage.engineering | The spec list *is* the copy. Paper `#f5f5f5`, ink, and five signal colours each used once or twice. | **Yes.** Publish real numbers as the main content. |
| nothing.tech | A small uppercase monospace face for every label and button gives a "third voice". | **Yes**, for labels, part numbers, and specs. |
| particle.io | Every section is a claim plus four to six *named* things, tagged NEW / BETA. Hardware captioned like a parts list. | **Yes.** Named capabilities instead of icon-and-adjective cards. |
| linear.app | "Fig 0.1 / 0.2" captions; the real product drawn in the page, not a screenshot. Hairline borders, three surface levels. | Figure numbering **yes**. The hand-built UI and 160 animations **no**: too costly to maintain. |
| metalab.com | Case studies open with a metadata block (type, stage, deliverables). Work index is a list with one outcome sentence each. One accent colour. 93 KB page. | **Yes.** Adapted to MCU / radio / duration / what we owned. |
| work.co | A sentence headline, then third-party validation directly under it. Contact split by intent. 41 KB page. | **Yes.** Lightness as proof of competence. |
| stripe.com | Metric plus "products used" on customer cards. | The pairing **yes**. The canvas wave and gradients **no**: they are the origin of the look to avoid. |
| raycast.com | One house easing curve for all motion. | The easing discipline **yes**. Its 62 glass-blur effects **no**. |
| framer.com | Publishes its own page-speed numbers as proof. | **Yes**, a small "this page weighs N KB" footer note. |
| clay.global | Case rows: client, one-line result, tags. | Rows **yes**. Eleven videos and 440 KB of CSS **no**. |
| starlink.com | Imperative headlines ("Plug it in. Point at sky."). | Tone **yes**. Its JavaScript-only rendering **no**: invisible to search engines. |
| shaktiaitechlabs.in | Status badges on product cards ("Live", "In development"). A globe with a "live telemetry" readout panel. Pill chips for focus areas. Warm paper palette with a serif italic. | Status badges and the live readout idea **yes**. The globe **no**: a 3D library loaded for decoration. The warm palette stays Shakti's own. |

## 2. Rich animation, 3D and component libraries: the evaluation

These were asked about directly, so here is the reasoning for each, not just a verdict.

| Option | What it would give | Cost | Verdict |
|---|---|---|---|
| WebGL / 3D hero (three.js, Spline, shader backgrounds) | An abstract moving object, like the current sphere | 130–300 KB of script, weak on mid-range phones, Spline adds a watermark or a subscription | **No.** An abstract 3D shape is what the current site already has, and it says nothing about what Ramora builds. |
| **3D of a real product** | A buyer can turn an actual Ramora board or enclosure in the browser | A CAD export from Ramora, plus one lazy-loaded viewer component on that page only | **Yes, when a real model exists.** This is 3D with a purpose. Not possible until Ramora supplies a CAD file. |
| Animated component libraries (Aceternity, Magic UI, React Bits, 21st.dev, Motion Primitives) | Ready-made glowing cards, beams, animated grids | All need React and Tailwind on every page; their look is the generic AI/SaaS look | **No as a foundation.** A single pattern can be studied and rewritten by hand if one is ever wanted. |
| Lottie / Rive animations | Illustrated motion | 76–500 KB runtime; needs an illustrator | **No.** |
| Smooth-scroll libraries (Lenis) | "Buttery" scrolling | Moves scrolling onto the main thread; stutters on mid-range Android | **No.** |
| **Live technical demos** | The site itself does engineering in front of the visitor | Small, hand-written, no library | **Yes. This is where the site should impress.** See section 4. |
| Scroll-driven motion | Figures that assemble or advance as the reader scrolls | Native CSS in current browsers, static fallback elsewhere | **Yes**, used sparingly. |

The principle: **impress with things only an embedded engineering company could put on its website**, not with effects any agency template can buy.

## 3. Three directions considered

| | A. Datasheet (light) | B. Editorial studio (white) | C. Instrument panel (dark) |
|---|---|---|---|
| Look | Cool paper background, ruled lines, numbered figures, spec tables, one signal colour | Very large serif statements, white space, big photography | Flat dark panels, hairline borders, readout numerals |
| Says | "Engineers wrote this" | "A design studio" | "A developer tool" |
| Needs | Real numbers; drawings | Famous client names and professional photography | Strict restraint |
| Risk | Dry if the content is thin | Reads as a design agency; Ramora has neither names nor photos yet | Closest to the generic AI/SaaS dark look, and to the current site |

**Chosen: A, with live demos as the impressive layer and one dark band per page borrowed from C.**

Reasons:

1. It turns Ramora's real material (parts, measurements, signal paths) into the visual design. It does not depend on photography, which Ramora does not have yet.
2. The niche is split between dark-blue-with-cyan (the current site and most Indian competitors) and corporate white-with-stock-photos. This is neither.
3. It is light in every sense, so it stays fast on ordinary phones and prints cleanly when a buyer forwards a case study.

Two honest risks:

- **It could read as plain** to an owner who asked for something impressive. That is why the first prototype shows the hero at two intensities side by side (section 4), so the choice is made by looking, not by argument.
- **A datasheet look with invented numbers reads as costume.** The rule is strict: no figure, callout, or measurement appears unless it is real. Where a fact is missing, the block is left out.

## 4. Creative direction: "Field datasheet"

### Positioning line

Default, safe on today's evidence:

> **The device and its app, built by one team.**
> Firmware, hardware, Bluetooth, and the mobile and web software that talks to it.

Upgrade, once at least three of the marine and field projects are confirmed as shipped:

> **Connected devices for places that are hard on electronics.**
> Underwater, at sea, trackside, and running for years on one battery.

The second line is stronger and no competitor found uses it, but it rests on the project list, which is the least verified material on the current site. Standalone web and mobile work and developers for hire keep their own pages under either line.

### The signature: a signal you can follow

```
SENSOR  →  FIRMWARE  →  RADIO  →  APP  →  CLOUD
```

Other firms draw this chain as four static boxes (Indeema and Blue Maestro both do). The difference here is that **one real reading travels through it**, and the visitor watches it change form at each stage:

| Stage | What the visitor sees |
|---|---|
| Sensor | A small waveform: a depth or temperature trace |
| Firmware | The same value as a packed data frame, in hexadecimal |
| Radio | The Bluetooth packet with its signal strength |
| App | The reading on a phone screen |
| Cloud | A row landing in a table with a timestamp |

Selecting a stage opens a panel: what Ramora does at that layer, which parts it has shipped there, and which projects used it. The reading shown should be a real captured one from a Ramora device; until one is supplied it is labelled as an illustration.

Where it appears:

- **Home:** the hero figure ("Fig. 1"), interactive.
- **Service pages:** that service's stage enlarged into its own figure.
- **Case studies:** a static version with the stages Ramora built filled in and the rest outlined, so scope is visible at a glance.
- **Services overview:** a plain linked list. The interactive version has one behaviour (open a panel) and is not reused as navigation.

How it is built: stages and panels are ordinary HTML (so text wraps, zooms, and reads aloud properly, and the row turns into a column on a phone by changing one layout property). Only the connecting lines and the travelling pulse are drawn graphics. On a phone, a stage's panel opens directly beneath it. Without JavaScript, all panels are simply shown in order.

### Live demos (the impressive layer)

| Demo | Where | What it does | Notes |
|---|---|---|---|
| **Battery-life calculator** | Bluetooth and firmware pages | Enter sleep current, transmit interval, and battery capacity; get years of life, with the working shown | Useful enough that engineers bookmark and share it. No competitor in India offers one. |
| **Scan for Bluetooth devices from this page** | Bluetooth page | A button that lists nearby BLE devices using the browser | Works in Chrome and Edge on desktop and Android; hidden elsewhere (Safari and Firefox do not support it). Optional: build only if the Phase 2 review asks for it. |
| **Exploded drawing that assembles on scroll** | One case study | A line drawing of a device comes together as the reader scrolls | Needs a reference photo or CAD export of a real device. |
| **3D model of a real board** | One case study | Drag to rotate the actual product | Needs a CAD file from Ramora. |

### The first prototype shows two intensities

At the Phase 2 review the Home hero is shown twice:

- **Quiet:** the chain as a clean figure with one pulse.
- **Live:** the chain carrying a reading through all five forms, with large condensed headlines (96–120 px on desktop).

Both on the two candidate paper colours below. The owner picks by looking.

### Illustration instead of fake photography

The current project images are AI-generated. They will be removed. Until real photos arrive, projects are shown with **line drawings in the style of a patent figure**: honest about being drawings, consistent, and light. A real photo replaces the drawing whenever Ramora supplies one. Simple block-level drawings can be made in code; an accurate drawing of a specific device needs a reference photo or CAD export.

## 5. Design system

### Colour

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `paper` | `#ECEFEC` | Page background: a cool grey-green, like drafting film | |
| `ink` | `#101413` | Text, primary buttons, status badges, focus ring | 16.0:1 on paper |
| `muted` | `#56605B` | Secondary text | 5.6:1 on paper |
| `border` | `#76807B` | Input and button outlines | 3.5:1 on paper |
| `rule` | `#C2C8C3` | Decorative 1px lines only | |
| `signal` | `#E8500A` | The pulse and live data inside figures. Never small text on paper | 3.3:1 on paper |
| `signal-text` | `#A83800` | Links | 5.6:1 on paper |
| `deep` | `#0C1B1F` | The one dark band per page | paper on deep 15.2:1 |
| `signal-bright` | `#FF6A1F` | Accent inside the dark band | 6.2:1 on deep |

Ratios were calculated and meet WCAG AA for the uses listed.

**Why cool paper.** The first draft used a warm cream (`#F4F2EC`). Cream with burnt orange and monospace labels has become one of the most-copied "AI-made" looks of 2025–26, and it is also close to Shakti's palette. A cool neutral with the same orange reads as equipment and instrumentation instead. Both are shown at the Phase 2 review.

**The orange rule.** Orange means *live or actionable*: the pulse and data values inside figures, and links. Everything else is ink and grey. Status badges are ink. This replaces the current cyan, the most common accent in this niche. Orange is also the colour of marine safety equipment, which ties it to the portfolio.

No gradients, no glow, no glass blur, no drop shadows.

### Typography

Two families, both open-licence (SIL Open Font License), self-hosted.

| Role | Face | Notes |
|---|---|---|
| Headlines and body | **Archivo** (variable: weight and width axes) | One file covers condensed headlines and normal-width body. The current site already uses Archivo Narrow, so this continues the brand. |
| Labels, specs, figure captions, code | **IBM Plex Mono**, one weight | Uppercase, small, letter-spaced, for the "third voice". |

Font weight on the wire: Archivo upright is about 90 KB, Plex Mono about 15 KB. **No italic** is loaded (it would add about 100 KB); emphasis uses weight. The headline font is preloaded and its fallback is metric-matched so text does not jump when it arrives.

Scale (fluid between 360 px and 1280 px screens): 13 / 15 / 17 (body) / 21 / 28 / 40 / 56 / 76 px, with hero headlines up to 120 px on wide screens. Body line length capped near 68 characters. Sizes use `rem` and `clamp()`, so browser zoom works.

The pairing is a proposal, confirmed or changed at the Phase 2 review on a real page.

### Space and grid

- Spacing steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px.
- 12 columns on desktop, content width 1200 px.
- From 1100 px wide, a narrow left margin column carries section numbers and figure labels, as in a datasheet. Below 1100 px those labels sit above their content.
- Structure comes from 1px rules and alignment, not cards.
- Corners are square (0–2 px radius). This alone separates the site from the rounded SaaS look.

### Components

| Group | Components |
|---|---|
| Layout | Header (with mobile menu), Footer, Section (numbered), Container |
| Basics | Button, Link, StatusBadge (Shipped / Field trial / Prototype), Figure (numbered caption), SpecTable, Tag |
| Content blocks | Hero, CaseRow, CaseMeta, IssuesResolved, DeliverablesList, EngagementTable, TeamRoster, FAQ, CallToAction, ContactForm, Prose |
| Diagrams and demos | SignalChain (interactive), OwnershipChain (static), BatteryCalculator, one figure per flagship service |

About 25 in total. Each is a single file with its own styles.

### Buttons and interaction

- Primary: solid ink rectangle, paper text. Secondary: 1px `border` outline. Text link: `signal-text` with an underline.
- Hover changes colour only. Focus shows a 2px ink ring, offset, on every interactive element.
- Touch targets at least 44 px.

### Motion principles

1. **Motion explains.** Things move to show how a signal travels or what changed. Nothing moves for decoration.
2. **One composed moment per page.** Everything else is still.
3. State changes take 150–250 ms. Reveals take 400–700 ms. One easing curve site-wide.
4. Only position and opacity animate, so phones stay smooth.
5. No scroll hijacking, no smooth-scroll library, no parallax.
6. With "reduce motion" switched on in the operating system, every figure shows its final state, still.

### Responsive strategy

Designed first at 360 px wide, then checked at 768, 1024, 1280, and 1536. The phone layout is designed, not shrunk: the chain becomes a column with panels opening in place, spec tables become label–value lists, the margin column folds into the flow.

**Mobile menu:** a full-screen sheet opened by a real button, built on the browser's native dialog element so focus handling and the Escape key work without custom code. (The current site's mobile menu was broken for this reason.)

Tested on a real mid-range Android phone and an iPhone before launch.

### Accessibility standard

WCAG 2.2 level AA. Semantic HTML, a skip link, full keyboard operation including the diagram and calculator, visible focus, text alternatives for every figure, no text baked into images, and contrast as tabulated above.

### How pages stay related without looking identical

Every page shares the grid, type, rules, and colour. Each page *type* has its own kind of figure:

| Page type | Its figure |
|---|---|
| Home | The interactive signal chain |
| Service | A close-up of that layer, or a calculator |
| Case study | Spec block, ownership chain, issues resolved |
| How we work | A timeline with the deliverable at each step |
| Hire | A comparison table of engagement models |
| About | The team as a roster |

At launch, two service pages (Bluetooth and firmware) get a bespoke figure. The others reuse the chain close-up. More are added later if they earn it.

## 6. Site structure

### Navigation

`Work` · `Services` · `How we work` · `Hire` · `About` · **Start a project**

Work comes first because proof is what the buyer is looking for. Services opens a plain list of its pages. No mega menu.

### Sitemap

```
/                         Home
/work/                    Case-study index
/work/<project>/          One page per confirmed project
/services/                Services overview
/services/firmware/
/services/bluetooth-le/
/services/iot-systems/
/services/hardware-design/     only if done in-house
/services/mobile-apps/
/services/web-dashboards/      web and SaaS merged
/how-we-work/             Process, deliverables, IP, NDA, communication
/hire/                    Engineers for hire
/about/                   Team and company
/contact/
/privacy/
```

About 20–22 pages when full. The first launch can be smaller (see the roadmap).

**After launch, if they earn a place:** `/notes/` (engineering articles), up to three industry pages (marine, asset tracking, worker safety), each only with at least two real projects behind it.

**Removed:** the "AI / ML Development" service (no project behind it); the nine separate "Hire React developer / Hire Angular developer…" menu links, which all lead to one page today; "SaaS Platforms" as its own service.

### Page by page

| Page | Purpose | For whom | Key content | Visual | Interaction | Goal |
|---|---|---|---|---|---|---|
| **Home** | Say what Ramora is in five seconds, then prove it | A founder or product lead with a device to build | Positioning line; the signal chain; three or four case rows; what you receive at handover; reply-time promise | Hero figure on paper; one dark band for the work list | The chain | Start a project, or open a case study |
| **Work index** | Let a buyer find a project like theirs | Evaluators | Ruled list: project, environment, one line on what was built, parts, status badge | List, not cards | None (ten rows need no filter) | Open a case study |
| **Case study** | Prove one build in detail | Technical evaluators | Metadata block (industry, MCU, radio, duration, team, what we owned); the problem; issues resolved; ownership chain; what was handed over | Spec block at top; numbered figures | Optional exploded drawing or 3D model | "Discuss a similar build" |
| **Services overview** | Route to the right service | Buyers who think in capabilities | One paragraph per service, in chain order | Ruled list | None | Open a service page |
| **Service page** (×5–6) | Rank for a specific search and show depth | Buyers searching "BLE firmware development" and similar | The problems at this layer; named parts and tools actually shipped; the figure or calculator; related projects; FAQ | One detailed figure | Calculator or stepped figure | Start a project |
| **How we work** | Remove the fear of outsourcing hardware | First-time outsourcers | Steps with the deliverable at each; the full handover list; IP and NDA terms; meeting rhythm; overlap hours | Timeline | None | Start a project |
| **Hire** | Sell engineers by the month | CTOs who need people | Roles available; three engagement models side by side; how vetting works; reply time | Comparison table | None | Hiring enquiry form |
| **About** | Show the people | Anyone deciding whether to trust | Named team with roles; the real photo; the bench; address and legal entity | Roster; real photography only | None | Contact |
| **Contact** | Make enquiring easy | Everyone | Short form (name, email, what are you building, optional file link); reply-time promise; NDA on request; direct email | Plain | Inline validation | Send |

### Open structure questions

- Is "Hire" a main business line (keep in the top navigation) or secondary (move to the footer)?
- Should there be a priced first step, such as a fixed-scope feasibility study? Research says it is the strongest under-used offer in this market, but it is a business decision.
