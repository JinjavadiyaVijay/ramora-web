# 01 — Business and market

Research date: 2 Dec 2026. Sources: the repository, earlier session notes, the live site, and web research on about 45 competitor sites fetched that day.

## 1. What Ramora is, from the evidence

**Ramora Technologies Pvt Ltd**, Rajkot, Gujarat. A small engineering services company. The one real team photo in the repo shows eight adults in company shirts.

It sells two things:

1. **Product engineering for connected devices**: firmware, Bluetooth Low Energy (BLE), IoT systems, hardware/PCB, plus the mobile app and web dashboard that go with the device.
2. **Developers for hire**: React, Angular, Vue, Node.js, Python, Laravel, Android, iOS, Flutter.

Buyers, as far as the repo shows: overseas product companies and startups (a UK client reviewed the site in November 2026).

### The portfolio is the interesting part

The site lists ten projects. Read as a set, they are unusually specific:

| Project | Environment | Technology named in the repo |
|---|---|---|
| Underwater Diver Safety System | Underwater, acoustic comms | Ultrasonic transducers, STM32, custom PCB |
| Lign Light Oxygen Indicator | Rebreather diving, mask-mounted HUD | Fibre-optic display |
| Underwater Depth & Temp Logger | Commercial fishing gear | Pressure sensors, BLE 5.0, Android app |
| Fishermen Gear Accountability | Fishing vessels | UHF RFID, Raspberry Pi, web portal |
| Asset Tracking Solution | Ports, warehouses, fleets | LTE-M, nRF9160, AWS IoT Core, React |
| Intelligent Geofence System | Construction and mining fleets | GSM modems, Python, Redis |
| Sub-Centimeter Positioning | Railroad worker safety | RTK GNSS, LoRaWAN |
| Lightweight Asset Beacon | Small-asset tracking, 3-year battery | nRF52, Altium, BLE |
| Portable Timing System | Mountain-bike and track events | BLE timing gates, mobile app |
| Ingestible Core Temp Pill | Athletes, high-risk workers | Low-power RF / NFC |

Five of ten are marine or underwater. Almost all are battery-powered devices that work outdoors, in water, or on moving equipment, with a phone app or dashboard attached. **That is a position most competitors cannot copy.** The current site hides it behind a generic "IoT, BLE & Mobile Solutions" headline.

## 2. What is not verified

This matters more than any design decision. The current site contains content that looks generated or left over from a template. None of it should move to the new site until someone at Ramora confirms it.

