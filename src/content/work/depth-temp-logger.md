---
title: "Underwater Depth and Temperature Logger"
line: "A pressure-rated logger that records depth and temperature on commercial fishing gear."
sector: "Commercial fishing"
order: 3
environment: "At sea, underwater"
parts: ["Pressure sensor", "Bluetooth LE 5.0"]
stack: ["Android app"]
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
