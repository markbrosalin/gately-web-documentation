---
title: Cyclic Circuits
description: How Gately works with circuits where a signal returns to an earlier input.
section: Simulation
sectionOrder: 3
order: 2
---

A cyclic circuit is a circuit where a signal can return to one of the previous elements. Such connections are used in memory circuits, triggers, and other logic structures with feedback.

In Gately, cyclic connections are supported and do not freeze the editor. Simulation continues to run, and the circuit state can be inspected through signal colors and output elements.

![Cyclic circuit example - RS trigger](/images/cyclic-circuit-overview.png)

## Feedback

Feedback appears when the output of an element or group of elements is connected back to the input of the same logic chain.

In a simple linear circuit, the signal moves in one direction: from a generator to a logic element and then to an output. In a cyclic circuit, the result can affect future input values.

This principle is used to build circuits that can store state.

## Simple example

One simple cyclic example is a `NOR` element whose output returns to one of its inputs.

In this circuit, the result depends not only on the external input, but also on the previous state of the circuit. This makes cyclic connections useful for demonstrating memory-like behavior. The screenshots below show the NOR output oscillating between `1` and `0`.

![NOR with feedback. Output = 0, inputs = 00. On the next tick, output will become 1](/images/nor-feedback-loop_1.png)

![NOR with feedback. Output = 1, inputs = 01. On the next tick, output will become 0](/images/nor-feedback-loop_2.png)

## Circuit state

In cyclic circuits, the result may not change immediately. A signal passes through elements, updates their state, and can return to the start of the chain.

Step-by-step simulation is useful for analyzing such circuits. It shows how the state changes from one tick to the next.

```text
Tick 1: input changed
Tick 2: element computed output
Tick 3: output returned to input
```

If the value can be determined, the circuit continues updating normally. If there is not enough data or the result is ambiguous, elements can show the `ERROR` state.

## Cycles and stability

A feedback loop is not an error by itself. It becomes a problem only when the circuit cannot determine a concrete output value.

Gately separates editor work from circuit computation, so a cycle does not break the interface. Users can pause simulation, edit connections, move to the next tick, or inspect the state by signal colors.

## Where cyclic circuits are used

Cyclic connections appear in more complex digital devices:

- **RS triggers** use feedback to store state.
- **D triggers** capture a value according to a control signal.
- **Counters** are built from several connected memory elements.
- **Synchronization circuits** use the previous step to compute the next state.

These circuits show that digital logic can not only compute a result, but also store information.
