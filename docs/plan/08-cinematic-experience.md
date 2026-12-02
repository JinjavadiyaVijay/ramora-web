# 08 — Cinematic & Interactive Experience Opportunities for Ramora

Researched 2 Dec 2026. Nothing in this document has been built. It is here for you to choose a direction.

## How this was researched

- **Visited in Chrome and inspected (9 sites):** Apple AirPods Pro 3, FT "Inside the miracle of modern chip manufacturing", Neal.fun The Deep Sea, The Boat (SBS), Noomo Labs, Unseen Studio, Active Theory, Lusion, Bruno Simon. On each I scrolled, then read the page from inside: which files it loaded, canvas and video elements, page height, how much real text exists, which libraries are in the code, and whether it has reduced-motion rules.
- **Read, not visited:** makers' case studies and current technical facts, gathered from published sources. These are marked "published".
- **Not done:** no real phone, no test with the reduced-motion setting on, no audio. Transfer sizes are what the browser reports and undercount files from other domains. Lusion's loader stayed at 6% for about 30 seconds in my automated tab, so I could not experience that site.

## 1. The best websites, and how they actually work

### Visited and measured

| Site | What scrolling does | How it is built (measured) | Weight and text |
|---|---|---|---|
| **FT, chip manufacturing** `ig.ft.com/microchips` | A 3D model stays fixed on screen while text cards scroll past; each card moves the camera from a football down to a 50 nm transistor | Normal page scroll, 33,000 px tall. 3 sticky canvases, Three.js, scrollama (fires at each text step), 28 `.glb` models | 2.1 MB at load. **17,900 characters of real HTML text.** Has reduced-motion rules |
| **Apple, AirPods Pro 3** | Product stays pinned while it turns, opens and is labelled; sections hand over with fades | Normal page scroll, 28,400 px (39 screens). 12 sticky elements, 16 `<video>` elements, Apple's own animation system. No WebGL at load | 11.7 MB after scrolling a quarter of the page; the hero video alone is 9.2 MB. Has reduced-motion rules and a class that switches to a simpler layout |
| **Neal.fun, The Deep Sea** | You descend; a fixed counter shows depth; animals appear at their real depth | Normal page scroll, **183,000 px (251 screens)**. 129 PNG images in ordinary HTML, one WebGL canvas for background particles only. Nuxt | 1.5 MB at load, images load as you go. No reduced-motion rules found |
| **The Boat, SBS** | Scroll moves through an illustrated graphic novel with sound; chapters down the side | Page itself does not scroll: a hidden 175,000 px container is read and drives a Three.js canvas. TweenMax, CreateJS, 27 audio files. Click-to-start gate, auto-scroll option | 4.8 MB before you can start. States "a 20 minute viewing experience" |
| **Noomo Labs** | Camera flies through a 3D space as you scroll | Nuxt, Three.js, GSAP ScrollTrigger, page 10,400 px. Start gate with sound toggle | 8.2 MB before you can start. 856 characters of text |
| **Unseen Studio** | Scroll moves between 3D rooms | Three.js, GSAP ScrollTrigger, Howler; 12 `.glb`, 14 `.ktx2` textures. Page does not scroll natively. "Enter / Enter without audio" gate | 7.1 MB before you can enter. About 350 characters of text |
| **Active Theory** | Scroll drives one full-screen scene | Own framework (Hydra). One canvas, 93 HTML elements in total, page does not scroll natively | 57 characters of text on the page |
| **Lusion** | (could not experience) | Three.js with custom binary assets; page does not scroll natively | Loader did not finish in my session |
| **Bruno Simon** | No scrolling: you drive a car around a 3D world | WebGPU canvas, Three.js, Rapier physics, Howler; 23 models, 30 sounds; gamepad support | 6.1 MB at the intro. **5 characters of text on the page** |

### Published references closest to Ramora's subject (not visited)

