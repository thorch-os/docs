---
title: Steam, FEX, Heroic & Waydroid
description: Run Steam Deck Gaming Mode at 1080p120, Community ARM64 Proton, Heroic Games Launcher, and optional Waydroid Android apps on Thorch.
---

Thorch integrates a full ARM64 PC gaming stack built around patched **`thorch-mesa`** (`26.3.1`, Freedreno/Turnip with Adreno A740 `ir3` and `vkd3d-proton` optimizations), **`thorch-gamescope`** (`3.16.31`), **`thorch-fex`** (`2610.20261012` with SquashFS RootFS), and **`thorch-mangohud`** (`0.8.4`).

## Steam & Steam Deck Gaming Mode

### First-Launch Bootstrap

Thorch does not bake proprietary Steam or FEX rootfs payloads into release images. Instead, tapping **Steam** on your desktop (or running `thorch-setup-steam-arm64` / `thorch-install-gaming-stack` via **Thorch Tools**) automatically bootstraps:

1. The **ARM64 Steam client** (`thorch-install-steam-arm64`)
2. The **SquashFS FEX RootFS** (`thorch-install-fex`) for transparent x86/x86-64 emulation
3. **Community ARM64 Proton** builds (`thorch-install-proton-community` — `armada-proton`, `GE-Proton`, and `proton-cachyos`)

### Nested Dual-Screen Gaming Mode

Once bootstrapped, launching Steam starts **Steam Deck Gaming Mode** inside a nested `gamescope` session at **1080p120** on the top OLED panel (`DSI-2`) while keeping the bottom display (`DSI-1`) active for the **Thorch Bottom Shell / Deck**, Vitals monitoring, or companion apps.

- Controller mode automatically switches to **Gamepad Mode** (`deck-uhid`).
- Pressing `Back` or `Home + A` opens Steam's Quick Access Menu (`...`), while the **AYN button (`KEY_F24`)** stays dedicated to the Thorch Bottom Shell.
- External microSD cards auto-mount for Steam libraries via `thorch-sdcard-mount` (`99-thorch-sdcard-automount.rules`).

If you ever need to re-verify or repair a Steam/FEX setup:

```bash
thorch-repair-steam-arm64
```

## Heroic Games Launcher

**Heroic Games Launcher** (for Epic Games, GOG, and Amazon Prime Gaming libraries) also ships with first-tap bootstrap support (`thorch-install-heroic-arm64` / `thorch-start-heroic`). Tap **Heroic** from the Application Menu to install and launch it automatically.

## Shader Cache Persistence

By default, Thorch mounts an optional `512 MiB` `tmpfs` for user `~/.cache` to reduce flash wear, while explicitly persisting the **Mesa shader cache** under `~/.local/share/mesa_shader_cache` so compiled Vulkan/Turnip shaders survive reboots.

## Performance Overlay (**MangoHud**)

`thorch-mangohud` (`0.8.4`) ships pre-configured for SM8550 metrics (FPS, frametimes, CPU/GPU load, temperature, and battery power). Enable it per game in Steam Launch Options:

```bash
mangohud %command%
```

## Optional: Waydroid (Android Container)

The kernel includes **BinderFS** support and Thorch publishes an optional `thorch-waydroid-installer` package in `[thorch-shared]` (not installed in the base image by default to keep images lean).

To install and initialize Waydroid:

```bash
sudo pacman -S thorch-waydroid-installer
thorch-install-waydroid
```

After initialization, launch Waydroid with `thorch-start-waydroid` or from the Application Menu.
