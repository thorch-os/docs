---
title: Performance, Battery & Hardware
description: Tune performance profiles, fan curves, haptic feedback, joystick RGB lights, audio, sleep behavior, and USB networking on the AYN Thor.
---

You can adjust performance, cooling, lighting, and haptics anytime from **Thorch Tools**, **System Settings → Thorch Hardware**, or the **Bottom Deck**.

![Thorch Hardware Settings showing Eco, Balanced, Performance, and Max performance profiles](../../../assets/screenshots/hardware-settings.png)

## Performance Profiles

Pick the preset that fits what you're doing — changes apply immediately and persist across reboots:

| Profile | Best For |
| --- | --- |
| **Eco** | Browsing, indie/2D games, maximum battery life, whisper-quiet fan |
| **Balanced** *(default)* | Everyday desktop use and most emulation / light PC games |
| **Performance** | Demanding 3D PC games and heavier emulation |
| **Max** | Maximum unlocked performance when plugged in or benchmarking |

Thorch also includes the **LAVD gaming scheduler**, which helps keep frame pacing smooth and responsive while gaming. You can toggle it on or off in **Thorch Hardware Settings**.

## Fan Control

Choose between **Quiet**, **Moderate** *(default)*, **Aggressive**, or **Custom** fan curves in **Thorch Hardware Settings** or the **Bottom Deck → Fan** tile.

- **Fan stops completely at idle — is that normal?** Yes! Thorch intentionally powers off the fan boost rail when the device is cool and idle to save battery and stay silent, and uses smooth temperature hysteresis so the fan doesn't constantly rev up and down.
- **Charging while asleep**: The fan automatically runs at a gentle low speed if needed while charging in sleep mode to keep the battery cool.

## Haptic Feedback

Thorch uses the AYN Thor's built-in vibration motor for crisp tactile feedback across the UI:

- **Controls, Trackpad & Mouse Clicks**: Toggle on/off or pick **Light / Medium / Strong** in **Thorch Hardware Settings → Haptics** or the Bottom Deck **System** tab.
- **Keyboard Typing Vibration**: Adjust or disable separately in **System Settings → Virtual Keyboard**.

## Joystick RGB Lights

In **Thorch Hardware Settings**, the Bottom Deck **Stick LED** tile, or via `thorch-hardwarectl`, set your 8-zone thumbstick rings to:
- **Battery**: Automatically reflects your battery level and charging status
- **Static**: Any custom RGB color, or synced to your desktop theme accent via **Sync LEDs** in Thorch Tools
- **Gradient**: 4-stop linear gradient across both 4-zone stick rings (`thorch-hardwarectl set rgb-gradient`)
- **Effect**: Low-CPU animated effects — `breathing`, `rainbow`, `wave`, or `spiral` (`thorch-hardwarectl set rgb-effect`)
- **Off**: Saves battery and keeps dark rooms glare-free

Quick shortcut anytime: hold **Start + Volume Up / Down** to cycle RGB between `Battery` and `Off`. See the full [Joystick RGB & Effects guide](/guides/rgb-lighting/) for gradient presets, animation options, and configuration keys.

## Speakers, Headphones & Bluetooth Audio

Thorch applies custom speaker tuning specifically for the AYN Thor's internal speakers so they sound full and clear. Plugging in USB-C headphones or connecting Bluetooth earbuds switches automatically without affecting your external audio.

## Sleep, Lid Sensor & Battery Protection

- **Clamshell Sleep**: Closing the lid puts Thorch to sleep and keeps it from waking up accidentally in a bag or pocket.
- **Low-Battery Safety Shutdown**: Around **3% battery**, Thorch shuts itself down cleanly to prevent sudden power-loss brownouts and protect your files.

## Connecting to a PC Over USB (No Wi-Fi Needed)

If you want fast file transfer or SSH terminal access — especially handy if Wi-Fi is unavailable — just plug a USB-C cable from your AYN Thor into your PC. Thorch creates a direct USB network connection automatically:

- **Device address**: `10.66.0.1`
- **SSH command** *(uses the password you created during first-boot setup)*:
  ```bash
  ssh thorch@10.66.0.1
  ```

<details>
<summary>Prefer the terminal? (Hardware settings CLI)</summary>

```bash
# View current settings
thorch-hardwarectl status

# Switch profiles, scheduler, fan, RGB, or haptics
sudo thorch-hardwarectl set profile balanced         # eco | balanced | performance | max | custom
sudo thorch-hardwarectl set scheduler lavd           # lavd | regular
sudo thorch-hardwarectl set fan-profile moderate     # quiet | moderate | aggressive | custom
sudo thorch-hardwarectl set rgb-mode battery         # off | battery | static | gradient | effect
sudo thorch-hardwarectl set rgb-brightness 180       # 0..255
sudo thorch-hardwarectl set rgb-color 76 130 251     # R G B
sudo thorch-hardwarectl set rgb-gradient 0 128 255 255 0 128  # R1 G1 B1 R2 G2 B2
sudo thorch-hardwarectl set rgb-effect rainbow 6     # breathing | rainbow | wave | spiral [1..10]
sudo thorch-hardwarectl set haptics-clicks on        # on | off
sudo thorch-hardwarectl set haptics-strength medium  # light | medium | strong
```

</details>
