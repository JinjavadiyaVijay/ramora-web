---
title: "Intelligent Geofence System"
line: "Polygon geofences checked on the device, for instant alerts on construction and mining fleets."
sector: "Construction and mining"
order: 6
environment: "Remote sites"
parts: ["GSM modem", "GNSS"]
stack: ["Python", "Redis", "Google Maps API"]
group: "tracking"
glance: "Users draw polygon zones on a map; devices check their own position against them, so alerts fire without waiting for the cloud."
service: "Software development"
services:
  - "iot-systems"
  - "web-dashboards"
image:
  src: "/img/geofence.webp"
  alt: "A large screen showing a city map with circular geofence zones and alerts"
challenge: "Location-based safety depends on accurate boundary logic and fast event handling. A fence checked in the cloud is only as fast as the connection, and on remote construction and mining sites the connection is poor."
solution:
  intro: "An edge-first geofence platform that evaluates polygon boundaries on the device instead of in the cloud."
  points:
    - "Polygon geofence engine with on-device spatial checks."
    - "Instant SMS and email alerts on boundary breaches."
    - "Map editor for drawing complex custom zones."
    - "Lower server load through local zone checking."
features:
  - "Custom polygon zones"
  - "On-device processing"
  - "Instant SMS/email alerts"
  - "Driver behaviour scoring"
approach: "Edge-first design, with care spent on the map editor."
phases:
  - phase: "Design and map UX"
    duration: "3 weeks"
  - phase: "Edge engine and firmware"
    duration: "6 weeks"
  - phase: "Integration and QA"
    duration: "3 weeks"
outcomes:
  - "Instant zone alerts"
  - "Lower server load"
  - "Faster incident response"
why:
  - "Edge processing"
  - "Mapping and geospatial tools"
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
