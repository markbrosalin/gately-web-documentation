---
title: Overview
description: What Gately is, why it exists, and what users can do with it.
section: Getting Started
sectionOrder: 1
order: 1
---

Gately is a browser-based environment for building and simulating digital logic circuits. It lets users assemble circuits from basic elements, connect them with wires, and inspect circuit behavior interactively.

The project focuses on making digital logic visible. Users do not only see the final result: they can watch signal propagation, change input values, inspect how gates process them, and observe the final state through output elements.

## Why Gately exists

Digital logic is often introduced through formulas, truth tables, and static diagrams. That helps with theory, but it does not always show how a circuit behaves while it is running. Gately turns this logic into an interactive visual model: elements are placed on a workspace, connected to each other, and tested through simulation.

Because Gately runs in the browser, users can start experimenting without installing heavy desktop software.

## Main idea

Gately works as a visual constructor for digital circuits. The workspace is the center of the application: users place elements there, connect ports, and build a working logic structure.

Each element has a role. Some elements generate input signals, some process them through Boolean logic, and others display the result. After simulation starts, the application updates component states and shows how input signals affect the output.

## Current features

The current version supports the main workflow for working with logic circuits:

- creating workspace tabs for separate circuits;
- adding basic logic elements to the canvas;
- selecting and moving elements;
- connecting elements with wires;
- editing wire routes;
- working with input signal sources;
- displaying output results;
- running, pausing, and stepping through simulation;
- visualizing signal changes;
- building simple and compound logic circuits.

## Basic elements

Gately uses the core components of digital logic: logic gates, signal generators, and output/display elements. They are enough to build simple chains, test individual operations, and move toward more complex circuits.

## More complex circuits

Gately supports a gradual move from simple connections to larger digital blocks. Basic elements can be combined into multi-input circuits, arithmetic blocks, multiplexers, triggers, decoders, and display-control circuits.

This makes the application useful not only for learning individual gates, but also for understanding how larger digital systems are assembled.

## Who it is for

Gately is useful for students who study digital logic, Boolean algebra, and basic circuit design. It helps connect theoretical rules with practical circuit behavior.

It can also be used by teachers as a visual demonstration tool, or by developers and makers who want to prototype digital logic ideas before moving to physical components.
