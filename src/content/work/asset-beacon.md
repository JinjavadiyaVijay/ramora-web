---
title: "Lightweight Asset Beacon"
line: "A matchbox-sized Bluetooth beacon for tracking small tools and equipment."
sector: "Asset tracking"
order: 8
environment: "Field equipment"
parts: ["nRF52", "Bluetooth LE"]
stack: ["Altium Designer"]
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
