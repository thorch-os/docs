---
title: Steam, Games & Apps
description: Play PC games on your AYN Thor with Steam Deck Gaming Mode, FEX, Proton, Turnip, Heroic Games Launcher, MangoHud, and optional Waydroid.
---

Thorch is built to make PC gaming on ARM64 as close to plug-and-play as possible. Behind the scenes it combines **FEX** (to run x86/x64 PC games on ARM), **Proton** (for Windows compatibility), **Turnip** (open-source Vulkan graphics for the Adreno 740 GPU), and **Gamescope** (for console-style 1080p 120Hz Steam Deck Gaming Mode).

![Steam Deck Gaming Mode running on the top AYN Thor screen with the Thorch Bottom Deck controls on the bottom screen](../../../assets/screenshots/steam-gaming-mode.png)

## Setting Up Steam

To keep the initial download small and clean, Thorch sets up Steam the first time you tap it:

1. Make sure you're connected to **Wi-Fi**.
2. Tap **Steam** from the Application Menu (or open **Thorch Tools → Apps & Gaming**).
3. **Wait a few minutes on first launch** while Thorch automatically downloads and sets up:
   - The Steam client
   - The **FEX** compatibility layer
   - Community ARM64 **Proton** builds (**Armada Proton**, **GE-Proton**, and **Proton CachyOS**)
4. Once setup finishes, Steam opens in **1080p 120Hz Steam Deck Gaming Mode** on the top OLED screen while your bottom touchscreen stays live with the **Bottom Deck** for temps, brightness, fan control, or companion apps!

:::tip[Tips for Steam Gaming Mode]
- **Controls switch automatically** to Steam Deck Gamepad Mode when Steam Gaming Mode launches.
- Press **Back** or **Home + A** to open Steam's **`...` Quick Access Menu** — the **AYN button** stays dedicated to the Thorch Bottom Deck.
- **Adding a microSD card for games**: Insert a formatted microSD card and Thorch auto-mounts it so you can add it as a Steam Library folder under **Steam → Settings → Storage**.
:::

## Playing Epic, GOG & Amazon Games (Heroic)

**Heroic Games Launcher** works the same way — just tap **Heroic** in the Application Menu on first use and Thorch will download and configure it automatically so you can sign in to Epic Games, GOG, and Amazon Prime Gaming.

## Showing FPS & Temps in Games (MangoHud)

Thorch includes **MangoHud** pre-configured for the AYN Thor (FPS, frametimes, CPU/GPU load, temperature, and battery draw).

To enable the overlay for a Steam game:
1. Open the game's **Properties → General → Launch Options**.
2. Enter:
   ```text
   mangohud %command%
   ```

## Common Gaming Issues & Fixes

### Steam got stuck or failed during first-time setup
If Wi-Fi dropped halfway through the initial download, open **Thorch Tools → Apps & Gaming** and run **Repair Steam** (or run `thorch-repair-steam-arm64` in a terminal) — it checks and finishes any incomplete Steam, FEX, or Proton files without wiping your downloaded games.

### A Windows game crashes or won't launch
Compatibility varies across Proton builds on ARM64. In Steam:
1. Open the game's **Properties → Compatibility**.
2. Check **Force the use of a specific Steam Play compatibility tool**.
3. Try switching between **Armada Proton**, **GE-Proton**, and **Proton CachyOS**.
4. You can also ask in the **[Thorch Discord](https://discord.gg/vbmkGaCxdC)** to see which Proton build and settings work best for a specific game!

### Brief stuttering the first time you play a game
That's normal! The **Turnip** graphics driver compiles Vulkan shaders the first time new effects appear. Thorch keeps your shader cache permanently across reboots, so gameplay gets smoother quickly and stays smooth on future launches.

### Controller isn't responding inside a desktop-launched game
Click **R3** (or **Guide + R3**) to toggle out of Desktop Mouse Mode into **Gamepad Mode**.

## Optional: Android Apps Inside Linux (Waydroid)

If you want to run Android apps directly inside Thorch without rebooting back into Android, you can install the optional **Waydroid** helper from a terminal:

```bash
sudo pacman -S thorch-waydroid-installer
thorch-install-waydroid
```

Once initialized, launch Waydroid from the Application Menu (or run `thorch-start-waydroid`).
