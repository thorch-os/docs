---
title: InputPlumber & Direct Mode
description: Understand Thorch's default InputPlumber routing vs. opt-in Direct Controller Mode for minimum gamepad latency on the AYN Thor.
---

Thorch gives you two ways to route the AYN Thor's built-in `rsinput` gamepad (~220 Hz MCU stream) and AYN button:

- **InputPlumber Mode *(default)***: Routes your physical controls through **InputPlumber** (`0.86.0`) to provide a virtual **Steam Deck controller** in games and a full-featured **Desktop Mouse + Keyboard** experience on Plasma (with **Magnetic Mouse** button snapping and 120 Hz Left-Stick inertial scrolling).
- **Direct Controller Mode *(opt-in via `thorch-direct-input`)***: Stops and masks InputPlumber so Steam and games read the kernel `rsinput` gamepad node directly for minimum latency, while kernel options fix SDL X/Y button codes and Steam's Quick Access chord and `thorch-inputd` keeps hardware hotkeys, the AYN button, and a fallback Desktop Mouse working.

## Quick Comparison

| Feature | InputPlumber Mode *(default)* | Direct Controller Mode *(opt-in)* |
| --- | --- | --- |
| **How to switch** | Default (`sudo thorch-direct-input off`) | `sudo thorch-direct-input on` |
| **Controller exposed to games** | Virtual Steam Deck (`deck-uhid`) | Raw `rsinput` gamepad (`AYN Odin2 Gamepad`) |
| **Evdev → game latency** | ~1.4 ms buttons; ~5 ms median / ~15 ms p90 sticks *(InputPlumber 0.86 ticks sticks every 8 ms)* | ~0.07 ms buttons; ~0.05 ms median sticks *(direct kernel evdev)* |
| **Desktop Mouse cursor & scroll** | Right Stick cursor (`Magnetic Mouse`) + Left Stick 120 Hz inertial scroll + L1/R1 wheel | Left Stick cursor (`Magnetic Mouse` snap, L1 slow / R1 fast) + Right Stick wheel |
| **Toggle Desktop Mouse** | **R3** or **Guide + R3** | **Guide + R3** *(bare R3 stays free for games)* |
| **Desktop keyboard bindings** | D-Pad arrows, Start=Enter, Back=Esc, Y/L3/Select single-press shortcuts | Modifier chords only (`Select + ...`, `Guide + ...`, `Start + ...`) |
| **Steam Quick Access (`...`)** | `BTN_BACK` → InputPlumber `QuickAccess` | `BTN_BACK` → in-kernel `Guide` + `A` chord (`qam_chord=1`) |
| **AYN button (Bottom Deck)** | Forwarded via `InputPlumber Keyboard` (`KEY_F24`) | Read directly from `gpio-keys-ayn` (`KEY_F24`) |
| **Stick & trigger calibration** | Boot restore + interactive calibration supported | Boot restore works; switch to InputPlumber briefly to re-calibrate |

:::tip[Which mode should I use?]
Stay on **InputPlumber Mode** if you want the richest desktop navigation experience, full virtual Steam Deck emulation, and one-click calibration in Thorch Tools. Try **Direct Controller Mode** if you prioritize the lowest possible stick and button latency in competitive, rhythm, or action games.
:::

---

## InputPlumber Mode (Default)

Out of the box, `inputplumber.service` owns the Thor's physical gamepad (`rsinput-gamepad/input0`) and AYN button (`gpio-keys-ayn`) using Thorch's device config and profiles under `/usr/share/inputplumber/`.

### How InputPlumber Works on Thorch

