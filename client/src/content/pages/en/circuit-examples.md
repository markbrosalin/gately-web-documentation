---
title: Circuit Examples
description: Small circuits you can build in Gately.
section: Circuit Examples
sectionOrder: 4
order: 1
---

These examples show what you can build from the same basic parts: signal generators, logic gates, wires, lamps, and the 7-segment display.

Use them as checkpoints while learning the editor. Start with one gate, then move to circuits with several inputs, outputs, and feedback.

## Inverter

An inverter is a quick check for the `NOT` gate.

Build a chain from `TOGGLE`, `NOT`, and `LAMP`. When the toggle is `0`, the lamp receives `1`. When the toggle is `1`, the lamp receives `0`.

[inverter](images/toggle-not-lamp-example.png)

## AND / OR gates

`AND` and `OR` are good first examples for circuits with more than one input.

With `AND`, the output becomes `1` only when all inputs are `1`.

[AND](images/example-and-gate.png)

With `OR`, one active input is enough.

[OR](images/example-or-gate.png)

## Full adder

A full adder adds two one-bit values and a carry input. It produces two outputs: `SUM` and `CARRY OUT`.

Use three inputs:

- `A`;
- `B`;
- `CARRY IN`.

The output shows the current bit and the carry that should move to the next bit.

[adder](images/example-full-adder.png)

## Multiplexer

A multiplexer selects one input and sends it to a shared output.

For a simple 2-to-1 multiplexer, use two data inputs, one select input, and one output lamp. Change the select input to choose which data signal reaches the output.

[adder](images/example-multiplexer.png)

## RS trigger / latch

An RS trigger/latch is a feedback circuit. Part of the output returns into the input logic, so the circuit can keep a previous state.

Use step-by-step simulation to inspect how the state changes. If the result is ambiguous, the output can become `X / error`.

[rs-trigger](images/cyclic-circuit-overview.png)

## BCD to 7-segment display

A BCD to 7-segment decoder converts a binary-coded decimal value into segment signals.

The input value is represented by several binary bits. The outputs control segments `a`, `b`, `c`, `d`, `e`, `f`, and `g` of the display.

For example, `0001` represents digit `1`, so only the segments needed for `1` turn on.

[rs-trigger](images/example-bcd-to-seven-segment-display.png)
