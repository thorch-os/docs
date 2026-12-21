---
title: AYN Thor Status
description: Hardware feature support overview for the AYN Thor on Thorch.
---

The **AYN Thor** (Snapdragon 8 Gen 2 / QCS8550, Adreno 740 GPU) is Thorch's primary supported handheld. Here's what works right now:

## Feature Support Overview

| Hardware Feature | Status | Details |
| --- | --- | --- |
| **Top 1080p OLED Screen** | <span class="thorch-badge thorch-badge--ok">Working</span> | 120 Hz and 60 Hz toggleable from the Bottom Deck, per-screen brightness |
| **Bottom Touchscreen** | <span class="thorch-badge thorch-badge--ok">Working</span> | Full multi-touch, color-matched brightness, can be toggled off to save battery |
| **External Display (USB-C / HDMI)** | <span class="thorch-badge thorch-badge--ok">Working</span> | Docked mode sleeps internal screens and drives external monitors or TVs |
| **GPU & Vulkan Gaming** | <span class="thorch-badge thorch-badge--ok">Working</span> | Adreno 740 accelerated via open-source Freedreno & Turnip Vulkan drivers |
| **Built-In Controls & Sticks** | <span class="thorch-badge thorch-badge--ok">Working</span> | ~220 Hz MCU gamepad stream, InputPlumber Desktop Mouse + Steam Deck Gamepad Mode, opt-in low-latency Direct Controller Mode, and stick/trigger calibration ([Input guide](/guides/input-modes/)) |
| **Speakers, USB-C & Bluetooth Audio** | <span class="thorch-badge thorch-badge--ok">Working</span> | Custom-tuned internal speakers with automatic Bluetooth/USB headphone switching |
| **Wi-Fi & Bluetooth** | <span class="thorch-badge thorch-badge--ok">Working</span> | Fast Wi-Fi + Bluetooth controllers/audio (region auto-configured from timezone) |
| **MicroSD Card Slot** | <span class="thorch-badge thorch-badge--ok">Working</span> | High-speed UHS-I (SDR104); auto-mounts for Steam game libraries |
| **Cooling Fan** | <span class="thorch-badge thorch-badge--ok">Working</span> | Quiet/Moderate/Aggressive curves, silent idle shutoff, safe sleep-charging cooling |
| **Haptics / Vibration** | <span class="thorch-badge thorch-badge--ok">Working</span> | Crisp haptic feedback for UI clicks, trackpad, mouse snapping, and keyboard taps |
| **Joystick RGB Rings** | <span class="thorch-badge thorch-badge--ok">Working</span> | Battery status, static colors, 8-zone gradients, low-CPU effects (`breathing`, `rainbow`, `wave`, `spiral`), theme accent sync, or off ([RGB guide](/guides/rgb-lighting/)) |
| **Sleep & Clamshell Lid** | <span class="thorch-badge thorch-badge--ok">Working</span> | Suspend/resume with lid wake protection and safe 3% low-battery shutdown |
| **USB Networking (to PC)** | <span class="thorch-badge thorch-badge--ok">Working</span> | Direct USB-C Ethernet at `10.66.0.1` for fast SSH and file transfers |

## Found a Hardware Bug?

Because Thorch is actively developed, hardware quirks can still pop up across device revisions or firmware updates. If something isn't behaving right on your AYN Thor, check [Troubleshooting & FAQ](/system/troubleshooting/) or share a debug report in the **[Thorch Discord](https://discord.gg/vbmkGaCxdC)**!
