---
title: Overview
description: What Gately is and what you can do with it.
section: Getting Started
sectionOrder: 1
order: 1
---

[Gately preview](/images/preview.gif)

Gately is an experimental web-based logic simulator for learning and testing digital circuits before building them on a physical breadboard. You can build a circuit in the browser, run it, change inputs, and watch signal states update on gates, wires, and displays.

The main idea is simple: build the logic virtually first, then use it as a live model for experiments. You can start with a single gate, move to adders or multiplexers, and then inspect feedback circuits such as RS triggers.

[Gately arduino](/images/arduino.gif)

Gately also has an experimental Arduino bridge. An Arduino UNO can work as a physical input/output layer while the circuit itself stays virtual.

```text
Virtual circuit <-> Local Node.js Agent <-> Arduino UNO
```

With that bridge, you can connect real buttons, LEDs, or other simple digital signals to a circuit without rebuilding the whole logic on a breadboard every time.

## What you can do now

- build circuits from signal generators, logic gates, lamps, and a 7-segment display;
- connect ports with wires and edit wire routes on the canvas;
- switch inputs and read signal states as `0`, `1`, `Z / Hi-Z`, or `X / error`;
- pause simulation, resume it, or move one tick at a time;
- use several tabs as separate workspaces for different circuits;
- inspect cyclic circuits without freezing the editor.

## What this guide covers

This guide focuses on using the app: the editor, basic elements, signal states, simulation controls, cyclic circuits, and example circuits.

Arduino setup will have its own guide, because it needs extra steps: Arduino IDE, StandardFirmata, the local agent, board connection, and pin mapping.