| Site | What it shows | Why it matters |
|---|---|---|
| iyO One (2026, Awwwards case study) | A device separates into an exploded view from real CAD; Three.js, GSAP, Lenis; three-person team | Real hardware CAD made web-ready by a small team |
| "How a watch works" (balian.dev) | Parts lift off, cut planes, full explode; Three.js, GSAP ScrollTrigger, **Astro**; line-drawing render | Same framework as Ramora's site; line style matches the current design |
| Cadence OrCAD home (Noomo, 2023) | A gamepad comes apart into its PCB, then a schematic | Literally a PCB story |
| encoway (MORR Design) | A device with a visible PCB explodes; one pre-rendered video scrubbed by scroll | The cheapest route: render once, scrub |
| NYT, AI data centres (2025) | Chip → rack → data centre in pinned illustrated steps | A chip-to-system story with drawings only |
| Cerebrium (Codrops, Jul 2026) | Several 3D scenes explain cloud infrastructure; dropped WebGPU after 20-second shader compiles | Makes "cloud" visible; a warning about WebGPU |

## 2. What the research answers

1. **What happens on each scroll.** Two models. In the first (Apple, FT, Deep Sea) the page scrolls normally and a visual is pinned while it changes. In the second (The Boat, Unseen, Active Theory, Lusion) the page does not scroll at all; the site reads the wheel and moves a 3D scene itself.
2. **How scenes connect.** By holding one thing constant across the cut: Apple keeps the product, FT keeps the camera move, Deep Sea keeps the depth counter. The studio sites blend two 3D scenes with a shader.
3. **What triggers animation.** Either scroll position (a value from 0 to 1 through a pinned section) or crossing a threshold (FT fires when a text card reaches the middle).
4. **Tied to scroll or independent.** The best sites use both on purpose: the camera or object is tied to scroll, so you can stop and reverse; small things (labels, pulses) play on their own once triggered.
5. **How 3D is made.** Modelled in Blender or from CAD, exported as glTF, compressed (Draco or Meshopt for geometry, KTX2 for textures), lighting baked in advance. Lusion's maker: "You don't need to do everything real-time" (published).
6. **How layers work together.** On FT and Apple the text is ordinary HTML over a pinned canvas or video. On the studio sites almost everything, text included, is drawn in the canvas.
7. **How timing is synchronised.** One number, scroll progress, drives everything. Noomo animates the camera in Blender and maps scroll to that timeline (published).
8. **What makes it cinematic.** One subject per screen, a camera that moves with purpose, dark or plain backgrounds, large type used sparingly, and restraint: Apple's page has 39 screens and only a handful of big moves.
9. **Mobile.** Not tested by me. Published: Noomo keeps a separate mobile timeline and about eight quality levels; Bruno Simon ships a lower mobile preset; Apple served a single still image on slow connections; Neal Agarwal says his ideas often do not work on mobile.
10. **Trade-offs.**
    - *Weight:* the studio sites load 5 to 8 MB before the visitor can do anything. The median mobile page is about 2.5 MB (HTTP Archive 2025, published).
    - *Search:* Google states its crawler does not support WebGL. Three of the sites have under 400 characters of text. FT has 17,900.
    - *Accessibility:* only 2 of the 9 sites I inspected (Apple, FT) have any reduced-motion handling.
    - *Usability:* Nielsen Norman Group (2023): "scrolljacking leads to more user pain than benefits".

**Conclusion:** the award-winning studio sites are advertisements for the studios. The two that explain a technical subject well, FT and Apple, both use a normal scrolling page with a pinned visual and real text. That is the model for Ramora.

## 3. Story concepts for Ramora

Your example chain (hardware → PCB → firmware → … → product) is a list of departments. A story needs one thing the visitor follows. Five candidates:

| | Concept | What scrolling means | What it proves |
|---|---|---|---|
| A | **One reading.** Follow a single depth measurement from the water, into the sensor, through the board, into a 7-byte packet, across the air, onto a phone, into the cloud, to the person who acts on it | Distance travelled by the data | That one team owns every hand-over. Real numbers at each stop (bytes, microamps, milliseconds) |
| B | **Take it apart.** A sealed device opens: case, seal, battery, board, chip, then the firmware inside the chip | Depth of disassembly | Hardware and firmware designed together |
| C | **A year on one coin cell.** Scrub through a device's year: asleep 99% of the time, waking, sending, the battery line falling | Time | Low-power skill, the thing clients fear most. Links to the battery calculator |
| D | **Where it lives.** Descend from the surface to working depth, with each marine project placed at its real depth | Depth in metres | Field experience. Only honest once depth ratings are confirmed |
| E | **The build.** Sketch → schematic → board layout → prototype → field unit → handover package | Project time | The process, and what the client owns at the end |

