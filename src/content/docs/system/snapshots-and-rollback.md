---
title: Snapshots & Rollback
description: How Thorch protects your system with automatic Btrfs snapshots and lets you roll back a bad update without losing your games or files.
---

Every time Thorch updates your system, it automatically saves a lightweight **Btrfs snapshot** of the OS right before applying changes. If an update ever causes a crash, graphical glitch, or boot issue, you can roll straight back to how things were before — **without losing your personal files, games, saves, or apps**.

## What Rolls Back vs. What Stays Untouched

| Data | Rolled Back? | Why |
| --- | --- | --- |
| **Operating system, drivers & kernel** | **Yes** | Lets you cleanly undo broken system updates |
| **Your `/home` folder (files, Steam games, saves, settings)** | **No — preserved** | Your personal data and game progress are never wiped |
| **Flatpak apps installed via Bazaar** | **No — preserved** | Your desktop apps stay right where they are |
| **System logs (`/var/log`)** | **No — preserved** | Keeps crash logs available if you want to report a bug |

Thorch automatically keeps up to **5 recent snapshots** (and always keeps at least one snapshot with a working kernel) so snapshots don't fill up your storage.

## How to Roll Back

### Option 1: From Inside Thorch (Easiest)

1. Open **Thorch Tools → Updates & Rollback**.
2. Pick a previous snapshot from the list.
3. Click **Roll Back** and reboot.

Thorch even saves a snapshot of your current state *before* rolling back — so you can undo a rollback too!

### Option 2: System Won't Boot After a Kernel Update?

You don't even need a PC to recover:

1. Restart your Thor while **holding Volume Down** to open the **OpenABL** boot menu.
2. Select **`Thorch (previous kernel)`** to boot using the backup kernel kept from before your last update.
3. Once you're back at the desktop, open **Thorch Tools → Updates & Rollback** and roll back to your previous snapshot.

### Option 3: Rescue an Internal Install Using a MicroSD Card

If your internal installation won't boot at all:

1. Boot your AYN Thor from your **Thorch microSD card** *(hold **Volume Down** at boot and set **Boot source** to **SD card** in OpenABL so it doesn't try the broken internal install first)*.
2. Open a terminal and roll back your internal installation directly:
   ```bash
   sudo thorch-rollback --internal --to <snapshot-id>
   ```
3. Shut down, remove the microSD card, and boot internal storage again.

## Safe Even If the Battery Dies Mid-Rollback

Thorch stages boot files safely and flips the active system subvolume atomically. Even if your battery dies or the device loses power halfway through a rollback, Thorch detects the interrupted state on the next startup and automatically finishes or cleans it up so you aren't left stranded.

<details>
<summary>Technical details & CLI commands (Btrfs subvolumes & rollback CLI)</summary>

```bash
# List available snapshots and current status
thorch-snapshots list
thorch-snapshots status

# Roll back the running install to snapshot 0003
sudo thorch-rollback --to 0003

# Roll back an internal install while booted from microSD
sudo thorch-rollback --internal --to 0003
```

Root partition (`THORCH_ROOT`) Btrfs subvolume layout:

| Subvolume | Mountpoint | Included in OS Rollback? |
| --- | --- | --- |
| `@` | `/` *(Btrfs default subvolume)* | Yes |
| `@home` | `/home` | No |
| `@snapshots` | `/.snapshots` | No |
| `@pacman-cache` | `/var/cache/pacman` | No |
| `@var-log` | `/var/log` | No |
| `@var-lib-flatpak` | `/var/lib/flatpak` | No |

</details>
