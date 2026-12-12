---
title: Dual Displays, Deck & Themes
description: Master the AYN Thor's top OLED panel, Bottom Shell / Deck, Laptop Mode, virtual keyboard, and unified theme system.
---

Thorch runs **KDE Plasma 6** with a patched `thorch-kwin` (`6.8.4`) built specifically for the AYN Thor's stacked dual-display layout.

## Display Topology

- **Top Panel (`DSI-2`)**: 1080p OLED supporting **120 Hz** and **60 Hz** modes (toggleable directly from the Bottom Deck) with `armada,dpu-8bpc-dither` and the `icna3520.oled.lua` color profile.
- **Bottom Panel (`DSI-1`)**: 1240×1080 touchscreen with `pocknix,brightness-gamma-milli = <2700>` gamma matching and dynamic `WL_OUTPUT` touch routing in `thorch-kwin` so touches always map cleanly to the bottom panel even across display hotplugs or toggles.

## Thorch Bottom Shell / Deck (`thorch-bottom-shell`)

The native **Thorch Bottom Shell / Deck** anchors on `DSI-1` as an always-accessible handheld control center and companion workspace:

- **Quick Controls**: Top and bottom brightness capsules, system volume slider, and paginated 3×3 quick toggles (including 120 Hz ↔ 60 Hz refresh rate, Wi-Fi, Bluetooth, RGB, and screen controls).
- **Keyboard / Laptop Mode Tab**: Turns the bottom screen into a reversible multi-touch **QWERTY / Symbols / Nav keyboard** paired with a **glass trackpad and mouse buttons** exposed via `/dev/uinput` with LRA haptic click and scroll-detent feedback.
- **Apps, Windows, Vitals & System Tabs**: Launch apps, move or swap windows between `DSI-2` and `DSI-1`, monitor real-time CPU/GPU/thermal/battery vitals, and adjust system settings without leaving your active top-screen app.

Press the **AYN button (`KEY_F24`)** at any time to toggle the Bottom-Screen Control Center.

## On-Screen Keyboard (`thorch-plasma-keyboard`)

`thorch-plasma-keyboard` (`6.8.4`) is pinned to `DSI-1` by default and includes:

- **9-Key Thorch Utility Row**: `123`, `Ctrl`, `Alt`, `Space`, `Nav↔ABC`, `Swap Screen`, `Settings`, `Hide`, and `Enter`.
- **Sticky Modifier Chords**: Tap `Ctrl` or `Alt` to send desktop and terminal shortcuts easily without holding two keys at once.
- **Haptics & Theme Sync**: Native `pm8550b_hv_haptics` key-tap vibration (configurable as Light / Medium / Strong or disabled in **Keyboard Settings** / `kcm_plasmakeyboard`) and automatic palette adaptation.

## Controlling Screens from the CLI (`thorch-screenctl`)

Use `thorch-screenctl` to inspect or script panel states and keyboard routing:

```bash
thorch-screenctl status                 # Inspect DSI-2, DSI-1, external DP-1, and vkbd state
thorch-screenctl top on|off|toggle      # Control upper OLED panel (DSI-2)
thorch-screenctl bottom on|off|toggle   # Disables/enables DSI-1 panel + bottom_touchscreen
thorch-screenctl docked on|off|auto     # Promote external DP/HDMI, sleep internal panels
thorch-screenctl keyboard top|bottom|auto
```

To launch an application directly onto the bottom display:

```bash
thorch-run-bottom <command> [args...]
```

Pre-configured global shortcuts (`thorch-action-{move-top,move-bottom,swap-window,toggle-bottom-screen}.desktop`) are stored in `kglobalshortcutsrc` and can be customized in **System Settings → Shortcuts**.

## Themes & Dynamic Accents (`thorch-themectl`)

Thorch ships a unified three-theme system that keeps Plasma, GTK3/GTK4, `xdg-desktop-portal`, the Bottom Shell, Thorch Tools, Firstboot, Plasma Keyboard, accent-matched Thorch Flame wallpapers, and joystick RGB LEDs in sync:

| Theme ID | Name | Default Accent |
| --- | --- | --- |
| `slate-dark` | Thorch Slate Dark | Cobalt (`#4C82FB`) |
| `paper-light` | Thorch Paper Light | Cobalt (`#4C82FB`) |
| `oled-black` | Thorch OLED | Aurora (`#12B59A`) |

Curated accents include **Aurora** (`#12B59A`), **Cobalt** (`#4C82FB`), **Iris** (`#8B6CF6`), **Crimson** (`#E54D6E`), **Ember** (`#E07838`), and **Frost** (`#7E90A8`), or you can supply any custom `#RRGGBB` hex value:

```bash
thorch-themectl status-json
thorch-themectl set-theme slate-dark
thorch-themectl set-theme oled-black --reset-accent
thorch-themectl set-accent "#12B59A"
thorch-themectl sync-rgb
```

## Installing Desktop Apps (**Bazaar**)

**Bazaar** is pre-installed with **Flathub** already configured so you can browse, install, and update Flatpak applications graphically. System Flatpaks live on the dedicated `@var-lib-flatpak` Btrfs subvolume so OS rollbacks preserve your installed apps.
