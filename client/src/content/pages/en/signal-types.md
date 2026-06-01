---
title: Signal Types
description: Signal values and colors used in Gately.
section: Editor
sectionOrder: 2
order: 3
---

Gately uses four signal states. You read them by color on ports, wires, and display elements.

![Signal types in Gately](/images/signal-types.png)

## Main states

- **True / 1**: green. A defined logical one.
- **False / 0**: gray. A defined logical zero.
- **Z / Hi-Z**: blue. A disconnected input or a signal that has no source yet.
- **X / error**: pink. An output that cannot be resolved.

`Z / Hi-Z` is useful while building a circuit: it shows that an input is still floating. `X / error` usually means the element does not have enough valid input data to compute a clean output.

## Default state

When you place a new logic element, its inputs start as `Z / Hi-Z` because nothing is connected to them yet.

The output can be `X / error` until the element receives enough input values.

![Z and X states on new elements](/images/default-signal-states.png)

Signal generators have an output right away. For example, `TRUE_CONSTANT` outputs `1`, and `FALSE_CONSTANT` outputs `0`.

## Signal propagation

When you connect a generator output to another element input, the value moves through the wire. With instant simulation enabled, the update is visible right away.

For example, if `TRUE_CONSTANT` is connected to `BUFFER`, the buffer input becomes `1`, and its output also becomes `1`.

After the next element updates, the signal continues through the circuit.

![Signal propagation through a circuit](/images/signal-propagation-example.png)

## Partially known values

Some logic gates can compute a result even when not all inputs are connected.

For `OR`, one input with value `1` is enough for the output to become `1`.

For `AND`, one input with value `0` is enough for the output to become `0`.

If there is not enough data, the output becomes `X / error`.
