---
title: "Intelligent Geofence System"
line: "Polygon geofences checked on the device, for instant alerts on construction and mining fleets."
sector: "Construction and mining"
order: 6
environment: "Remote sites"
parts: ["GSM modem", "GNSS"]
stack: ["Python", "Redis", "Google Maps API"]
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

A geofence checked in the cloud is only as fast as the connection. On remote sites the connection is poor, so this system checks the fence on the device itself and raises the alert at once.

Fences are drawn as polygons on a map, pushed to the devices, and evaluated locally against each position fix.
