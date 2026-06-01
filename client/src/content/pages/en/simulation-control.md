---
title: Simulation Control
description: How to run, pause, and step through a logic circuit.
section: Simulation
sectionOrder: 3
order: 1
---

Simulation in Gately updates the circuit after you change an input, add a connection, or edit the circuit. You can watch the result on wires, ports, lamps, and display elements.

The calculation runs in the background, so the editor stays responsive while the circuit updates.

![Simulation controls](/images/simulation-controls.png)

## Instant mode

In `instant` mode, the circuit updates automatically. Change a `TOGGLE`, connect a wire, or add a source, and the new signal state appears right away.

Use it for quick checks on small and medium circuits.

```text
TOGGLE -> AND -> LAMP
```

If the input changes, the lamp updates without manual steps.

## Pause

`Pause` stops automatic updates. You can change the circuit, add elements, rebuild wires, or prepare input values before running the next update.

The circuit keeps its current visible state until you press `Resume` or `Next tick`.

![Paused simulation](/images/simulation-paused.png)

## Resume

`Resume` turns automatic updates back on. Use it when you are done editing and want the circuit to continue normally.

## Step-by-step execution

`Next tick` runs one simulation step while the circuit is paused.

Use it when you want to see how a signal moves through the circuit one step at a time.

![Step-by-step simulation](/images/next-tick-simulation.png)

## Delay between steps

The `0.5 sec` mode adds a short delay between updates.

It is useful for demos and for circuits where instant updates are too fast to read.

![Step-by-step simulation](/images/simulation.gif)

```text
Step 1: input receives a signal
Step 2: logic element computes the result
Step 3: output element displays the new state
```
