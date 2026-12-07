---
title: "Underwater Depth and Temperature Logger"
line: "A pressure-rated logger that records depth and temperature on commercial fishing gear."
sector: "Commercial fishing"
order: 3
environment: "At sea, underwater"
parts: ["Pressure sensor", "Bluetooth LE 5.0"]
stack: ["Android app"]
group: "marine"
glance: "A logger that clips to fishing gear, wakes when it gets wet, records depth and temperature, and hands the data to a phone on deck."
service: "Data-logging hardware"
services:
  - "hardware-design"
  - "firmware"
  - "bluetooth-le"
  - "mobile-apps"
image:
  src: "/img/crab-logger.webp"
  alt: "A cylindrical metal logger resting on fishing nets on a boat deck"
challenge: "Collecting data at sea means a sealed housing that survives pressure, a battery that lasts whole seasons, and a simple way to get the data off the device. Crews want to know the depth and temperature their gear actually worked at, without extra work on deck."
solution:
  intro: "A pressure-rated logger that records depth and temperature through each deployment, then offloads over Bluetooth when it is recovered."
  points:
    - "2000 m rated pressure housing for deep deployments."
    - "Wet-detection wake logic to save power."
    - "Bluetooth LE data offload to a companion Android app."
    - "Multi-season battery life in commercial use."
features:
  - "Automatic wet/dry detection"
  - "2000 m depth rating"
  - "Bluetooth data offload"
phases:
  - phase: "Specification and pressure design"
    duration: "4 weeks"
  - phase: "Prototype and testing"
    duration: "8 weeks"
outcomes:
  - "About a year of battery life in the field"
  - "Catch data that informs where and how deep to fish"
why:
  - "Marine-grade hardware design"
  - "Low-power firmware experience"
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

Fishing crews want to know the depth and temperature their gear actually worked at. This logger rides on the gear, records both through the deployment, and hands the data to a phone over Bluetooth when it comes back on deck.

Bluetooth does not work underwater, so the device logs to its own memory and syncs at the surface. The Android app reads, stores and displays each deployment.
