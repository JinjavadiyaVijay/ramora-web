# 07 — SEO keywords and brand lessons from the US, UK and Japan

Researched 2 Dec 2026 from live search results and fetched pages. No paid keyword tool was used, so there are no search-volume figures: difficulty ratings are a judgment from who ranks today.

## 1. Keyword per page

The domain is new to search, so broad terms ("IoT product development company") are out of reach at first. The plan is to win specific terms, where the current results are forum threads and freelancer listings.

| Page | Main keyword | Also target | Chance for a new domain |
|---|---|---|---|
| Home | Ramora Technologies; embedded and BLE product development | firmware and BLE engineering firm; IoT device development partner | Brand: yes. Generic: hard |
| Work | (each case study targets its own) | underwater data logger development; custom asset tracker development; sports timing system | Good, per case study |
| Firmware | embedded firmware development services | nRF52 firmware development; low-power firmware consultant; outsource firmware development | Hard head term, winnable specifics |
| Bluetooth LE | Bluetooth Low Energy development services | BLE device development company; custom GATT profile; BLE OTA DFU | Medium |
| IoT systems | IoT product development company | device to cloud IoT development; LTE-M asset tracker development | Hard |
| Hardware design | PCB design services for startups | low-power PCB design; waterproof electronics design | Medium |
| Mobile apps | BLE companion app development | Flutter BLE app development; iOS Android app for hardware | Good |
| Web dashboards | IoT dashboard development | device management web app; fleet telemetry dashboard | Medium |
| How we work | outsource embedded firmware development | firmware outsourcing India; IP protection when outsourcing | Good |
| Hire | hire embedded firmware developer | hire BLE developer; dedicated firmware team India | Hard head term, winnable specifics |
| About | embedded systems company Rajkot | firmware company Gujarat | Good |

Title tags and descriptions for every page are already in the code, adapted from this research with unverified claims removed.

### Best openings

| Search | What ranks now | Why Ramora can compete |
|---|---|---|
| nRF52 firmware development company | Nordic's docs and freelancer gigs | No company page exists |
| BLE companion app development | Tutorials and one agency guide | A page showing firmware and app built together is rare |
| underwater data logger development | Research papers and hobby sites | No engineering firm ranks; a detailed case study would own it |
| outsource embedded firmware India | Thin directory pages | A specific How-we-work page is better content |
| embedded systems company Rajkot | Directory listings | The About page plus a Google Business Profile wins |

## 2. Blog plan

Write the first five first: forum threads rank for them today, and an engineering team can answer them with authority.

| # | Article | Search it answers | Links to |
|---|---|---|---|
| 1 | Estimating battery life for a coin-cell BLE sensor (**drafted**) | ble battery life calculation coin cell | Bluetooth LE |
| 2 | iOS Bluetooth background reconnection and state restoration | ios ble background reconnect | Mobile apps |
| 3 | Firmware update over Bluetooth: the failure cases | mcuboot dfu revert / image confirm | Firmware |
| 4 | Android GATT status 133: causes and a retry strategy | android ble gatt error 133 | Mobile apps |
| 5 | nRF52 vs nRF54L vs ESP32 for a new BLE product | nrf52 vs nrf54l15 vs esp32 | Firmware |
| 6 | Adding firmware update to your own app | dfu over ble custom mobile app | Mobile apps |
| 7 | LTE-M vs NB-IoT for a moving asset tracker | lte-m vs nb-iot asset tracker | IoT systems |
| 8 | Does Bluetooth work underwater? | bluetooth underwater range | Work |
| 9 | Connection interval, latency and power | ble connection interval power consumption | Bluetooth LE |
| 10 | Hunting sleep current: a checklist | reduce sleep current nrf52 | Firmware |
| 11 | Asset tracker architecture: BLE, GNSS and LTE-M | custom asset tracker design | IoT systems |
| 12 | Designing a sealed underwater logger | underwater data logger design | Hardware design |
| 13 | What firmware and a connected product cost | firmware development cost | How we work |
| 14 | Outsourcing firmware: IP, repo access, handover checklist | outsource firmware development checklist | How we work |
| 15 | Flutter Bluetooth libraries compared in production | flutter_blue_plus vs flutter_reactive_ble | Mobile apps |

