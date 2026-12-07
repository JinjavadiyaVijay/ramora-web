---
title: "Fishermen Gear Accountability"
line: "RFID tracking of fishing gear, to cut loss and ghost gear."
sector: "Commercial fishing"
order: 4
environment: "On vessels"
parts: ["UHF RFID readers", "Raspberry Pi (industrial)"]
stack: ["Web portal"]
group: "marine"
glance: "A rugged UHF RFID system that checks fishing gear on and off the vessel and keeps a cloud inventory in sync."
service: "RFID systems"
services:
  - "iot-systems"
  - "web-dashboards"
image:
  src: "/img/fishermen-gear.webp"
  alt: "A fishing harbour with crates of gear and a tracking dashboard overlaid"
challenge: "A fleet manages hundreds of nets and traps across vessels. Gear lost at sea is expensive to replace and keeps catching fish as ghost gear. Paper records cannot keep up with what goes out and what comes back."
solution:
  intro: "An RFID accountability platform that tags gear, scans it automatically as it leaves and returns, and reconciles the difference."
  points:
    - "UHF RFID tags on nets, traps and other gear."
    - "Gantry-mounted scanners for automatic check-in and check-out."
    - "Cloud inventory sync for live reconciliation."
    - "Fleet-wide view for regulatory and sustainability goals."
features:
  - "UHF RFID integration"
  - "Automated scanning"
  - "Cloud inventory sync"
phases:
  - phase: "Pilot on 3 vessels"
    duration: "6 weeks"
  - phase: "Rollout and training"
    duration: "4 weeks"
outcomes:
  - "Fewer lost items"
  - "Automated reconciliation"
  - "Lower gear replacement costs"
why:
  - "Practical field deployment experience"
  - "Systems integration"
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

Lost fishing gear costs money and keeps catching fish after it is abandoned. This system tags gear with UHF RFID and records what leaves the vessel and what comes back.

Readers on board feed an industrial Raspberry Pi, which reports to a web portal where an operator can see what is unaccounted for.
