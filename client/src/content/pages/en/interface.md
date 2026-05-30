---
title: Application Interface
description: The main areas of the Gately editor: workspace, tabs, element library, simulation controls, and context menu.
section: Editor
sectionOrder: 2
order: 1
---

The Gately interface is built around a visual editor for logic circuits. Users build a circuit on the workspace, add elements from the library, connect them, and control simulation through the toolbar.

The main editor areas are the workspace, circuit tabs, element library, wires, simulation controls, and context menu.

![Gately interface overview](/images/interface-overview.png)

## Workspace

The workspace is the main editor area where a circuit is created. It contains logic elements, signal sources, output elements, and the connections between them.

Users can move components, select individual elements or groups, change the layout, and assemble a logic structure from connected parts.

## Tabs

Tabs allow multiple circuits inside one project session. Each tab contains an independent workspace, so circuits do not mix with each other.

This is useful for separating examples and logic blocks. One tab can contain a simple circuit, another a full adder, and another a trigger or a circuit for a 7-segment display.

![Editor tabs](/images/workspace-tabs.png)

## Element library

The element library is used to add components to the workspace. It contains the basic pieces from which logic circuits are built.

The library can be divided into signal sources, logic gates, and output/display elements. After an element is added to the workspace, it becomes part of the current circuit and can be connected to other components.

![Element library](/images/elements-library.png)

## Elements on the workspace

Every element on the workspace has a visual representation and a set of ports. Ports are used to connect elements and transfer signals inside the circuit.

An element can be moved, selected, connected to other elements, and used as part of a larger logic structure.

## Connections

Connections show relationships between circuit elements. A wire connects the output port of one component to the input port of another component.

Connections make the circuit structure readable: users can see where a signal comes from, which elements it passes through, and which component receives the result.

![Connections between elements](/images/editor-connections.png)

## Simulation controls

Simulation controls are located in the editor interface and control circuit execution. They allow the user to run, pause, and step through the simulation.

Simulation modes are described in more detail in a separate guide section.

## Context menu

The context menu provides quick actions for objects on the workspace. It is used while editing a circuit and helps manage selected elements without opening separate windows.

Context actions make editing more direct: the user works with objects directly on the canvas.
