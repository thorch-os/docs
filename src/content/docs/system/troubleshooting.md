---
title: Troubleshooting & Recovery
description: Diagnostics, debug reports, USB SSH access, boot verification, and recovery steps for Thorch.
---

When something misbehaves on an experimental Linux handheld, collecting clean diagnostics and knowing your recovery levers saves hours of guesswork.

## Collecting a Debug Report

Thorch ships **`thorch-debug-report`** to gather system health, failed systemd units, Wi-Fi/firmware (`ath12k` / WCN7850), RGB LEDs, power supplies, touchscreen udev properties, filtered kernel logs, and recent journal output into a single text file:

```bash
sudo thorch-debug-report
# Writes /tmp/thorch-debug-report.txt (or pass a custom output path)
```

:::caution[Review Logs Before Sharing]
Never post reports containing private credentials, tokens, keys, `/etc/shadow`, or personal device secrets when opening GitHub issues or posting in Discord.
:::

## Boot Verification (`thorch-check-boot`)

If you suspect a missing kernel, DTB, or malformed BLS entry on `/boot`, run:

```bash
thorch-check-boot
```

To inspect your running OpenABL version and `abl_a`/`abl_b` slot hashes:

```bash
thorch-update-abl --status
```

## Accessing the Device Over USB (`10.66.0.1`)

If Wi-Fi is unavailable or the desktop fails to start, plug your AYN Thor into a host computer via USB-C. Thorch brings up a USB CDC-NCM network gadget automatically:

```bash
ssh thorch@10.66.0.1
```

*(Requires `sshd` enabled — default on — and a user password set during first boot.)*

## Common Issues & Recovery

### System Won't Boot After an Update

1. **Try the previous kernel from OpenABL**: Hold **Volume Down** at boot and select **`Thorch (previous kernel)`** in the BLS menu (backed by `/boot/Image.bak`).
2. **Roll back from a running shell**:
   ```bash
   thorch-snapshots list
   sudo thorch-rollback --to <snapshot-id>
   ```
3. **Repair an internal UFS install from microSD**: Boot your Thorch microSD card, then roll back your internal installation directly:
   ```bash
   sudo thorch-rollback --internal --to <snapshot-id>
   ```

### Bottom Screen or Touch Misbehaving

Reset or toggle the bottom panel and touch routing:

```bash
thorch-screenctl status
thorch-screenctl bottom toggle
```

### Controller Stuck in Wrong Mode or Drifting

- Tap **R3** (or **Guide + R3**) to toggle between Desktop Mouse Mode and Gamepad Mode.
- Re-calibrate deadzones and stick bounds:
  ```bash
  sudo thorch-gamepad-calibration calibrate
  ```
- Inspect Magnetic Mouse status or disable it temporarily:
  ```bash
  thorch-magneticctl status
  thorch-magneticctl off
  ```

### Steam / FEX Fails to Launch

Run the built-in repair helper to re-check the ARM64 Steam client, FEX SquashFS RootFS, and Proton installation:

```bash
thorch-repair-steam-arm64
```

### Reporting Bugs

Open an issue on [github.com/thorch-os/thorch/issues](https://github.com/thorch-os/thorch/issues) or ask in [Thorch Discord](https://discord.gg/vbmkGaCxdC) with:

- Image build date / git SHA (or `thorch-channel status` output)
- Whether you are running from microSD or internal UFS storage
- Minimal reproduction steps and relevant excerpts from `thorch-debug-report`
