---
title: "Ingestible Core Temperature Sensor"
line: "An ingestible sensor that reports core body temperature for athletes and high-risk workers."
sector: "Health and sport"
order: 10
environment: "Inside the body"
parts: ["Micro-electronics", "Low-power RF / NFC"]
stack: []
group: "sport"
glance: "A biocompatible capsule that measures core body temperature and sends it to an external receiver."
service: "Biomedical IoT"
services:
  - "hardware-design"
  - "firmware"
challenge: "Core temperature is the earliest sign of heat stress, and skin-worn sensors cannot measure it during hard exercise. Measuring it from inside the body means medical-grade safety, tiny electronics and a radio link with almost no energy."
solution:
  intro: "An ingestible capsule that measures true core temperature and transmits it to an external receiver."
  points:
    - "Capsule with a calibrated internal temperature sensor."
    - "Short-range RF link to an adhesive receiver patch."
    - "Live temperature view for researchers."
    - "Safety-first materials selection and validation."
features:
  - "Biocompatible design"
  - "±0.1 °C accuracy"
  - "Real-time data transmission"
approach: "Safety-first design and careful materials selection."
phases:
  - phase: "Clinical requirements"
    duration: "4 weeks"
  - phase: "Prototype and safety tests"
    duration: "8 weeks"
  - phase: "Validation and trials"
    duration: "10 weeks"
outcomes:
  - "Accurate internal temperature readings"
  - "Early warning of heat stress"
why:
  - "Biocompatible materials knowledge"
  - "Low-power RF"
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

Core body temperature is the earliest sign of heat stress, and it cannot be measured reliably from the skin. This project is an ingestible sensor that reports it by low-power radio.

The constraints are extreme: a capsule-sized device, a tiny energy budget, and a radio link that has to work from inside the body.
