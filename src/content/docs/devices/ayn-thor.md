---
title: AYN Thor (SM8550)
description: Hardware specifications, device tree configuration, and Linux subsystem status for the AYN Thor on Thorch.
---

The **AYN Thor** is currently the primary target device for Thorch. It is a dual-screen clamshell handheld powered by the **Qualcomm QCS8550 / SM8550** (Snapdragon 8 Gen 2 class) SoC with an Adreno A740 GPU.

## Platform Summary

| Specification | Detail |
| --- | --- |
| **SoC / Architecture** | Qualcomm QCS8550 / SM8550 (`aarch64`) |
| **Device Tree** | `/dtbs/qcs8550-ayn-thor.dtb` |
| **Kernel** | `linux-thorch` (`7.3.5`, ROCKNIX SM8550 patches + Thorch DTS/kernel patches) |
| **Bootloader** | OpenABL `v1.3` (direct EFI-stub BLS boot) |
| **Top Display (`DSI-2`)** | 1080p OLED, 120 Hz / 60 Hz toggleable (`icna3520.oled.lua`, `armada,dpu-8bpc-dither`) |
| **Bottom Display (`DSI-1`)** | 1240×1080 touchscreen (`pocknix,brightness-gamma-milli = <2700>`) |
| **GPU & Graphics** | Adreno A740 — `thorch-mesa` (`26.3.1`, Freedreno / Turnip Vulkan) |
| **Controller MCU** | `rsinput` (`axis-range = <1024>`) managed by `thorch-inputplumber` (`0.86.0`) |
| **Haptics** | Qualcomm `pm8550b_hv_haptics` (`qcom-hv-haptics`, 1300 mV LRA with closed-loop braking) |
| **Wireless** | Qualcomm WCN7850 (`ath12k` Wi-Fi + Bluetooth RFCOMM) |

## Subsystem Enablement Status

| Subsystem | Status | Notes |
| --- | --- | --- |
| **Top OLED (`DSI-2`)** | <span class="thorch-badge thorch-badge--ok">Working</span> | 1080p at 120 Hz / 60 Hz, DPU 8bpc dithering, per-panel brightness |
| **Bottom Touchscreen (`DSI-1`)** | <span class="thorch-badge thorch-badge--ok">Working</span> | Gamma-matched (`2700`), dynamic `WL_OUTPUT` KWin touch routing, independent toggle |
| **External Display (DP / HDMI)** | <span class="thorch-badge thorch-badge--ok">Working</span> | Managed via `thorch-screenctl docked auto` (promotes `DP-1`, sleeps internal panels) |
| **GPU (OpenGL / Vulkan)** | <span class="thorch-badge thorch-badge--ok">Working</span> | Patched Turnip / Freedreno (`thorch-mesa 26.3.1`) with A740 `ir3` / `vkd3d-proton` tuning |
| **Gamepad & Desktop Mouse** | <span class="thorch-badge thorch-badge--ok">Working</span> | `thorch-inputplumber` + `thorch-magnetic-mouse` + `thorch-gamepad-calibration` |
| **Hardware Hotkeys** | <span class="thorch-badge thorch-badge--ok">Working</span> | `thorch-inputd` modifier chords; ungrabbed normal Volume Up/Down for native Plasma OSD |
| **Internal Speakers & EQ** | <span class="thorch-badge thorch-badge--ok">Working</span> | WirePlumber 0.5 Smart Filter (`91-thorch-speaker-eq.conf`) with seamless BT/USB switching |
| **Wi-Fi & Bluetooth** | <span class="thorch-badge thorch-badge--ok">Working</span> | `ath12k` WCN7850 + zstd-compressed firmware + Bluetooth RFCOMM + auto regdomain |
| **MicroSD Slot** | <span class="thorch-badge thorch-badge--ok">Working</span> | UHS-I SDR104 enabled; auto-mounted for Steam libraries via `thorch-sdcard-mount` |
| **Fan Control & Thermals** | <span class="thorch-badge thorch-badge--ok">Working</span> | `thorch-fancontrol` (3 °C hysteresis, 5 V rail idle shutoff, sleep-charging PWM) |
| **LRA Haptics** | <span class="thorch-badge thorch-badge--ok">Working</span> | Exposed at `/dev/input/thorch-haptics` for UI, keyboard, trackpad, and mouse clicks |
| **Joystick RGB LEDs** | <span class="thorch-badge thorch-badge--ok">Working</span> | `thorch-rgb` (`off` / `battery` / `static`), synced with `thorch-themectl` accents |
| **Hall Lid Sensor & Suspend** | <span class="thorch-badge thorch-badge--ok">Working</span> | `s2idle` with `cpuidle/state1` and `usb_role` sleep hooks + Hall lid wake gating |
| **USB Networking (CDC-NCM)** | <span class="thorch-badge thorch-badge--ok">Working</span> | `10.66.0.1` gadget network via `thorch-usb-gadget` / `thorch-usb-network` |
| **Kernel Scheduler (`sched_ext`)** | <span class="thorch-badge thorch-badge--ok">Working</span> | `scx_lavd` toggleable in Hardware Settings (`thorch-hardwarectl set scheduler`) |

## Packaging Scopes

In Thorch's OTA repository layout (`https://repo.thorch.org`), AYN Thor hardware-specific packages live in `[thorch-sm8550]`:

- `linux-thorch`
- `thorch-openabl`
- `thorch-firmware-sm8550`
- `thorch-bsp`
- `thorch-mesa`
- `thorch-gamescope`

All desktop, installer, input, updater, and gaming helper packages are architecture-shared across future `aarch64` SoCs under `[thorch-shared]`.
