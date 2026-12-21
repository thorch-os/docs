---
title: Controls, Mouse & Hotkeys
description: How Desktop Mouse Mode, Steam Deck Gamepad Mode, stick calibration, smart button snapping, and hardware shortcuts work on Thorch.
---

Because Thorch is both a desktop OS and a gaming handheld, your AYN Thor's built-in controls switch cleanly between **Desktop Mouse Mode** and **Gamepad Mode**.

By default, controls are routed through **InputPlumber** for seamless Desktop Mouse + Steam Deck Gamepad switching. For minimum controller latency, Thorch also includes an opt-in **Direct Controller Mode** (`sudo thorch-direct-input on`) that bypasses InputPlumber so games read the kernel gamepad directly — see [InputPlumber & Direct Mode](/guides/input-modes/) for a full comparison and tradeoffs.

## The Two Controller Modes

### 1. Desktop Mouse Mode *(default on the desktop)*

Drives the desktop effortlessly without needing a physical mouse:

| Button / Stick | What It Does |
| --- | --- |
| **Right Stick** | Move mouse cursor (with smart snapping onto buttons and links) |
| **Left Stick** | Smooth scrolling (up/down/left/right) |
| **R2** or **A** | Left click |
| **L2** or **B** | Right click |
| **X** | Middle click |
| **D-Pad** | Arrow keys |
| **L1 / R1** | Scroll wheel up / down |
| **R3** *(click right stick)* | Switch between **Desktop Mouse** and **Gamepad Mode** |

### 2. Gamepad Mode *(Steam Deck layout)*

Makes your Thor behave like a standard **Steam Deck controller** so games and Steam recognize every button automatically.

- **Automatic switching**: Launching **Steam Deck Gaming Mode** (or the Gamepad Tester) switches to Gamepad Mode for you automatically, then switches back when you return to the desktop.
- **Manual switching**: Tap **R3** (or **Guide + R3**), or tap the **Mouse / Gamepad** tile on the Bottom Deck anytime!

:::tip[Game Not Seeing Your Controller?]
If you launch a game from the desktop (like an emulator or Heroic game) and the right stick moves a mouse cursor instead of controlling the game, **click R3** (or **Guide + R3**) to switch into **Gamepad Mode**!
:::

## Smart Cursor Snapping (Magnetic Mouse)

Using an analog stick to click tiny close buttons on a 1080p screen can be finicky — so Thorch includes **Magnetic Mouse** in Desktop Mouse Mode:

- Gently slows down and snaps the pointer onto nearby buttons, tabs, and links
- Holds the cursor steady as you press click so stick jitter doesn't miss targets
- Smoothly crosses the seam between the top and bottom displays
- Gives a subtle haptic tick when locking onto a button or clicking

Customize strength (**Off**, **Subtle**, **Balanced**, **Strong**), scroll speed/direction, or haptics inside **Thorch Tools → Controller**.

## Calibrating Sticks & Triggers

If a joystick drifts slightly or your triggers don't register 100% pull:

1. Open **Thorch Tools → Controller / Gamepad**.
2. Launch **Gamepad Calibration** and follow the prompts to rotate both sticks and press both triggers.
3. Your saved deadzones and limits automatically reload every time you boot (in both InputPlumber and Direct Controller Mode; if you use Direct Mode, switch back with `sudo thorch-direct-input off` before re-calibrating).

## Hardware Hotkey Cheat Sheet

Volume Up and Volume Down work normally on their own, and unlock handy handheld shortcuts when held with a modifier button:

| Shortcut | Action |
| --- | --- |
| **AYN Button** | Open / hide the **Bottom Deck** |
| **Back** or **Home + A** *(in Steam)* | Open Steam's **`...` Quick Access Menu** |
| **R3** or **Guide + R3** | Switch **Desktop Mouse ↔ Gamepad Mode** |
| **Guide + Volume Up / Down** *(or D-Pad)* | Adjust volume or dual-screen brightness |
| **Start + Volume Up / Down** | Toggle joystick RGB lights (`Battery` / `Off`) |
| **Guide + Start + Volume Up / Down** | Toggle Wi-Fi on / off |
| **Select + D-Pad Up / Down** | Move active window to Top or Bottom screen |
| **Select + D-Pad Left / Right** | Snap active window Left or Right |
| **Select + Y** | Swap windows between screens |
| **Select + X** | Maximize / restore active window |
| **Select + A** | Open / hide Bottom Deck |
| **Select + B** | Show / hide On-Screen Keyboard |
| **Select + L1** | Open Plasma Overview (all windows) |
| **Select + R1** | Cycle to next window |

<details>
<summary>Prefer the terminal? (Direct Mode, Calibration & Magnetic Mouse commands)</summary>

```bash
# Switch between default InputPlumber Mode and opt-in Direct Controller Mode
thorch-direct-input status
sudo thorch-direct-input on
sudo thorch-direct-input off

# Interactive stick & trigger calibration
sudo thorch-gamepad-calibration calibrate

# Tune Magnetic Mouse live
thorch-magneticctl status
thorch-magneticctl preset balanced        # off | subtle | balanced | strong
thorch-magneticctl on | off | toggle
thorch-magneticctl haptics on|off
thorch-magneticctl scroll invert on|off
```

</details>
