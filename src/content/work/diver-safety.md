---
title: "Underwater Diver Safety System"
line: "An acoustic communication link for professional divers."
sector: "Marine safety"
order: 1
environment: "Underwater"
parts: ["STM32", "Ultrasonic transducers", "Custom PCB"]
stack: ["Signal processing", "C++"]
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