- **Hides raw devices cleanly:** InputPlumber `0.86.0` hides the raw physical `/dev/input/event*` nodes in place (`MODE="0000"`, symlinked under `/dev/inputplumber/by-hidden/`) so Steam and games never see duplicate controllers. `thorch-inputd` automatically skips hidden `gpio-keys-ayn` nodes so the AYN button never fires twice.
- **Switches cleanly between two profiles:**
  - **Desktop Mouse (`thorch-desktop-mouse.yaml`):** Exposes a virtual `keyboard` + `mouse` (hiding the virtual gamepad from desktop apps). Right Stick drives the pointer with **Magnetic Mouse** target snapping, Left Stick sends events over InputPlumber's `DBusDevice` to `thorch-magnetic-mouse` for smooth 120 Hz inertial scrolling, and buttons map to mouse clicks, scroll wheel, arrow keys, Enter/Escape, and window shortcuts.
  - **Gamepad Mode (`thorch-gamepad.yaml`):** Exposes a virtual **Steam Deck controller** (`deck-uhid`) plus `InputPlumber Keyboard` (so the AYN button still toggles the Bottom Deck). Launching **Steam Deck Gaming Mode** (`thorch-steamos-mode`) switches to Gamepad Mode automatically and restores Desktop Mouse when you exit.

### InputPlumber CLI Controls

```bash
# Check or switch Desktop Mouse <-> Gamepad Mode
thorch-mousectl status
thorch-mousectl on | off | toggle
thorch-mousectl apply

# Check the active InputPlumber profile
busctl get-property org.shadowblip.InputPlumber \
  /org/shadowblip/InputPlumber/CompositeDevice0 \
  org.shadowblip.Input.CompositeDevice ProfileName
```

See [Controls, Mouse & Hotkeys](/guides/controls-and-hotkeys/) for the full Desktop Mouse button map, Magnetic Mouse settings, and hotkey cheat sheet.

---

## Direct Controller Mode (`thorch-direct-input`)

Direct Controller Mode removes InputPlumber from the input path completely so Steam, SDL, and games read the kernel `rsinput` evdev node directly. Nothing changes unless you turn it on.

### Turning Direct Mode On & Off

```bash
thorch-direct-input status      # Check whether direct mode is on or off
sudo thorch-direct-input on     # Enable direct mode (persists across reboots)
sudo thorch-direct-input off    # Restore default InputPlumber mode
```

### What Changes in Direct Mode

When you run `sudo thorch-direct-input on`:

1. **In-kernel controller fixes turn on (patch `1312`):**
   - `xbox_face_codes=1` — sends `BTN_Y` for the top face button and `BTN_X` for the left face button so SDL and Steam don't swap X and Y without InputPlumber.
   - `qam_chord=1` — turns `BTN_BACK` into Steam's Quick Access chord (`Guide` then `A` with 80 ms spacing, releasing `A` then `Guide`) without interfering with physical `Guide` or `A` presses, and cancels cleanly on `s2idle` sleep.
   - Both options default off and only latch while affected buttons are released, so toggling them never leaves a stuck key.
2. **InputPlumber is stopped, disabled, and masked:** Any stale runtime hide rules or leftover nodes are cleared and udev is retriggered so `/dev/input/event*` and `/dev/input/js*` become directly readable (`root:input`) by `thorch` and games.
3. **`thorch-inputd` takes over the AYN button and Desktop Mouse:** A systemd drop-in enables `THORCH_INPUTD_MOUSE_ENABLE=1`, creating `Thorch Controller Mouse` (`/dev/uinput`), and `thorch-inputd` reads `gpio-keys-ayn` directly while it is unhidden.
4. **Survives reboots cleanly:** `/var/lib/thorch/direct-input` records your choice. On boot, `thorch-direct-input.service` re-enables `xbox_face_codes` and `qam_chord` before `thorch-inputd.service` starts, and `thorch-gamepad-calibration.service` also runs before `thorch-inputd.service` so saved stick/trigger calibration applies first.

### Desktop Mouse & Tradeoffs in Direct Mode

Direct Mode trades InputPlumber's richer desktop profile for minimal latency. Keep these differences in mind:

