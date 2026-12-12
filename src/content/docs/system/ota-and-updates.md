---
title: OTA Updates & Channels
description: Understand Thorch's signed layered Pacman repositories on repo.thorch.org, nightly vs stable channels, and on-device updates.
---

Thorch delivers Over-The-Air (OTA) system updates through signed, multi-SoC Pacman repositories hosted on Cloudflare R2 at **`https://repo.thorch.org`**, paired with automatic Btrfs pre-update snapshots so every update is reversible.

## Layered Signed Repository Architecture

`/etc/pacman.conf` loads two managed include files (`/etc/pacman.d/thorch.conf` and `/etc/pacman.d/thorch-base.conf`) ordered ahead of upstream Arch Linux ARM so Thorch's patched packages always shadow upstream packages cleanly:

| Repository Stanza | URL Pattern | Contents |
| --- | --- | --- |
| `[thorch-<soc>]` | `https://repo.thorch.org/<channel>/<soc>` | SoC-specific packages (`linux-thorch`, `thorch-bsp`, `thorch-openabl`, `thorch-firmware-*`, `thorch-mesa`, `thorch-gamescope`) |
| `[thorch-shared]` | `https://repo.thorch.org/<channel>/shared` | SoC-neutral packages (`thorch-keyring`, `thorch-base-lock`, `thorch-snapshots`, `thorch-updater`, `thorch-kwin`, `thorch-tools`, etc.) |
| `[thorch-base]` *(locked)* | `https://repo.thorch.org/base/<channel>` | Optional frozen Arch Linux ARM base snapshot shared across all `aarch64` SoCs |

### Cryptographic Verification

- Every Thorch repository enforces **`SigLevel = Required DatabaseRequired`** — both individual package archives and repository databases must carry valid GPG signatures.
- Trust is maintained through **`thorch-keyring`** (`/usr/share/pacman/keyrings/thorch.{gpg,trusted,revoked}`), allowing subkey rotation and future key migrations over ordinary `pacman -Syu` updates.

## Release Channels & Base Modes

- **`nightly`**: Published automatically by CI on `main`. Gets the newest kernel, Mesa, KWin, and Thorch Tools improvements first.
- **`stable`**: Promoted manually from cryptographically verified nightly artifacts with zero rebuilds.
- **Base Mode (`rolling` vs `locked`)**: Choose between live upstream Arch Linux ARM mirrors (`rolling`) or Thorch's frozen `[thorch-base]` snapshots (`locked`) so kernel/userspace dependencies move in lockstep.

## Updating on Your Device

You can check for and apply updates visually in **Thorch Tools → Updates & Rollback** (`thorch-tools --page updates`), or via the CLI:

```bash
# Check for available updates (uses a throwaway dbpath; never mutates /var/lib/pacman/sync)
sudo thorch-update --check
sudo thorch-update --check --json

# Run interactive update or detached systemd-run + systemd-inhibit update
thorch-update
sudo thorch-update --apply
thorch-update --status --json
```

### Switching Channels or Base Mode

```bash
# Show current channel and base mode
thorch-channel status

# Switch between stable and nightly channels
sudo thorch-channel set-channel stable
sudo thorch-channel set-channel nightly

# Switch between locked frozen base and rolling Arch Linux ARM
sudo thorch-channel set-base locked --yes
sudo thorch-channel set-base rolling --yes
```

:::tip[Automatic Snapshot Protection]
Every `pacman` upgrade automatically triggers a Btrfs pre-transaction snapshot (provided at least `1 GiB` of free space is available). If a kernel or userspace upgrade causes issues, reboot or run `thorch-rollback` — see [Btrfs Snapshots & Rollback](/system/snapshots-and-rollback/).
:::
