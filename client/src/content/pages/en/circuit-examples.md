---
title: Circuit Examples
description: A set of circuits that can be built in Gately to study basic and more advanced digital logic.
section: Circuit Examples
sectionOrder: 4
order: 1
---

Ready-made examples help users understand how larger logic circuits are assembled from basic elements. In Gately, users can start with a single gate and then move to circuits with multiple inputs, outputs, and feedback.

Every example is built from the same components: signal generators, logic gates, wires, and output/display elements.

## Inverter

An inverter is the simplest circuit for checking the `NOT` element.

`TOGGLE` provides the input value, `NOT` changes it to the opposite value, and `LAMP` displays the result.

![Inverter circuit](/images/toggle-not-lamp-example.png)

## Logical AND

A circuit with `AND` shows a condition where the result becomes `1` only when all inputs are active.

![AND circuit](/images/example-and-gate.png)

## Logical OR

A circuit with `OR` is used to check the case where one active input is enough.

If at least one input is `1`, the output also becomes `1`.

![OR circuit](/images/example-or-gate.png)

## Full adder

A full adder adds two one-bit values and includes carry input. It produces two outputs: sum and carry out.

Inputs A (top button) and B (middle button) provide the bits being added, while CARRY IN (bottom button) passes carry from the previous bit. SUM (top lamp) shows the result for the current bit, and CARRY OUT (bottom lamp) passes carry forward.

```text
0 + 0 + 0 = SUM 0, CARRY OUT 0
0 + 1 + 0 = SUM 1, CARRY OUT 0
1 + 1 + 0 = SUM 0, CARRY OUT 1
1 + 1 + 1 = SUM 1, CARRY OUT 1
```

![Full adder circuit](/images/example-full-adder.png)

## Multiplexer

A multiplexer selects one of several input signals and sends it to a shared output. The selected input depends on the control signal (top button).

This example shows how signal routing can be controlled inside a circuit. Multiplexers are used in digital devices to select data from multiple sources.

![2-to-1 multiplexer circuit](/images/example-multiplexer.png)

## Trigger

A trigger is an example of a circuit with memory. It can preserve its state after the input signal changes.

Unlike a simple linear chain, a trigger uses feedback: part of the result returns into the input logic. This allows the circuit to hold a previous value.

![RS trigger circuit](/images/cyclic-circuit-overview.png)

## BCD to 7-segment display decoder

A BCD to 7-segment display decoder converts a binary-coded decimal value into signals for individual display segments.

The circuit input receives a BCD number, where the digit is represented by several binary bits. The decoder output forms signals for segments `a`, `b`, `c`, `d`, `e`, `f`, and `g`. If an output signal is `1`, the corresponding segment turns on. Otherwise, the segment stays off.

For example, input value `0001` represents digit 1, so only the segments needed to display that digit are enabled. Value `0010` enables the segment set for digit 2, value `0011` for digit 3, and so on.

![BCD to 7-segment display decoder circuit](/images/example-bcd-to-seven-segment-display.png)
