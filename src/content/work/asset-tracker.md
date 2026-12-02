---
title: "Asset Tracking Solution"
line: "A low-power cellular tracker and dashboard for high-value assets in transit."
sector: "Logistics"
order: 5
environment: "Ports, warehouses, vehicles"
parts: ["nRF9160", "LTE-M", "GNSS"]
stack: ["AWS IoT Core", "React", "PostgreSQL"]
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

Assets moving between warehouses, ports and vehicles are out of sight for most of their journey. This tracker reports position over LTE-M and wakes on motion to save battery.

The device is built on the Nordic nRF9160. Telemetry lands in AWS IoT Core and is shown in a React dashboard with live location, geofence alerts and route history.