A is the strongest: it is Ramora's actual positioning ("the device and its app, built by one team"), the site already has its beginnings (the stack and the live signal chain), and it needs no asset Ramora does not have.

## 4. Opportunities, ranked

Scores are my judgment, 1 to 5. For the last two columns lower is better.

| Rank | Opportunity | Creative value | Business relevance | Complexity | Performance cost | Needs from Ramora | Effort (estimate) |
|---|---|---|---|---|---|---|---|
| 1 | **"One reading" scroll story** on Home, drawn in SVG/Canvas, replacing the separate stack and signal-chain scenes with one continuous journey | 4 | 5 | 2 | 1 | Nothing new | 4–6 days |
| 2 | **"A year on one coin cell"** time-scrub on the Bluetooth LE page | 4 | 5 | 2 | 1 | An engineer to check the numbers | 2–3 days |
| 3 | **Exploded device in real 3D** (FT pattern: pinned Three.js canvas, HTML text) | 5 | 4 | 4 | 3 | A CAD file of a device you may show, or approval to model a generic one, labelled as illustrative | 2–3 weeks |
| 4 | **Exploded device, pre-rendered** (Apple pattern: frames or video scrubbed by scroll) | 4 | 4 | 3 | 4 | Same as 3 | 1–2 weeks |
| 5 | **Per-project 3D viewer** on case study pages (rotate, cut away) | 3 | 4 | 2 | 2 | CAD and client permission per project | 1–2 days each |
| 6 | **Depth descent** on the Work page for the marine projects | 4 | 3 | 2 | 2 | Confirmed depth ratings | 3–4 days |
| 7 | Full WebGL world, virtual scroll, physics, sound (studio-site style) | 5 | 1 | 5 | 5 | A 3D artist and months | Not recommended |

Why 7 is last: it hides the text search engines need, takes 5 MB or more before anything appears, fails the accessibility requirement, and shows off web craft, which Ramora does not sell.

## 5. Technical feasibility and alternatives

| Need | Recommended | Alternative | Notes |
|---|---|---|---|
| Framework | Stay on Astro | | The watch demo above uses the same |
| Scroll | Native page scroll, visuals pinned with `position: sticky` | Smooth-scroll library (Lenis) | Lenis breaks CSS snapping and is criticised for accessibility (published) |
| Scroll-linked motion | CSS scroll-driven animations, with the small script the site already has as fallback | GSAP ScrollTrigger | CSS version is reported on by default in Chrome 115, Safari 26 and Firefox 159 (published; check before relying on it). GSAP has been free since April 2025 but is not open source |
| 2D drawing | SVG and Canvas 2D | Rive, Lottie | Rive's runtime is 220 KB or more; not needed for line drawings |
| 3D (only for rank 3) | Three.js on WebGL, loaded only when the scene is near | WebGPU; `<model-viewer>`; Spline | WebGPU still has gaps (Firefox on Linux, Android, Intel Mac) and slow shader compiles. Three.js is about 131 KB compressed |
| 3D assets | glTF with Meshopt, baked lighting | Draco | Published test: 12.8 MB scene → 0.86 MB with Meshopt |
| Pre-rendered (rank 4) | Image sequence on canvas for short clips | All-keyframe MP4 | Typical 150–250 frames is 9–11 MB; iOS will not show video seeks until the video has played once (published) |

### Rules I would hold any of these to

- All words stay in HTML. The visual is an addition, never the only copy.
- No loading gate, no "click to enter", no sound.
- Reduced-motion setting, no WebGL, or a slow connection: show a finished still image and the same text.
- Home stays under about 1.5 MB before scrolling; any 3D model under 2 MB and loaded late.
- The visitor can always scroll freely, backwards included, and the header navigation always works.

## 6. One thing to decide first

Earlier you asked for "one scroll goes to the next scene", and Home now does that with a script that takes over the mouse wheel. This brief asks to avoid excessive scroll hijacking, and the evidence above agrees. The two cannot both be kept. My recommendation: for the cinematic direction, remove the wheel takeover and let scroll position drive the pinned scenes smoothly, as Apple and FT do.

## Decisions needed from you

1. Which opportunities to pursue (my recommendation: 1 and 2 now; 3 only if you can supply a CAD file or approve an illustrative model).
2. Free scrolling or one-scroll-per-scene (see section 6).
3. Whether any device's CAD may be shown publicly.
