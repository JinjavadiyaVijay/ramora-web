---
title: "Lign Light Oxygen Indicator"
line: "A mask-mounted light that shows a rebreather diver their oxygen level at a glance."
sector: "Diving"
order: 2
environment: "Underwater"
parts: ["Fibre-optic display", "Custom PCB"]
stack: ["Embedded C"]
group: "marine"
glance: "A heads-up light clipped to the mask that shows a rebreather diver their oxygen state as a colour."
service: "Embedded safety"
services:
  - "firmware"
  - "hardware-design"
challenge: "A rebreather diver has to know their oxygen partial pressure at every moment, often in the dark and with both hands busy. Checking a wrist console means looking away from the task. The signal has to be instant, readable in low visibility, and add no bulk."
solution:
  intro: "A heads-up indicator that shows oxygen partial pressure as colour-coded light at the edge of the mask, so the diver never has to look down."
  points:
    - "Fibre-optic light pipe with colour-coded PO2 alerts."
    - "Readable without checking a wrist console."
    - "Fail-safe firmware and redundant power design."
    - "Tuned for visibility in low-light water."
features:
  - "Heads-up display"
  - "Colour-coded alerts"
  - "Fibre-optic light pipe"
phases:
  - phase: "Concept and mechanical"
    duration: "6 weeks"
  - phase: "Prototype and testing"
    duration: "8 weeks"
outcomes:
  - "Faster reaction to oxygen changes"
  - "Readable in dark conditions"
why:
  - "Safety-first firmware development"
  - "High-reliability hardware design"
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

A rebreather diver has to know their oxygen partial pressure at all times, often in poor visibility and with both hands busy. This indicator sits at the edge of the mask and shows the state as a colour.

The design goal is a signal that can be read without looking away from the task, in a unit small enough not to get in the way.
