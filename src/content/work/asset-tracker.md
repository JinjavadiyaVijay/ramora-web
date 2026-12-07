---
title: "Asset Tracking Solution"
line: "A low-power cellular tracker and dashboard for high-value assets in transit."
sector: "Logistics"
order: 5
environment: "Ports, warehouses, vehicles"
parts: ["nRF9160", "LTE-M", "GNSS"]
stack: ["AWS IoT Core", "React", "PostgreSQL"]
group: "tracking"
glance: "A rugged, low-power tracker and cloud dashboard that show where high-value assets are, with geofence alerts and route history."
service: "IoT and cloud"
services:
  - "firmware"
  - "iot-systems"
  - "web-dashboards"
image:
  src: "/img/asset-tracking-solution.webp"
  alt: "A warehouse with forklifts, location pins and a restricted zone overlaid"
gallery:
  - src: "/img/asset-tracking.webp"
    alt: "A rugged tracker connected to trucks, warehouses and ships through a cloud platform"
    caption: "Device to cloud (illustration)"
  - src: "/img/assest-tracking.webp"
    alt: "A tracker mounted on a post at a container port"
    caption: "Port deployment (illustration)"
challenge: "Assets moving through warehouses, ports and fleets are out of sight for most of the journey. End-to-end visibility needs hardware tough enough for industrial sites, a battery that lasts years, and a cloud backbone that fits into enterprise workflows."
solution:
  intro: "An end-to-end tracking system: rugged low-power hardware, firmware tuned for battery life, and a cloud dashboard for live location and alerts."
  points:
    - "Rugged LTE-M / NB-IoT tracker with motion-aware GPS."
    - "Low-power firmware for multi-year field deployment."
    - "AWS IoT stack for secure provisioning and telemetry."
    - "Geofence alerts, route playback and utilisation analytics."
    - "SAP API integration for enterprise reporting."
features:
  - "GPS/GLONASS tracking"
  - "5-year battery life"
  - "Real-time cloud dashboard"
  - "Tamper alerts"
  - "Route playback"
  - "SAP API integration"
approach: "Hardware, firmware and cloud built together. Rapid prototypes, then iteration on the battery profile and antenna placement."
phases:
  - phase: "Research and requirements"
    duration: "3 weeks"
  - phase: "Prototype and antenna tuning"
    duration: "6 weeks"
  - phase: "Firmware and cloud development"
    duration: "8 weeks"
  - phase: "Pilot and rollout"
    duration: "4 weeks"
outcomes:
  - "Real-time alerts and route history"
  - "Integration with SAP"
why:
  - "Low-power IoT hardware experience"
  - "Large device fleets"
  - "Security and cloud integration"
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
