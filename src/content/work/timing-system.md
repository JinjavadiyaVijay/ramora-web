---
title: "Portable Timing System"
line: "Portable Bluetooth timing gates for mountain-bike and track events."
sector: "Sports timing"
order: 9
environment: "Outdoor events"
parts: ["Bluetooth LE timing gates"]
stack: ["Mobile app"]
group: "sport"
glance: "Portable timing gates that timestamp riders and send results to a phone over Bluetooth, with no fixed infrastructure."
service: "Mobile and Bluetooth LE"
services:
  - "bluetooth-le"
  - "mobile-apps"
  - "hardware-design"
image:
  src: "/img/mtb-timing.webp"
  alt: "A timing box on a tree beside a forest trail as a mountain biker passes"
challenge: "Accurate race timing normally needs expensive fixed equipment. Clubs and event organisers want professional timing they can carry to a trail, set up quickly and run from a phone."
solution:
  intro: "A portable wireless timing system: infrared beam gates that timestamp each rider and sync with a mobile app over Bluetooth LE."
  points:
    - "IR beam gates with millisecond timestamps."
    - "Bluetooth LE sync between gates and the app."
    - "Instant leaderboard and CSV export."
    - "Portable hardware for quick setup."
features:
  - "Millisecond precision"
  - "Wireless gate connection"
  - "CSV result export"
phases:
  - phase: "Prototype gates"
    duration: "5 weeks"
  - phase: "App integration"
    duration: "4 weeks"
outcomes:
  - "Affordable pro-grade timing"
  - "Easy to transport and set up"
why:
  - "Embedded and mobile experience in one team"
  - "Development centred on field trials"
# To confirm with the team, then fill in. Leave out anything not confirmed.
# status: shipped | trial | prototype
# scope: "What Ramora built"
# client: "Name, or: Under NDA"
# year: 2024
# duration: "6 months"
# team: "2 firmware, 1 hardware, 1 app"
# owned: [sensor, firmware, radio, app, cloud]
# results:
#   - value: "14 months"
#     what: "Battery life on one CR2032"
#     how: "Measured at a 1 s advertising interval"
---

Accurate race timing normally needs fixed, expensive equipment. These wireless gates can be carried to a trail or track, set up quickly, and paired with a phone.

Each gate timestamps a rider as they pass and sends it over Bluetooth to the app, which builds the results and leaderboard on site.
