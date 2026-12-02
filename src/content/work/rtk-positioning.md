---
title: "Centimetre-level Positioning for Rail Workers"
line: "RTK GNSS positioning for the safety of people working on the track."
sector: "Rail safety"
order: 7
environment: "Trackside"
parts: ["RTK GNSS module", "LoRaWAN"]
stack: ["Embedded C"]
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

Ordinary GPS is accurate to a few metres, which cannot tell which track a worker is standing on. RTK GNSS uses correction data to bring that down to centimetres.

In this system the correction data reaches each unit over LoRaWAN, and the firmware combines it with the GNSS module output to give a position precise enough for trackside safety zones.
