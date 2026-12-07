---
title: "Estimating battery life for a Bluetooth LE sensor"
description: "A coin-cell BLE sensor spends almost all of its life asleep. Here is the arithmetic for estimating how long it will last, and the four things that make the real number lower."
date: 2026-12-02
kind: "Engineering note"
image:
  src: "/img/hero-ble.webp"
  alt: "Illustration of people and devices linked over a wireless network"
# Drafted for the new site. An engineer should review the numbers before this goes live.
---

A Bluetooth LE sensor on a coin cell is asleep more than 99% of the time. Its battery life is set by two numbers: how little it draws while asleep, and how much charge each wake-up costs. Everything else is detail.

## The arithmetic

Average current is the sleep current plus the cost of the radio events, spread over the interval between them:

```
I_avg = I_sleep + (I_active × t_active) / interval
```

Battery life is the usable capacity divided by that average:

```
life (hours) = capacity × usable fraction / I_avg
```

## A worked example

Take a sensor that advertises once a second on a CR2032.

| Quantity | Value |
|---|---|
| Sleep current | 2 µA |
| Current during a radio event | 6 mA |
| Length of a radio event | 3 ms |
| Interval | 1 s |
| Battery capacity | 225 mAh |
| Usable fraction | 80% |

The radio events cost 6 mA × 3 ms = 18 µC every second, which is an average of 18 µA. Add the 2 µA of sleep and the device averages 20 µA.

Usable capacity is 225 mAh × 0.8 = 180 mAh. Divide by 0.020 mA and you get 9,000 hours, or a little over a year.

Now change the interval from 1 second to 10 seconds. The radio's share drops to 1.8 µA, the average to 3.8 µA, and the estimate rises to more than five years. At that point the sleep current is half the budget, and the battery's own self-discharge starts to matter more than your firmware.

## What makes the real number lower

**Sleep current is rarely what the datasheet says.** The microcontroller may sleep at 1.5 µA, but a sensor left powered, a pull-up resistor, or a regulator's own draw can each add more than that. Measure the whole board.

**Peak current matters on a coin cell.** A CR2032 has high internal resistance. A 6 mA pulse makes its voltage sag, more so when cold and near the end of its life, and the device can reset while the cell still holds charge. This is why the usable fraction is not 100%.

**Temperature.** Capacity falls in the cold. A sensor that lives outdoors or in water should be estimated at its working temperature.

**The events you forgot.** Sensor sampling, flash writes, a connection for syncing data, a firmware update. Each has its own charge cost and its own interval, and each adds a term to the sum.

## How to use the estimate

Use it early, to decide whether a design is possible at all: it will tell you in a minute whether you are aiming at months or years. Then replace each input with a measurement as soon as you have hardware. An estimate built from datasheet numbers is a starting point. An estimate built from a current trace of your own board is a specification.

There is a [calculator on our Bluetooth LE page](/services/bluetooth-le/#calculator) that does this sum.
