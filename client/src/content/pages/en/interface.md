---
title: Application Interface
description: The main parts of the Gately editor.
section: Editor
sectionOrder: 2
order: 1
---

Gately is built around a visual circuit editor. You add elements from the toolbar, connect their ports on the canvas, and control simulation from the same screen.

The main parts are the workspace, tabs, element library, wires, simulation controls, and the Arduino panel.

![Gately interface overview](/images/interface-overview.png)

## Workspace

The workspace is the canvas where you build a circuit. It contains signal generators, logic gates, output elements, and wires.

You can move components, select individual elements or groups, and arrange the layout while the circuit is being built.

## Tabs

Tabs create separate workspaces inside the current app session. Each tab has its own circuit, so examples do not mix with each other.

One tab can contain a simple circuit, another a full adder, and another an RS trigger/latch or a 7-segment display circuit.

![Editor tabs](/images/workspace-tabs.png)

## Element library

The element library adds components to the workspace.

The library has three groups: signal generators, logic gates, and output/display elements. After you add an element, you can move it and connect it to other components.

![Element library](/images/elements-library.png)

## Elements on the workspace

Every element has ports. Ports are the points where wires start or end.

Output ports send signals. Input ports receive them.

## Connections

Connections are wires between ports. A wire usually connects one output port to one input port.

Follow the wires to see where a signal starts, which gates it passes through, and where the result is displayed.

![Connecting and editing wires](/images/connecting_and_editing.gif)

## Simulation controls

Simulation controls are in the toolbar. You can pause, resume, switch between `instant` and `0.5 sec`, and run one `Next tick` while paused.

The simulation modes are covered in the Simulation Control page.

## Arduino panel

The toolbar also includes an Arduino panel. It connects Gately to a local agent when you want to try physical input/output with Arduino UNO.

The Arduino bridge is experimental and has its own setup guide.

## Context menu

Right-click selected objects on the workspace to open the context menu. In the current version, it is mainly used to remove selected elements or wires.
