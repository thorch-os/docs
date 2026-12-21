---
title: What is Thorch?
description: A plain-English introduction to Thorch, how it works on the AYN Thor, and how to choose between microSD and internal storage.
---

**Thorch** is a community Linux distribution built specifically for the **AYN Thor**. It turns the Thor into a dual-screen Linux handheld and pocket laptop, giving you both a full desktop environment (**KDE Plasma**) and a console-style **Steam Deck Gaming Mode**.

Under the hood, Thorch is based on **Arch Linux ARM**, builds on **ROCKNIX** hardware support for the Thor's Snapdragon 8 Gen 2 (QCS8550) chip, and boots directly with **OpenABL**. For PC games, it uses **FEX**, **Proton**, **Gamescope**, and **Turnip** Vulkan drivers so you can run your Steam and Heroic libraries right on ARM64.

![Thorch Tools showing theme selection, system info, and performance profiles](../../../assets/screenshots/thorch-tools.png)

## What You Get Out of the Box

- **Built for both screens**: Use the 1080p 120Hz OLED top screen for apps and games, and the bottom touchscreen as a dedicated **Bottom Deck** (brightness, volume, quick toggles, app launcher, and a split keyboard + trackpad laptop mode).
- **One-tap gaming setup**: Tapping **Steam** or **Heroic** automatically downloads and configures everything needed to play PC games — no manual Linux tinkering required.
- **Desktop apps with Bazaar**: Browse and install thousands of Linux apps (browsers, emulators, Discord, productivity tools) from Flathub through the built-in **Bazaar** app store.
- **Tuned for the Thor**: Working sleep/wake with the clamshell lid, quiet smart fan curves, tuned speakers, haptic feedback, joystick RGB lighting, and unified **Slate Dark**, **Paper Light**, and **OLED Black** themes.
- **Safe updates**: System updates happen inside **Thorch Tools**, with automatic snapshots beforehand so you can roll back if an update ever misbehaves — without losing your games, saves, or files.

## MicroSD vs. Internal Storage: Where Should I Start?

Always start with a **microSD card** first. Both options require flashing **[OpenABL](/getting-started/openabl/)** once so your Thor can boot Linux, and booting from microSD keeps your Android OS and internal storage partitions completely untouched.

| Option | Best For | Speed | Keeps Android? |
| --- | --- | --- | --- |
| **MicroSD Card** | Trying Thorch safely, keeping Android storage untouched, or keeping a recovery card | Good (fast A2 / UHS-I card recommended) | Yes — Android partitions untouched *(OpenABL required once)* |
| **Internal Storage (UFS)** | Daily driving Thorch, faster boot/app loads, and freeing up the SD slot for games | Fastest | Yes — dual-boots alongside Android |

Once you're booted from microSD and happy with how it runs, you can move Thorch to internal storage anytime right from **Thorch Tools**.

## Need Help or Want to Follow Development?

Thorch is actively evolving, and the fastest place to get help, share game settings, or ask questions is the **[Thorch Discord](https://discord.gg/vbmkGaCxdC)**.

- **Community & Support**: [Join Thorch Discord](https://discord.gg/vbmkGaCxdC)
- **Downloads & Source Code**: [GitHub (`thorch-os/thorch`)](https://github.com/thorch-os/thorch)

:::note[Unofficial Community Project]
Thorch is an unofficial open-source project and is not affiliated with or endorsed by AYN Technologies, Valve, Arch Linux ARM, ROCKNIX, or KDE.
:::
