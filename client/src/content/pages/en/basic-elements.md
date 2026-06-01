---
title: Basic Elements
description: Core Gately components: signal generators, logic gates, and output/display elements.
section: Editor
sectionOrder: 2
order: 2
---

Basic elements are the components you use to build circuits in Gately. Each element either creates a signal, processes a signal, or displays the result.

The current version includes signal generators, output/display elements, and basic logic gates.

![Gately basic elements panel](/images/elements-library.png)

## Three element groups

Gately has three element groups.

- **Signal generators** create input values for the circuit.
- **Logic gates** receive input values and compute an output.
- **Output/display elements** receive a signal and show its state.

![Types of elements](/images/types_of_elements.gif)

## Signal generators

Signal generators are the starting point of a circuit.

- **TOGGLE** is a switch you can change manually. Its value switches between `0` and `1`.
- **TRUE_CONSTANT** is a constant source of `1`.
- **FALSE_CONSTANT** is a constant source of `0`.

Connect generators to different inputs and check how the output changes.

## Output/display elements

Output/display elements show the result of a circuit.

- **LAMP** displays one signal and can show all supported signal states.
- **7_SEG_DISPLAY** shows multiple signals through separate segments. Inputs `a-g` control the digit segments, and `DP` controls the decimal point.

## Logic gates

Logic gates compute an output from one or more inputs.

- **BUFFER** passes the input value to the output without changing it.
- **AND** outputs `1` only when all inputs are `1`.
- **OR** outputs `1` when at least one input is `1`.
- **NOT** inverts the value: `0` becomes `1`, and `1` becomes `0`.
- **NAND** is the negated result of `AND`.
- **NOR** is the negated result of `OR`.
- **XOR** outputs `1` when input values are different.
- **XNOR** outputs `1` when input values are the same.

## Using elements in circuits

You can combine basic elements into larger blocks: adders, multiplexers, trigger/latch-style circuits, decoders, and display-control circuits.

To work with larger circuits, focus on ports, wires, and signal states. They define how values move between components during simulation.
