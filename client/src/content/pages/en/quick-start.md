---
title: Quick Start
description: A short walkthrough of the workspace, elements, wires, simulation, and tabs.
section: Getting Started
sectionOrder: 1
order: 2
---

Use this page to try the basic Gately workflow: add elements, connect them, switch an input, and read the result.

## Workspace

Open Gately and you start on a workspace for building logic circuits. The canvas contains elements and the wires between them.

You can place elements, move them around, select several objects, edit wire routes, and watch simulation results directly on the canvas.

![Gately workspace](/images/interface-overview.png)

## Adding elements

Add elements from the element library. It contains signal generators, logic gates, and output/display elements.

Choose an element and place it on the workspace. After that, you can move it, select it, and connect it to other elements.

![Element library panel](/images/elements-library.png)

A simple circuit usually needs three components:

- a signal source;
- a logic element;
- an output element.

For example, build a small circuit from `TOGGLE`, `NOT`, and `LAMP`. The toggle gives the input value, `NOT` inverts it, and the lamp shows the result.

![Adding elements to the workspace](/images/add-elements-example.png)

## Connecting and editing wires

Connect elements by dragging from an output port to an input port. The new wire carries the signal between those elements.

After a wire is created, you can select it and edit its route. Move elements and adjust wire paths to keep the circuit readable without changing how it works.

![Connecting and editing wires](/images/connecting_and_editing.gif)

## Simulation

In `instant` mode, Gately updates the circuit automatically. When an input changes, the new state appears on wires, ports, and output elements.

You can also pause simulation, resume it, or move through the circuit with `Next tick`.

![Simulation controls](/images/simulation-controls.png)

## Tabs

Tabs let you create multiple independent workspaces. Each tab can contain a separate circuit.

Use tabs to separate examples: one tab can contain a simple gate, another a full adder, and another a multiplexer or decoder.

Tabs are only part of the current app session. Gately does not save projects yet.

![Workspace tabs](/images/workspace-tabs.png)
