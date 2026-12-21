---
title: Joystick RGB & Effects
description: Configure the AYN Thor's 8-zone joystick RGB rings with battery indicators, static colors, gradients, and low-CPU animated effects.
---

The AYN Thor has **8 individually addressable RGB LED zones** — four around the left thumbstick (`l1`–`l4`) and four around the right thumbstick (`r1`–`r4`). Thorch supports battery-status lighting, solid colors, theme accent sync, 8-zone gradients, and low-CPU animated effects.

## RGB Modes

| Mode | What It Does | Background Service |
| --- | --- | --- |
| **Battery** *(default)* | Shows charge status (amber while charging, green/yellow/orange/red by battery level) | `thorch-rgb-battery.service` (polls every 15s) |
| **Static** | Applies a single solid RGB color to all 8 zones, or syncs to your desktop theme accent | None (applies once and exits) |
| **Gradient** | Applies a 4-stop linear gradient from color 1 to color 2 across both 4-zone stick rings | None (applies once and exits) |
| **Effect** | Runs a smooth, low-CPU animation (`breathing`, `rainbow`, `wave`, or `spiral`) | `thorch-rgb-effect.service` |
| **Off** | Turns all 8 zones completely off to save battery and keep dark rooms glare-free | None |

## Quick Toggles & Desktop Controls

- **Bottom Deck & Quick Settings**: Tap the **Stick LED** tile on the Bottom Deck (or the Plasma quicksetting) to turn the LEDs off and back on. Thorch remembers your previous mode — including **Gradient** and **Effect** — and restores it automatically.
- **Thorch Hardware Settings**: Adjust **Battery**, **Static** color, **Off**, and overall **Brightness** (`0`–`255`) from **Thorch Tools** or **System Settings → Thorch Hardware**.
- **Sync with Theme Accent**: Tap **Sync LEDs** in **Thorch Tools → Overview** (or run `thorch-themectl sync-rgb`) to match your thumbstick rings to your active desktop accent color.
- **Hardware Shortcut**: Hold **Start + Volume Up / Down** anytime to toggle the joystick LEDs between `Battery` and `Off`.

:::tip[Configuring Gradients & Animated Effects]
**Battery**, **Static**, **Off**, and **Brightness** can be changed in the UI right away. To set custom **8-zone gradients** or **animated effects**, use `thorch-hardwarectl` in the terminal (or edit `/etc/thorch/hardware.conf`) — once set, your mode persists across reboots, sleep/wake, and Bottom Deck toggles.
:::

## 8-Zone Linear Gradients

Set a smooth gradient across both 4-zone stick rings from a start color (`R1 G1 B1`) to an end color (`R2 G2 B2`, each `0`–`255`):

```bash
# Cyan to Hot Pink
sudo thorch-hardwarectl set rgb-gradient 0 128 255 255 0 128

# Teal to Red
sudo thorch-hardwarectl set rgb-gradient 0 255 180 255 0 0

# Sunset Orange to Purple
sudo thorch-hardwarectl set rgb-gradient 255 96 0 140 0 255
```

Gradient mode writes the 8 zones once and exits immediately with zero background CPU usage.

## Low-CPU Animated Effects

Pick an effect and an optional speed from **`1`** *(slowest)* to **`10`** *(fastest, default `5`)*:

```bash
sudo thorch-hardwarectl set rgb-effect breathing 5
sudo thorch-hardwarectl set rgb-effect rainbow 6
sudo thorch-hardwarectl set rgb-effect wave 6
sudo thorch-hardwarectl set rgb-effect spiral 6
```

If you omit the speed argument, Thorch keeps your previously configured speed:

```bash
sudo thorch-hardwarectl set rgb-effect rainbow
```

| Effect | Description | Colors Used |
| --- | --- | --- |
| **`breathing`** *(default)* | Gentle full-ring pulse across all 8 zones | Start color (`THORCH_RGB_STATIC_*`) |
| **`rainbow`** | Smooth full-spectrum hue rotation across all 8 zones | Automatic full HSV spectrum |
| **`wave`** | Sinusoidal color wave sweeping across zones `l1`–`l4` and `r1`–`r4` | Blends start color ↔ end color *(modulates brightness if both colors match)* |
| **`spiral`** | Counter-rotating ring animation around the left and right sticks | Blends start color ↔ end color *(modulates brightness if both colors match)* |

### Adjusting Brightness & Customizing Effect Colors

Brightness (`0`–`255`) applies across every mode and preserves your active gradient or effect:

```bash
sudo thorch-hardwarectl set rgb-brightness 180   # Dim for dark rooms
sudo thorch-hardwarectl set rgb-brightness 0     # Darken LEDs without changing mode
sudo thorch-hardwarectl set rgb-brightness 255   # Full brightness
```

`breathing` uses your primary color (`THORCH_RGB_STATIC_*`), while `wave` and `spiral` blend between your primary color and gradient end color (`THORCH_RGB_GRADIENT_*2`). The quickest way to set both endpoints before starting `wave` or `spiral` is to set a gradient first:

```bash
sudo thorch-hardwarectl set rgb-gradient 0 128 255 255 0 128
sudo thorch-hardwarectl set rgb-effect spiral 6
```

