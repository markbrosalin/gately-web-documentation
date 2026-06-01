---
title: Cyclic Circuits
description: How to inspect circuits with feedback.
section: Simulation
sectionOrder: 3
order: 2
---

A cyclic circuit has feedback: a signal can return to an earlier input instead of moving only forward.

In Gately, you can build feedback-style circuits and inspect them through signal colors, lamps, and step-by-step simulation. The editor stays responsive while the circuit is recalculated in the background.

![Cyclic circuit example - RS trigger](/images/cyclic-circuit-overview.png)

## Feedback

Feedback appears when an output is connected back into the same logic chain.

In a linear circuit, the signal moves from a source to gates and then to an output. In a cyclic circuit, the current output can affect the next input state.

That feedback is the base idea behind trigger/latch-style circuits.

## Simple example

One small example is a `NOR` gate whose output returns to one of its inputs.

Here the output depends on the external input and on the previous output value. The screenshots below show an oscillating NOR feedback loop.

![NOR with feedback. Output = 0, inputs = 00. On the next tick, output will become 1](/images/nor-feedback-loop_1.png)

![NOR with feedback. Output = 1, inputs = 01. On the next tick, output will become 0](/images/nor-feedback-loop_2.png)

## Circuit state

In cyclic circuits, the result may change over several ticks. A signal passes through gates, updates outputs, and can return to the start of the chain.

Use `Next tick` to inspect that process one step at a time.

```text
Tick 1: input changed
Tick 2: element computed output
Tick 3: output returned to input
```

If the value can be resolved, the circuit keeps updating. If the result is ambiguous or missing input data, the output can become `X / error`.

## Cycles and stability

A feedback loop is not an error by itself. Some cycles settle into a stable state, some oscillate, and some produce `X / error`.

You can pause the circuit, edit connections, run the next tick, and inspect the current state without the editor freezing.

## Where cyclic circuits are used

Cyclic connections appear in circuits such as:

- **RS triggers / latches**;
- **D triggers / flip-flops**;
- **counters**;
- **synchronization circuits**.