| Item | Where | Problem |
|---|---|---|
| "8+ years", "500+ projects delivered", "98% client satisfaction" | `hire-developers.html` | Template numbers. 500 projects is not plausible for a team this size. |
| Case-study outcomes: "5x reduction in lost-asset incidents", "Seamless SAP integration", "5-year battery life" | `project-detail.js` | No source. The file carries a comment showing the entries were pasted in from a prompt. |
| Client names: "Global Logistics Co. (confidential)", "Marine Safety Group", "Rail Safety Org" | `project-detail.js` | Placeholders, not clients. |
| Project images | `images/*.jpg` | AI-generated (the generator's sparkle watermark is visible in the corners) or stock. There is no photo of a real board, device, or app screen in the repo. |
| "AI / ML Development" service | `index.html` | No project behind it. |
| "Trusted by startups & enterprises", "Trusted by leading brands" | `index.html`, `hire-developers.html` | No logos or names beneath either heading. |
| GDPR / HIPAA "compliance ready" | `hire-developers.html` | No evidence. |
| "Projects typically start from ₹50K" | FAQ | Possibly true, but a rupee price aimed at overseas buyers undersells the work. Needs a decision. |
| Contact details | all pages | Two addresses, three phone numbers, four email domains (`ramoradev.com`, `ramoratech.com`, `devteam.com`, `agency.com`). The last two are template leftovers. |
| Hardware / PCB design in-house | FAQ, services | Claimed. Needs confirmation of what is done in-house versus through partners. |

**The real assets today:** the company name and logo, one team photo, the project list (if the projects are real), the service list, and the FAQ answers about IP ownership, NDA, and milestone billing.

## 3. What Ramora must supply before the content can be written

Best gathered in a 45-minute call per topic with the engineers who did the work, not as a form sent round. Items 1 (a yes or no per project), 5, and 6 are enough for a first launch; the rest can follow.

1. For each project: is it real, what did Ramora build, which chips and radios, how long, how many people, one or two measured results, and may the client be named?
2. Photos: boards, prototypes, devices in the field, the bench, app screens. Phone photos are fine. Real beats polished.
3. Team: names, roles, photos of the engineers a client would talk to.
4. Facts: founding year, real project count, countries served, any certifications or partner status.
5. One email address, one phone number, one postal address.
6. Whether hardware design is in-house.
7. Whether the developers-for-hire business is as important as product engineering, or secondary.
8. The relationship to Shakti AI Tech Labs, if any, and whether the site should mention it.

## 4. Competitor landscape

### The generic pattern (what almost everyone does)

- Headlines: "end-to-end", "one-stop", "concept to production", "idea to reality".
- Four boxes: Hardware, Firmware, App, Cloud.
- Count-up stats: 150+ projects, 10+ years, 30+ countries, 100% satisfaction.
- Eight to fifteen industries listed regardless of team size.
- A cloud of chip and protocol logos offered as proof.
- "Why choose us": experienced developers, cost-effective, no hidden costs.
- Fixed price / time-and-materials / dedicated team, with no numbers.
- In 2026, an AI prefix on everything: "AIoT", "Physical AI", "Cognitive IoT".
- Case studies with app screenshots, no board photo, no measurement.
- "Contact Us" as the only call to action.

Ramora's current site follows this pattern closely. So does **BrainlyTree**, a direct competitor in Rajkot with the same service list ("140+ Projects Delivered", "trusted by Fortune 500", no case studies).

### What the best sites do differently

| Practice | Who does it | Example |
|---|---|---|
| Name the buyer or the problem in the hero | Punch Through, MistyWest, Novel Bits | "Seed to Series B startups and Fortune 1000 Innovation teams" |
| Lead with an outcome and a number | Argenox, Punch Through | "A Bluetooth module that reached nearly 200 m."; "98.6% of iOS customers had successful DFUs on the first try" |
| Build case studies around issues resolved, with photos of board revisions | Integra Sources | Board 40×27 mm reduced to 19 mm, PCB v1 and v2 pictured |
| Show the signal chain and exactly which parts they owned | Indeema, informal | Sensors → ESP32-C6 firmware → … → Mobile app, with "owned" scope marked |
| Give engineering knowledge away | Punch Through (LightBlue), Argenox (33 guides), Ovyl | Tools, calculators, long guides |
| Sell a priced, fixed-scope first step | Bluefruit, Novel Bits, ByteSnap | Bluefruit publishes "£150,000 and £400,000" as the usual range; Novel Bits lists "$2,500" a day |
| Make specific contact promises | Punch Through, Lightning Kite | "We reply within 1-2 business days. NDA available" |
| State limits honestly | Very, Novel Bits | "the honesty to tell you whether we're the right team" |

### Where Ramora can stand apart

Crowded claims to avoid leading with: end-to-end hardware to cloud, anything AI-prefixed, long industry lists, medical/regulated work (owned by firms with ISO 13485), "cost-effective India", "dedicated developers".

Under-used and believable for a small team:

1. **The device and its app, built by one team.** The BLE seam (pairing, reconnection, firmware update over the air) is where products fail. Punch Through owns this at US medical prices; no India-based site backs it with evidence. *This is the default positioning: it is true on today's evidence.*
2. **Devices for hard environments.** Underwater, on boats, in rail yards, on battery for years. No competitor found leads with this, and Ramora has the project list for it. *The stronger line, but it depends on the projects being confirmed as real and shipped. It becomes the headline once at least three are.*
3. **Published measurements.** Sleep current, battery life, range, update success rate. No Indian competitor fetched publishes any.
4. **Named engineers and direct access.** "You talk to the engineer building your product", backed by real names and photos.
5. **Handover as a page.** The exact list of what the client receives: schematics, Gerbers, BOM, source, test reports.
6. **A narrow, honest stack.** The few chip families and frameworks actually shipped, against competitors listing 100 technologies for 35 people.
7. **A priced first step.** A feasibility study or BLE audit with a fixed scope. No Indian competitor fetched shows a price.

Rajkot itself is neutral to an overseas buyer. Stated UK/EU overlap hours and a reply-time promise are cheap and useful.

### What appears to bring leads in this niche

Inferred from what ranks and what leaders invest in; no traffic data was available.

- Specific service pages ("BLE companion app development") outrank generic homepages.
- Long technical guides.
- Case studies ending in a matching call to action ("Discuss a similar build").
- AI assistants are now a tracked lead source (Punch Through and Bluefruit list them in their contact forms). They favour pages with concrete, quotable facts.
- Two or three industry pages tied to real projects. Fifty thin ones do nothing.

## 5. What this means for the rebuild

The current site's weakness is evidence, not styling. A new design around the same unverified content would look better and convince no one. The rebuild therefore has two tracks that must run together: **the site**, and **the content intake** in section 3. The site is designed so that real facts, photos, and measurements are the visual material.

## Sources

Competitor sites fetched 2 Dec 2026: punchthrough.com, argenox.com, dojofive.com, bluefruit.co.uk, bytesnap.com, witekio.com, indeema.com, integrasources.com, lembergsolutions.com, verytechnology.com, cardinalpeak.com, einfochips.com, mistralsolutions.com, volansys.com, softeq.com, embitel.com, embien.com, promwad.com, hashstudioz.com, krasamo.com, iottive.com, psiborg.in, brainlytree.com, cirkitlab.com, bluepixeltech.com, radiancetechnologies.in, jenextech.com, ovyl.io, simplexitypd.com, informal.cc, synapse.com, mistywest.com, glassboard.com, andrews-cooper.com, novelbits.io, stormotion.io.

Earlier pass (30 Nov 2026, 21 sites): see `CONTEXT.md` section 8.

Not checked: Clutch profiles, competitors' real traffic, and whether competitors' own numbers are true.
