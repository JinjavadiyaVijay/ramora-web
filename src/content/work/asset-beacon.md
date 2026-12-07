---
title: "Lightweight Asset Beacon"
line: "A matchbox-sized Bluetooth beacon for tracking small tools and equipment."
sector: "Asset tracking"
order: 8
environment: "Field equipment"
parts: ["nRF52", "Bluetooth LE"]
stack: ["Altium Designer"]
group: "tracking"
glance: "An ultra-small Bluetooth beacon that runs for years on a coin cell, for tools and kits too small for a full tracker."
service: "Hardware engineering"
services:
  - "hardware-design"
  - "bluetooth-le"
  - "firmware"
image:
  src: "/img/beacon.webp"
  alt: "A small black beacon mounted on a yellow machine at a dusty site"
challenge: "Small tools and field equipment do not justify a bulky tracker, but still go missing. The tag has to be tiny, last for years without attention, and be seen reliably by phones and gateways."
solution:
  intro: "A matchbox-sized Bluetooth LE beacon designed for multi-year battery life and rough handling."
  points:
    - "nRF52 platform with ultra-low-power firmware."
    - "Coin-cell design with a 3+ year lifetime."
    - "IP67 sealed enclosure."
    - "Works with mobile and cloud scanning."
features:
  - "Coin-cell form factor"
  - "3-year battery life"
  - "IP67 waterproof"
phases:
  - phase: "Shape and battery design"
    duration: "4 weeks"
  - phase: "Power optimisation"
    duration: "6 weeks"
outcomes:
  - "Tiny form factor"
  - "3+ years of battery life in the field"
why:
  - "Micro-power optimisation"
  - "PCB and mechanical integration"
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

Small tools and equipment need a tag that is small, cheap to run, and lasts for years without attention. This beacon is built on the Nordic nRF52 and designed in Altium.

Battery life comes from the firmware: the advertising interval is tuned to the use, and the device wakes on motion and stays quiet when nothing is happening.
