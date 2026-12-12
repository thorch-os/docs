---
title: Dual Screens, Deck & Themes
description: Get the most out of the AYN Thor's two screens, Bottom Deck control center, Laptop Mode keyboard & trackpad, themes, and Bazaar app store.
---

Thorch runs **KDE Plasma** customized for the AYN Thor's clamshell layout — your 1080p 120Hz OLED top screen is your main display for apps and games, while the bottom touchscreen acts as a dedicated **Bottom Deck** control center, window switcher, and touch keyboard/trackpad.

![Thorch OLED Black theme on the top screen with the Bottom Deck control center on the bottom screen](../../../assets/screenshots/desktop-oled-black.png)

## The Bottom Deck

Press the **AYN button** anytime to open or hide the **Bottom Deck** on the lower screen. Along the bottom navigation bar you have quick tabs for everything you do regularly:

- **Deck**: Separate brightness sliders for the top and bottom screens, a volume slider, quick toggles (Wi-Fi, Bluetooth, Mouse/Gamepad mode, 120 Hz / 60 Hz refresh rate, Keyboard, Performance profile, Fan, Caffeine, Theme, and Stick LEDs), and one-tap window buttons (**Swap**, **Left**, **Right**, **Max**, **Close**).
- **Trackpad & Keyboard (Laptop Mode)**: Turn the bottom screen into a full glass multi-touch trackpad, a full keyboard, or a **Split mode** with both keyboard and trackpad together — great for browsing, chatting, or quick desktop work on the couch.
- **Apps & Windows**: Launch apps or move/swap open windows between the top and bottom displays with a tap.
- **Vitals**: Live CPU, GPU, temperature, fan, battery, memory, and network monitoring right below your game.
- **System**: Quick theme switching, keyboard/trackpad feel, and haptic settings.

![Thorch Laptop Mode showing a split touch keyboard and multi-touch trackpad on the bottom display](../../../assets/screenshots/laptop-mode-split.png)

## On-Screen Keyboard

Whenever you tap a text box (or tap **Keyboard** on the Bottom Deck), the on-screen keyboard opens on the bottom display so it doesn't cover whatever you're typing into on top.

- Includes a handy bottom utility row with **`Ctrl`**, **`Alt`**, **arrow/navigation keys (`Nav`)**, **Swap Screen**, **Settings**, and **Hide**.
- **`Ctrl` and `Alt` are sticky**: tap `Ctrl` once, then tap `C` or `V` to copy/paste without trying to hold two keys on a touchscreen.
- **Key-tap vibration**: Adjust intensity (*Light / Medium / Strong*) or turn it off in **System Settings → Virtual Keyboard**.

![Typing in a terminal on the top screen with the Thorch on-screen keyboard on the bottom screen](../../../assets/screenshots/terminal-keyboard.png)

## Themes, Accents & Wallpapers

Thorch includes three unified looks — **Slate Dark**, **Paper Light**, and **OLED Black** — plus six curated accent colors (**Aurora**, **Cobalt**, **Iris**, **Crimson**, **Ember**, **Frost**) or any custom hex color you like.

Change them anytime from **Thorch Tools → Overview** or the Bottom Deck **Theme** tile. Everything updates together automatically: KDE Plasma, Flatpak/GTK apps, the Bottom Deck, the on-screen keyboard, the matching flame wallpaper, and (if you tap **Sync LEDs**) your joystick RGB lights.

## Installing Apps With Bazaar

Open **Bazaar** from the Application Menu to browse and install desktop apps from **Flathub** — browsers, Discord, emulators, media players, code editors, and more. Apps installed through Bazaar are kept separate from core system files, so system updates and rollbacks never wipe your installed apps.

## Plugging Into a TV or Monitor (Docked Mode)

Connect an external monitor or TV over USB-C DisplayPort / HDMI and switch to docked display mode to sleep the handheld's built-in screens and drive the external screen cleanly.

## Common Questions & Quick Fixes

- **An app opened on the wrong screen**: Tap **Swap** on the Bottom Deck (or press **Select + Y** to swap screens, **Select + D-Pad Up/Down** to send the active window top or bottom).
- **Want to save battery while watching a video or playing a game?** Turn off the bottom screen (and its touch panel) via the Bottom Deck or `thorch-screenctl bottom toggle`.
- **Keyboard popped up on the top screen instead of the bottom**: Run `thorch-screenctl keyboard bottom` (or check the **Swap Screen** arrow button on the keyboard's utility row).

<details>
<summary>Prefer the terminal? (Display & theme commands)</summary>

```bash
# Control displays and keyboard screen
thorch-screenctl status
thorch-screenctl top on|off|toggle
thorch-screenctl bottom on|off|toggle
thorch-screenctl docked on|off|auto
thorch-screenctl keyboard top|bottom|auto

# Launch an app directly on the bottom screen
thorch-run-bottom <command> [args...]

# Switch themes or accent colors
thorch-themectl set-theme slate-dark          # slate-dark | paper-light | oled-black
thorch-themectl set-accent "#12B59A"
thorch-themectl sync-rgb
```

</details>
