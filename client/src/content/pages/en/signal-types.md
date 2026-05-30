---
title: Signal Types
description: Which signal states Gately uses and how to read colors on the circuit.
section: Editor
sectionOrder: 2
order: 3
---

In Gately, the circuit state is read through signal colors. The color shows which value is currently on an input, output, wire, or display element.

The current version uses four states: logical one, logical zero, disconnected input, and unknown value.

![Signal types in Gately](/images/signal-types.png)

## Main states

- **TRUE / 1** is a green signal. It means logical one and an active state.
- **FALSE / 0** is a gray signal. It means logical zero and an inactive state.
- **HIGH-Z / Z** is a blue signal. It means the input is not connected to a signal source.
- **ERROR / X** is a pink signal. It means the value cannot be determined.

`TRUE` and `FALSE` are the main logic values used by the circuit.

`HIGH-Z` and `ERROR` are used to show intermediate or problematic states. They help users see where an input is still disconnected and where an element cannot compute a result.

## Default state

When a logic element is placed on the workspace, its inputs are in the `HIGH-Z` state. This means they are not connected to a signal source yet.

The output of such an element can be in the `ERROR` state because the result cannot be computed without input data.

![HIGH-Z and ERROR on new elements](/images/default-signal-states.png)

Signal generators have their state immediately. For example, `TRUE CONSTANT` outputs `1`, and `FALSE CONSTANT` outputs `0`.

## Signal propagation

When a generator output is connected to another element input, the value is transferred through the connection. With simulation enabled, the update happens immediately.

For example, if `TRUE CONSTANT` is connected to `BUFFER`, the buffer input becomes `1`, and its output also becomes `1`.

```text
TRUE CONSTANT -> BUFFER -> LAMP

TRUE CONSTANT = 1
BUFFER = 1
LAMP = 1
```

After the next element updates, the signal can continue through the chain.

![Signal propagation through a circuit](/images/signal-propagation-example.png)

## Partially known values

Some logic gates can compute a result even when not all inputs are connected.

For `OR`, one input with value `1` is enough for the output to become `1`.

```text
1 OR Z = 1
0 OR Z = X
```

For `AND`, one input with value `0` is enough for the output to become `0`.

```text
0 AND Z = 0
1 AND Z = X
```

If there is not enough data, the element returns `ERROR`.
