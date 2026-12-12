---
title: Gamepad, Mouse & Hotkeys
description: Controller Desktop Mouse, Magnetic Mouse target assist, Steam Deck Gamepad Mode, stick calibration, and thorch-inputd chords.
---

Thorch maps the AYN Thor's `rsinput` MCU (`axis-range = <1024>`) through **`thorch-inputplumber`** (`0.86.0`) and switches seamlessly between desktop navigation and full Steam Deck gamepad emulation.

## Controller Modes (`thorch-mousectl`)

### Desktop Mouse Mode (`thorch-desktop-mouse.yaml`)

Active on the desktop so you can drive Plasma comfortably with the built-in controls:

| Control | Action |
| --- | --- |
| **Right Stick** | Move cursor (enhanced by `thorch-magnetic-mouse`) |
| **Left Stick** | Smooth inertial scrolling |
| **D-Pad** | Arrow keys |
| **R2 / A** | Left click |
| **L2 / B** | Right click |
| **X** | Middle click |
| **L1 / R1** | Mouse wheel |
| **R3** (or **Guide + R3**) | Toggle Desktop Mouse ↔ Gamepad Mode |

### Gamepad Mode (`thorch-gamepad.yaml`)

Presents a full **Steam Deck (`deck-uhid`)** controller to games and Steam. Thorch switches into Gamepad Mode automatically whenever you launch Steam Deck Gaming Mode or the Gamepad Tester, and `thorch-kwin` reconciles controller file descriptor counts from `/proc/<pid>/fd` so stale Steam grips cannot disrupt desktop focus when returning to Plasma.

## Magnetic Target Assist (`thorch-magnetic-mouse`)

In Desktop Mouse Mode, the `thorch-magnetic-mouse` KWin plugin indexes clickable UI elements via AT-SPI2 to make stick pointer navigation feel crisp and effortless:

- **Target Assist**: Gently slows and magnetizes the pointer onto buttons and links (`off` / `subtle` / `balanced` / `strong`).
- **Anti-Drift Click Stabilization**: Prevents accidental pointer jitter while clicking.
- **Dual-Screen Seam Portal**: Smooths pointer transitions across the top/bottom display boundary.
- **Tactile LRA Feedback**: Subtle target-lock ticks and click release feedback on `/dev/input/thorch-haptics`.

Configure it visually in **Thorch Tools → Controller** or live via `thorch-magneticctl`:

```bash
thorch-magneticctl status
thorch-magneticctl preset balanced        # off | subtle | balanced | strong
thorch-magneticctl on | off | toggle
thorch-magneticctl halo on|off            # Visual snap outline halo
thorch-magneticctl haptics on|off         # Target-lock LRA ticks
thorch-magneticctl clicks on|off          # Release click haptics
thorch-magneticctl stabilize on|off       # Anti-drift click stabilization
thorch-magneticctl portal on|off          # Dual-screen seam portal
thorch-magneticctl scroll on|off          # Smooth inertial Left Stick scroll
thorch-magneticctl scroll invert on|off   # Natural/inverted scroll direction
```

## Stick & Trigger Calibration

If your sticks or triggers drift or don't reach full range, run the interactive calibration utility from **Thorch Tools → Gamepad** or a terminal:

```bash
sudo thorch-gamepad-calibration calibrate
```

`thorch-gamepad-calibration.service` automatically replays your saved deadzones and bounds on every boot before `inputplumber` starts.

## Hardware Hotkey Reference (`thorch-inputd`)

During normal presses, `gpio-keys` (`KEY_VOLUMEUP`) and `pmic_resin` (`KEY_VOLUMEDOWN`) remain ungrabbed so KDE Plasma handles native volume stepping and OSD symmetrically. `thorch-inputd` grabs them only while modifier chords are held:

| Shortcut / Chord | Action |
| --- | --- |
| **AYN Button (`KEY_F24`)** | Toggle Bottom-Screen Control Center *(decoupled from `BTN_BACK` so `Back` and `Home + A` open Steam's `...` Quick Access Menu cleanly in Gamepad Mode)* |
| **R3** or **Guide + R3** | Toggle Controller Desktop Mouse ↔ Gamepad Mode |
| **Guide + Volume Up / Down** *(or D-Pad)* | Adjust volume / dual-panel brightness |
| **Start + Volume Up / Down** | Cycle joystick RGB mode (`battery` / `off`) |
| **Guide + Start + Volume Up / Down** | Toggle Wi-Fi radio |
| **Select + D-Pad Up / Down** | Move active window to Top / Bottom display |
| **Select + D-Pad Left / Right** | Snap active window Left / Right |
| **Select + Y** | Swap windows between screens |
| **Select + X** | Toggle maximize on active window |
| **Select + A** | Toggle Bottom Shell |
| **Select + B** | Toggle On-Screen Keyboard |
| **Select + L1** | Toggle Plasma Overview |
| **Select + R1** | Cycle active window |
