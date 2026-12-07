---
title: "Underwater Diver Safety System"
line: "An acoustic communication link for professional divers."
sector: "Marine safety"
order: 1
environment: "Underwater"
parts: ["STM32", "Ultrasonic transducers", "Custom PCB"]
stack: ["Signal processing", "C++"]
group: "marine"
glance: "Acoustic telemetry and wrist-worn diver units that carry status and SOS signals between divers and the surface team."
service: "Embedded systems"
services:
  - "firmware"
  - "hardware-design"
image:
  src: "/img/diver-safety.webp"
  alt: "A scuba diver swimming in clear blue water"
gallery:
  - src: "/img/underwater-diver-safety-system.webp"
    alt: "A diver with a wrist unit near a surface buoy, sound waves drawn between them"
    caption: "Wrist unit and surface link (illustration)"
challenge: "Radio does not work underwater, so divers and the surface team lose contact the moment a dive starts. Diver safety needs a reliable link and live telemetry in a channel that is noisy, echoing and changes with depth, so that a problem is seen early and a rescue starts sooner."
solution:
  intro: "A safety-critical underwater communication and telemetry platform: a diver unit and a surface station that talk by ultrasonic sound instead of radio."
  points:
    - "Ultrasonic diver-to-surface communication module."
    - "Depth, pressure and tank telemetry sent to the surface."
    - "Fail-safe SOS signalling with acknowledgement logic."
    - "High-contrast OLED display for low-visibility water."
    - "Iterative field trials to tune acoustic performance and reliability."
features:
  - "Ultrasonic communication"
  - "Tank pressure monitoring"
  - "SOS distress mode"
  - "100 m depth rating"
  - "OLED high-contrast display"
  - "Surface control station"
approach: "Iterative field testing and acoustic signal optimisation, with fail-safe operation as the first priority."
phases:
  - phase: "Feasibility and lab tests"
    duration: "4 weeks"
  - phase: "Prototype builds"
    duration: "6 weeks"
  - phase: "Field trials"
    duration: "8 weeks"
  - phase: "Certification and handover"
    duration: "6 weeks"
outcomes:
  - "Communication at up to 100 m range"
  - "Alerts and diver telemetry in one system"
  - "Better situational awareness for the surface team"
why:
  - "Systems-level embedded experience"
  - "Hands-on marine field testing"
  - "Design for safety and redundancy"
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

Radio does not travel through water, so divers cannot rely on Bluetooth or cellular. This system uses ultrasonic sound to carry status between a diver and the surface.

The work covers a custom board around an STM32 microcontroller, the transducer drive and receive electronics, and the signal processing that recovers a message from a noisy underwater channel.