Each post should carry measured numbers, named chip and software versions, a date, and a named engineer as author. That is what search engines and AI assistants quote.

## 3. SEO checklist

**Built in already:** one title and one H1 per page; canonical addresses with a consistent trailing slash; sitemap; `robots.txt`; Organization, Article and Breadcrumb structured data; a real 404 page; self-hosted fonts; no JavaScript on most pages.

**Still to do before or at launch:**

- A share image (the picture shown when a link is posted).
- Internal links: every blog post to one service page and one case study.
- Google Search Console and Bing Webmaster Tools: verify the domain and submit the sitemap.
- In Cloudflare, check **Security → Bot traffic → AI crawler policies** and allow search and AI crawlers. Since September 2026 Cloudflare can block them by default, which would undo the work of being quoted by AI assistants.
- Load the live `/robots.txt` and confirm Cloudflare has not added blocking rules to it.

**Not worth doing in 2026:** FAQ and how-to structured data (Google stopped showing them), meta keywords, an `llms.txt` file (no major assistant reads it), a page per keyword variant, `hreflang` on an English-only site.

**Trust signals off the site:** a Google Business Profile for the Rajkot office; a free Clutch profile with two or three verified client reviews (Clutch pages rank for these searches where a new site cannot yet); a LinkedIn company page; the same company name, address and phone number everywhere.

**Check monthly:** pages indexed against the sitemap; searches where Ramora sits in positions 8 to 30 (improve that page); clicks by country; enquiries by landing page.

## 4. How engineering brands present themselves

| | Japan | USA | UK |
|---|---|---|---|
| Core habit | The company documents itself: outline table, dated history, signed message from the president | A thesis against a named problem; founder voice | Understatement; the work as a plain index |
| Proof | Process and equipment: what is tested, on what, by whom | Scale numbers and named customer quotes | Documentation and compliance |
| Tone | Modest, relational: "talk to us before your spec is fixed" | Confident, opinionated | Dry, short |
| Examples | Braveridge, Keyence, Grand Seiko, Cerevo, Switch Science | Oxide, Framework, Particle, Adafruit | Raspberry Pi, Blond, Map Project Office |

Braveridge, a Bluetooth and IoT manufacturer in Fukuoka, is the closest company to Ramora and the best single model.

### Adopted in the new site

| Detail | From | Where |
|---|---|---|
| Company outline as a ruled table | Braveridge, Cerevo | About |
| "Fig. N" labels on every diagram | Oxide, Takram | Home, Bluetooth LE |
| Project information block on each case | Takram, Switch Science | Every project page |
| Status tags: Shipped / Field trial / Prototype | Murata, Particle | Work rows |
| Numbered process with the deliverable of each step | Braveridge | Home, How we work |
| Engagement comparison table | Braveridge | Hire |
| "Talk to us before the specification is fixed" | Switch Science, Cerevo | Footer, Contact |
| A short principles block that defines its terms | Oxide | About |
| Work listed as one plain sentence each | Map, Blond | Work |

### Waiting on real material from Ramora

- A signed founder's note in the first person (Balmuda, Cerevo).
- A dated company history, even four rows (Keyence).
- "How we check our work": the instruments on the bench and the pass criteria (Braveridge, Grand Seiko).
- Conditions on every number: "measured on…, at…" (Grand Seiko, Oxide).
- An "outside our scope" list: what is partnered or not offered (Braveridge).

### Copy rules

Write like this: "We design the board, write the firmware and build the app. Assembly is done by a partner we audit." State scope, units and conditions.

Avoid: cutting-edge, world-class, end-to-end solutions, seamless, passionate team, trusted by industry leaders (without names), revolutionise.

## Limits of this research

No search volumes; "people also ask" boxes were not visible; results were US-only. Visual craft on the Japanese, US and UK sites was read from page text, not viewed. Cloudflare's bot settings should be confirmed on the live domain.
