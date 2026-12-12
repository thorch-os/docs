---
title: Overview
description: Architecture, core components, and design philosophy of Thorch for the AYN Thor.
---

**Thorch** is an experimental Arch Linux ARM (`aarch64`) distribution tailored specifically for the **AYN Thor** (Qualcomm QCS8550 / SM8550), built on top of [ROCKNIX](https://rocknix.org/) SM8550 hardware enablement and [OpenABL](https://github.com/OpenHandheldCollective/OpenABL).

Instead of treating the AYN Thor as a single-screen handheld or a generic phone port, Thorch is designed around its dual-screen clamshell ergonomics: a full KDE Plasma 6 desktop and 1080p120 gaming experience on the top OLED panel (`DSI-2`) paired with a dedicated touch-first **Bottom Shell / Deck**, laptop trackpad/keyboard, and window manager controls on the bottom display (`DSI-1`).

## Core Architecture

| Layer | Implementation |
| --- | --- |
| **Bootloader & Boot Spec** | Direct EFI-stub Boot Loader Specification (BLS) via OpenABL `v1.3` (`/Image`, `/dtbs/qcs8550-ayn-thor.dtb`, `/loader/entries/thorch.conf`) |
| **Kernel** | Linux `7.3.5` (`linux-thorch`) with `scx_lavd` (`sched_ext`), zstd firmware loading, NTSync, BinderFS, Landlock, Bluetooth RFCOMM, UHS-I SDR104 microSD, `1300 mV` LRA haptics, and Hall lid wake gating |
| **Root Filesystem** | Btrfs (`compress=zstd:1`) by default (`ext4` optional) in a 6-subvolume layout with online expansion (`thorch-expand-root`) and opt-in `512 MiB` user cache `tmpfs` (keeping Mesa shader cache persistent under `~/.local/share/mesa_shader_cache`) |
| **Desktop & Dual Screen** | KDE Plasma 6 with patched `thorch-kwin` (`6.8.4`), `thorch-plasma-keyboard` (`6.8.4`), native **Thorch Bottom Shell / Deck** (`thorch-bottom-shell`), **Thorch Tools** (`thorch-tools`), `thorch-themectl`, `thorch-firstboot`, and **Bazaar** (Flathub pre-configured) |
| **Gaming & Input** | Patched `thorch-mesa` (`26.3.1`, Freedreno/Turnip with Adreno A740 `ir3`/`vkd3d-proton` optimizations), `thorch-gamescope` (`3.16.31`), `thorch-fex` (`2610.20261012` SquashFS RootFS), `thorch-inputplumber` (`0.86.0`), `thorch-magnetic-mouse`, `thorch-mangohud` (`0.8.4`), and `thorch-inputd` |
| **Updates & Recovery** | GPG-signed layered Pacman repositories at `https://repo.thorch.org` (`nightly` and `stable`), automatic pre/post-transaction Btrfs snapshots, and power-loss-safe atomic rollback |

## Security Model

Release images leave `THORCH_PASSWORD` empty so both `thorch` (UID `1000`) and `root` remain locked until you set your own credentials during the `thorch-firstboot` wizard. Thorch never ships default shared passwords.

All OTA package repositories enforce `SigLevel = Required DatabaseRequired`, verified against the `thorch-keyring` package with an offline master certification key and rotating CI signing subkeys.

## Community & Source

- **Source & Nightly Releases**: [github.com/thorch-os/thorch](https://github.com/thorch-os/thorch)
- **Community Discord**: [Thorch Discord](https://discord.gg/vbmkGaCxdC)
- **OTA Package Repositories**: `https://repo.thorch.org`

:::note[Unofficial Project Notice]
Thorch is an unofficial community project and is not affiliated with, endorsed by, or supported by AYN Technologies, Arch Linux ARM, ROCKNIX, Valve, KDE, FEX-Emu, Moonlight, or Tailscale.
:::
