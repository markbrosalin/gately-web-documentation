---
title: Simulation Control
description: How to run, pause, and step through a logic circuit.
section: Simulation
sectionOrder: 3
order: 1
---

Simulation in Gately shows how signals move through a logic circuit. When the user changes an input value, the circuit recalculates element states and displays the result on wires, ports, and output components.

By default, simulation works in real time: input changes immediately affect connected elements.

![Simulation controls](/images/simulation-controls.png)

## Real-time mode

In real-time mode, the circuit updates automatically. If the value of `TOGGLE` changes or a signal source is connected to an element, the result is propagated through the chain.

This mode is useful for quickly checking simple circuits: the user changes inputs and immediately sees how outputs respond.

```text
TOGGLE -> AND -> LAMP
```

If the input signal changes, the lamp state updates without manually running each step.

## Pause

Pause temporarily stops simulation. In this mode, users can change the circuit, add elements, rebuild connections, or prepare input values without recalculating the result immediately.

After pausing, the circuit stays in its current state until simulation is resumed or the next step is executed.

![Paused simulation](/images/simulation-paused.png)

## Resume

After pausing, simulation can be resumed. Gately starts updating the circuit again and transfers signals between elements.

This mode is used when a user needs to stop the circuit briefly, make changes, and then return to normal execution.

## Step-by-step execution

Step mode runs simulation one tick at a time. Instead of continuous updates, the user manually moves to the next step.

This is useful for analyzing complex circuits where the order of signal propagation matters, not just the final result.

![Step-by-step simulation](/images/next-tick-simulation.png)

## Delay between steps

For clearer demonstrations, users can enable a delay mode. For example, with a `0.5 sec` delay, changes happen with a small interval instead of instantly.

This mode helps observe how a signal gradually moves through a chain of elements.

```text
Step 1: input receives a signal
Step 2: logic element computes the result
Step 3: output element displays the new state
```

## When to use each mode

- **Instant** is best for quick checks and interactive editing.
- **Pause** helps change the circuit without immediate recalculation.
- **Resume** returns the circuit to normal execution.
- **Next tick** is used for step-by-step analysis.
- **0.5 sec** makes signal propagation easier to observe.
