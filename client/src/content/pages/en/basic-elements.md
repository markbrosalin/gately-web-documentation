---
title: Basic Elements
description: Core Gately components: signal generators, logic gates, and output/display elements.
section: Editor
sectionOrder: 2
order: 2
---

Basic elements are the components used to build logic circuits in Gately. Each element has a role: it creates an input signal, processes it according to Boolean logic, or displays the circuit result.

The current version includes signal generators, output/display elements, and common logic gates.

![Gately basic elements panel](/images/elements-library.png)

## Three element groups

Elements in Gately are divided into three main groups.

- **Signal generators** create initial values for the circuit. They do not have inputs because they are signal sources.
- **Logic gates** receive input values, perform a logic operation, and produce an output value.
- **Output/display elements** receive a signal and show its state visually.

This structure helps users build a circuit as a chain: a source creates a value, a gate processes it, and a display or lamp shows the result.

## Signal generators

Signal generators are the starting point of a circuit. They create values that are passed to other elements.

- **TOGGLE** is a switch that the user can change manually. It is useful for interactive testing because its value switches between `0` and `1`.
- **TRUE CONSTANT** is a constant source of `1`. It is used when a fixed active signal is needed.
- **FALSE CONSTANT** is a constant source of `0`. It is used when a fixed inactive signal is needed.

Generators are convenient for testing logic: connect them to different circuit inputs and check how the output changes.

## Output/display elements

Output/display elements are used to inspect the result. They receive an input signal and show its state visually.

- **LAMP** displays a single signal. It is useful for checking one circuit output because it can show any signal state.
- **7-SEG DISPLAY** is a seven-segment display. It shows multiple signals through separate segments. The first seven inputs (`a-g`) control the digit segments, and the last input (`DP`) controls the decimal point.

## Logic gates

Logic gates perform Boolean operations. They receive input values and compute an output value.

- **BUFFER** passes the input value to the output without changing it.
- **AND** outputs `1` only when all inputs are `1`.
- **OR** outputs `1` when at least one input is `1`.
- **NOT** inverts the value: `0` becomes `1`, and `1` becomes `0`.
- **NAND** is the negated result of `AND`.
- **NOR** is the negated result of `OR`.
- **XOR** outputs `1` when input values are different.
- **XNOR** outputs `1` when input values are the same.

## Using elements in circuits

Basic elements can be combined into larger logic blocks. A few `AND`, `OR`, `NOT`, and `XOR` elements are already enough to build simple computing circuits, adders, multiplexers, triggers, and display-control logic.

The next level of work is understanding ports, connections, and signal states. They define how values move between components and how the circuit updates during simulation.
