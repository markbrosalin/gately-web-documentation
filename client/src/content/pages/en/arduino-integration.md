---
title: Arduino Integration
description: How to connect Gately to Arduino UNO through the local agent.
section: Arduino
sectionOrder: 5
order: 1
---

Gately can connect a virtual circuit to physical input/output through Arduino UNO. The circuit still runs in the browser, and Arduino works as a bridge for real digital signals.

```text
Virtual circuit <-> Local Node.js Agent <-> Arduino UNO
```

The integration is experimental. It is useful for testing the idea and simple demos, not for production hardware control.

## What you need

- Arduino UNO.
- [Arduino IDE](https://support.arduino.cc/hc/en-us/articles/360019833020-Download-and-install-Arduino-IDE).
- [StandardFirmata](https://docs.arduino.cc/libraries/firmata/) uploaded to the board.
- Node.js for the local agent. The agent was tested with [Node.js 18.20.8](https://nodejs.org/en/blog/release/v18.20.8).
- Gately repository cloned locally with dependencies installed.

## Upload StandardFirmata

Before starting the agent, upload `StandardFirmata` to Arduino UNO:

1. Open Arduino IDE.
2. Select the Arduino UNO board.
3. Select the serial port.
4. Open `File > Examples > Firmata > StandardFirmata`.
5. Upload the sketch.

## Start the local agent

Run the agent from the Gately repository root.

If auto-detection does not find the board, set the port manually. On Windows it often looks like `COM3`.

```powershell
$env:ARDUINO_PORT="COM3"
pnpm --filter arduino-agent dev
```

Without an explicit port:

```bash
pnpm --filter arduino-agent dev
```

The result:

[Agent Terminal](/images/terminal-agent.png)

## Connect from Gately

Open the Arduino panel in the Gately toolbar and connect to the local agent URL:

```text
ws://localhost:8787
```

[Arduino panel disconnected](/images/disconnected.png)

After connection, the panel shows available Arduino pins and virtual circuit ports. Select a pin, choose a direction, select a virtual port, and assign them.

[Arduino panel connected](/images/connected.png)

## Signal directions

Gately uses two directions for the bridge:

- `hardware-to-circuit`: read a physical Arduino pin and push the value into the virtual circuit.
- `circuit-to-hardware`: read a virtual circuit signal and write `0` or `1` to an Arduino pin.

Use `hardware-to-circuit` for physical buttons or switches. Use `circuit-to-hardware` for simple digital outputs such as LEDs.

## Example: RS trigger / latch

This demo uses Arduino as a physical input/output bridge for an RS trigger/latch. The logic is still built and simulated in Gately, while Arduino pins provide real external signals.

The same circuit can be checked in four views: a schematic, a virtual circuit, a physical breadboard build, and a running bridge demo.

[Wokwi schematic](/images/wokwi_scheme.png)

Use the Wokwi view as a reference for wiring the physical part of the demo.

[RS trigger/latch in Gately](/images/cyclic-circuit-overview.png)

In Gately, the RS trigger/latch is built from logic elements and feedback connections. You can pause the simulation and use `Next tick` to inspect how the state changes.

[Breadboard setup](/images/breadboard-scheme.png)

The breadboard version provides the physical signals. Arduino UNO reads or writes those signals through the local agent.

[Arduino bridge demo](/images/arduino.gif)

In the demo, a physical pin change can update a virtual circuit signal, and a selected virtual output can be written back to an Arduino pin. This is the core experiment behind the integration.

## Current limitations

- Arduino UNO only.
- Digital pins only: `D2`-`D13`.
- `D0` and `D1` are reserved by default because they are commonly used for Serial/Firmata.
- Pin mapping stays in the web app.
- The integration is an early MVP and can be unstable.
- Assignments are not persisted after reload.
- This is not intended for production hardware control.

## Known restart cases

The current Arduino bridge does not recover cleanly from every disconnect.

If Arduino is unplugged, the USB cable disconnects, or the board loses connection, you may need to rebuild the pin assignments in Gately and restart the local agent.

If you reload the Gately web app, restart the local agent before connecting again. If you restart the agent, reconnect from Gately and recreate the assignments.

## If it does not connect

Check these first:

- `StandardFirmata` is uploaded to Arduino UNO.
- The board is connected by USB.
- The serial port is correct.
- The local agent is running.
- The Gately panel uses `ws://localhost:8787` unless you changed `ARDUINO_AGENT_PORT`.
