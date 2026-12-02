---
title: "Fishermen Gear Accountability"
line: "RFID tracking of fishing gear, to cut loss and ghost gear."
sector: "Commercial fishing"
order: 4
environment: "On vessels"
parts: ["UHF RFID readers", "Raspberry Pi (industrial)"]
stack: ["Web portal"]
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

Lost fishing gear costs money and keeps catching fish after it is abandoned. This system tags gear with UHF RFID and records what leaves the vessel and what comes back.

Readers on board feed an industrial Raspberry Pi, which reports to a web portal where an operator can see what is unaccounted for.