### Battery, CPU & Sleep Efficiency

The effect runner is built to stay lightweight on a handheld:

- Runs as a single persistent Python process (`thorch-rgb-effect.service`) with pre-opened sysfs descriptors (`os.pwrite`), zero subprocess forks per frame, and skipped writes for unchanged zones.
- Uses **< 1% of a single core** at the default 15 Hz frame rate (and drops to **0% CPU / 0 I2C writes** when brightness is `0`).
- Freezes cleanly with userspace during **`s2idle` sleep** (while the kernel powers down the HTR3212 LED controllers and shared rail) and resumes animating automatically on wake.
- Shuts all 8 LEDs off cleanly during poweroff via `thorch-rgb-poweroff.service`.

## Persistent vs Temporary CLI Controls

- **`thorch-hardwarectl`** saves your changes to `/etc/thorch/hardware.conf` and applies them immediately (recommended for normal use):
  ```bash
  thorch-hardwarectl status
  sudo thorch-hardwarectl set rgb-mode effect          # off | battery | static | gradient | effect
  sudo thorch-hardwarectl set rgb-brightness 200       # 0..255
  sudo thorch-hardwarectl set rgb-color 0 128 255      # R G B (switches to static)
  sudo thorch-hardwarectl set rgb-gradient 0 128 255 255 0 128
  sudo thorch-hardwarectl set rgb-effect rainbow 6     # breathing | rainbow | wave | spiral [1..10]
  ```
- **`thorch-rgb`** talks directly to the LED sysfs backend for status checks or temporary one-off tests without modifying `/etc/thorch/hardware.conf`:
  ```bash
  thorch-rgb status                                    # Shows config, backend, and per-zone sysfs values
  sudo thorch-rgb set 255 128 0                        # Temporary solid color
  sudo thorch-rgb gradient 0 90 255 255 0 0            # Temporary gradient
  sudo thorch-rgb apply-config                         # Re-apply whatever is saved in hardware.conf
  sudo thorch-rgb off                                  # Temporarily turn LEDs off
  ```

## Configuration Reference (`/etc/thorch/hardware.conf`)

All persistent RGB preferences live in `/etc/thorch/hardware.conf`. You can also tune the animation frame rate (`THORCH_RGB_EFFECT_FPS`) or battery poll interval directly in this file.

| Key | Valid Values | Default | Notes |
| --- | --- | --- | --- |
| `THORCH_RGB_MODE` | `battery`, `static`, `gradient`, `effect`, `off` | `battery` | Active LED mode |
| `THORCH_RGB_BRIGHTNESS` | `0`–`255` | `255` | Global brightness scaling (`0` pauses effect I2C writes) |
| `THORCH_RGB_STATIC_R` / `_G` / `_B` | `0`–`255` | `0`, `128`, `255` | Static color, gradient start color, and effect primary color |
| `THORCH_RGB_GRADIENT_R2` / `_G2` / `_B2` | `0`–`255` | `255`, `0`, `128` | Gradient end color and secondary color for `wave`/`spiral` |
| `THORCH_RGB_EFFECT` | `breathing`, `rainbow`, `wave`, `spiral` | `breathing` | Active animation when `THORCH_RGB_MODE=effect` |
| `THORCH_RGB_EFFECT_SPEED` | `1`–`10` | `5` | Animation speed |
| `THORCH_RGB_EFFECT_FPS` | `1`–`30` | `15` | Animation frame rate in Hz |
| `THORCH_RGB_POLL_SECONDS` | `1`–`3600` | `15` | Update interval in seconds for `battery` mode |

If an out-of-range or malformed value is ever entered manually in `/etc/thorch/hardware.conf`, both `thorch-hardwarectl` and `thorch-rgb` safely fall back to defaults instead of locking out LED controls or shutdown.

<details>
<summary>Under the hood: sysfs layout, systemd services & diagnostics</summary>

On the AYN Thor kernel (`leds-htr3212` + `leds-group-multicolor`), the 8 stick zones are exposed under `/sys/class/leds/rgb:l1` through `rgb:l4` and `rgb:r1` through `rgb:r4` (with automatic fallback to raw `[lr]:[rgb][1..4]` channels if multicolor grouping is unavailable).

Systemd units managing RGB state:
- **`thorch-rgb.service`**: One-shot boot service that runs `thorch-rgb apply-config`.
- **`thorch-rgb-battery.service`**: Background battery indicator loop (only starts when `THORCH_RGB_MODE=battery`).
- **`thorch-rgb-effect.service`**: Background effect runner (`thorch-rgb effect --loop`, only starts when `THORCH_RGB_MODE=effect`; conflicts with `thorch-rgb-battery.service`).
- **`thorch-rgb-poweroff.service`**: Runs `thorch-rgb poweroff` on shutdown after stopping active RGB services so the stick LEDs turn off cleanly.

Useful diagnostic commands:

```bash
thorch-rgb status
thorch-hardwarectl status-json
systemctl status thorch-rgb.service thorch-rgb-battery.service thorch-rgb-effect.service
```

</details>
