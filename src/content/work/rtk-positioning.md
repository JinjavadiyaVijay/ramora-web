---
title: "Centimetre-level Positioning for Rail Workers"
line: "RTK GNSS positioning for the safety of people working on the track."
sector: "Rail safety"
order: 7
environment: "Trackside"
parts: ["RTK GNSS module", "LoRaWAN"]
stack: ["Embedded C"]
group: "safety"
glance: "An RTK base and rover system that knows where each worker is relative to the track, to the centimetre."
service: "High-precision IoT"
services:
  - "firmware"
  - "iot-systems"
image:
  src: "/img/railroad.webp"
  alt: "A rail worker in a hi-vis vest beside the track as a train approaches, a hazard zone overlaid"
challenge: "Ordinary GPS is accurate to a few metres, which cannot tell which track a worker is standing on. Safety on a live rail network needs centimetre-level awareness of where people are, with alerts that work in a noisy, moving environment."
solution:
  intro: "An RTK GNSS system that gives rail operators centimetre-level positions for workers and warns them when they get too close."
  points:
    - "RTK GNSS for under 2 cm position accuracy."
    - "LoRa link that carries correction data to each rover."
    - "Haptic and audio alerts for proximity and zone breaches."
    - "Wearable industrial form factor."
features:
  - "Under 2 cm accuracy"
  - "RTK GNSS"
  - "Haptic and audio alerts"
phases:
  - phase: "Planning and procurement"
    duration: "3 weeks"
  - phase: "RTK integration"
    duration: "6 weeks"
  - phase: "Field validation"
    duration: "6 weeks"
outcomes:
  - "Under 2 cm accuracy"
  - "Worker proximity alerts"
why:
  - "Safety-critical firmware experience"
  - "RTK integration"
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
