---
title: Quick Start
description: A short walkthrough of the workspace, elements, wires, simulation, and tabs.
section: Getting Started
sectionOrder: 1
order: 2
---

This quick start shows the basic Gately workflow: create elements, place them on the workspace, connect them into a circuit, and check the result through simulation.

## Workspace

After opening Gately, the user enters a workspace for building logic circuits. The canvas contains elements and the connections between them.

You can place a circuit there, move elements, select groups of components, change wire structure, and observe simulation results.

![Gately workspace](/images/interface-overview.png)

## Adding elements

Elements are created from the element library. It contains the components used to build circuits: signal sources, logic gates, and output/display elements.

Choose an element from the library and place it on the workspace. After that, it can be moved, selected, and connected to other components.

![Element library panel](/images/elements-library.png)

A simple circuit usually needs three components:

- a signal source;
- a logic element;
- an output element.

For example, you can build a circuit from `TOGGLE`, `NOT`, and `LAMP`. The toggle provides the input value, `NOT` inverts it, and the lamp displays the result.

![Adding elements to the workspace](/images/add-elements-example.png)

## Connecting elements

A circuit starts working when elements are connected. Connections are created between component ports: the output of one element is connected to the input of another.

Simple chain example:

`TOGGLE -> NOT -> LAMP`

In this circuit, the signal moves from the toggle to the logic element and then to the lamp. When the input value changes, the whole chain updates.

![Simple TOGGLE NOT LAMP circuit](/images/toggle-not-lamp-example.png)

## Editing wires

Wires can be edited after they are created. This helps keep the workspace readable as the circuit grows.

Users can change wire routes, move elements, and organize the layout so the structure remains easy to follow.

![Editing wires](/images/edit-wires-example.png)

## Simulation

By default, simulation in Gately works in real time. When an input signal changes, the circuit state updates automatically and the result appears on wires, ports, and output elements.

The interface also includes simulation controls. Users can pause execution, resume it, or move through the circuit step by step. Step mode helps inspect signal propagation more carefully.

![Simulation controls](/images/simulation-controls.png)

## Tabs

Tabs let users create multiple independent workspaces. Each tab can contain a separate circuit.

This is useful for separating examples: one tab can contain a simple circuit, another a full adder, and another a multiplexer, decoder, or more complex structure.

![Workspace tabs](/images/workspace-tabs.png)