| Control / Behavior | In Direct Mode |
| --- | --- |
| **Cursor movement** | **Left Stick** *(hold **L1** for 0.35× precision, **R1** for 1.85× speed; Magnetic Mouse snapping still works)* |
| **Scrolling** | **Right Stick** *(standard wheel scroll rather than Left-Stick DBus inertial scroll)* |
| **Mouse clicks** | **R2** or **A** Left Click · **L2** or **B** Right Click · **X** Middle Click |
| **Toggle Mouse ↔ Gamepad** | **Guide + R3** *(or `thorch-mousectl toggle`; bare **R3** passes straight to games)* |
| **Desktop keyboard bindings** | Single-button D-Pad arrows, Start=Enter, Back=Esc, Y/L3/Select shortcuts are disabled; modifier chords (`Select + ...`, `Guide + ...`, `Start + ...`) and the **AYN button** still work |
| **Automatic mouse pause** | Because `thorch-inputd` doesn't grab the gamepad node, Desktop Mouse automatically pauses while any non-system app (such as Steam in the background or a browser Gamepad API tab) holds `/dev/input/js*`, `/dev/hidraw*`, or the gamepad evdev node |

:::note[Re-Calibrating Sticks & Triggers in Direct Mode]
Your saved calibration still restores automatically every boot in Direct Mode. However, running **interactive** calibration (`sudo thorch-gamepad-calibration calibrate` or **Thorch Tools → Controller / Gamepad**) currently talks to InputPlumber over D-Bus. Switch back temporarily to re-calibrate:

```bash
sudo thorch-direct-input off
sudo thorch-gamepad-calibration calibrate
sudo thorch-direct-input on
```
:::

### Switching Back & Older Kernel Safety

Running `sudo thorch-direct-input off` removes `/var/lib/thorch/direct-input` before restarting `inputplumber.service` so InputPlumber automatically loads your active Thorch profile (`Thorch Desktop Mouse` or `Thorch Gamepad`).

If you ever boot an older kernel without patch `1312` (for example, OpenABL's **`Thorch (previous kernel)`** entry), `sudo thorch-direct-input off` skips the missing sysfs parameters and still unmasks and restores InputPlumber cleanly.

---

<details>
<summary>Under the hood: kernel sysfs parameters, systemd units & diagnostics</summary>

### Kernel Parameters (`/sys/module/rsinput/parameters/`)

The built-in `rsinput` driver (`linux-thorch >= 7.3.5-7`) exposes two runtime-writable boolean parameters (`0644 root:root`, default `N`):

- `xbox_face_codes` — remap top/left face buttons to `BTN_Y` / `BTN_X` for raw SDL/Steam compatibility.
- `qam_chord` — emit Steam's `BTN_MODE` + `BTN_SOUTH` Quick Access chord on `BTN_BACK`.

Both reset to `N` on reboot unless restored by `thorch-direct-input.service`.

### Key Files & Systemd Units

- **State marker:** `/var/lib/thorch/direct-input`
- **Desktop Mouse state:** `/run/thorch/controller-mouse.state`
- **Direct mode `inputd` drop-in:** `/etc/systemd/system/thorch-inputd.service.d/50-direct-input.conf`
- **Boot restore unit:** `thorch-direct-input.service` (`ConditionPathExists=/var/lib/thorch/direct-input`, `Before=thorch-inputd.service`)
- **Calibration restore unit:** `thorch-gamepad-calibration.service` (`Before=inputplumber.service`, `Before=thorch-inputd.service`)
- **Hotkey daemon config:** `/etc/thorch/inputd.conf`

### Diagnostic Commands

```bash
# Inspect mode and kernel parameters
thorch-direct-input status
cat /sys/module/rsinput/parameters/xbox_face_codes /sys/module/rsinput/parameters/qam_chord

# Inspect systemd units
systemctl status inputplumber.service thorch-direct-input.service thorch-inputd.service

# See which input nodes thorch-inputd has open
journalctl -u thorch-inputd.service -b --no-pager

# Verify raw gamepad node permissions (should be root:input in Direct Mode, 0000 in InputPlumber Mode)
ls -la /dev/input/event* /dev/input/js*
```

</details>
