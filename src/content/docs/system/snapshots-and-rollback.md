---
title: Btrfs Snapshots & Rollback
description: How Thorch's 6-subvolume Btrfs layout, pacman hooks, and power-loss-safe atomic rollback keep your system recoverable.
---

Both `scripts/build-image.sh` and `thorch-install-internal` format the root partition (`THORCH_ROOT`) as **Btrfs** (`compress=zstd:1`) using a six-subvolume layout designed so OS updates can roll back cleanly **without losing your personal files, games, saves, or Flatpaks**.

## 6-Subvolume Layout

| Subvolume | Mountpoint | Included in OS Rollback? |
| --- | --- | --- |
| `@` | `/` *(mounted via Btrfs **default subvolume**)* | **Yes** (OS packages, kernel image/DTBs, pacman DB) |
| `@home` | `/home` | No (user data, games, saves, desktop configs) |
| `@snapshots` | `/.snapshots` | No (snapshot store) |
| `@pacman-cache` | `/var/cache/pacman` | No (downloaded packages) |
| `@var-log` | `/var/log` | No (diagnostic logs preserved across rollbacks) |
| `@var-lib-flatpak` | `/var/lib/flatpak` | No (Bazaar / system Flatpak applications) |

## Automatic Pacman Snapshot Hooks

Every `pacman` transaction automatically runs two libalpm hooks shipped by `thorch-snapshots`:

1. **`05-thorch-snapshot.hook`** *(PreTransaction)*: Captures a pre-update snapshot of `@` under `/.snapshots`. It is non-fatal and automatically skipped if free space on `/` is below `1 GiB`.
2. **`99-thorch-snapshot-post.hook`** *(PostTransaction)*: Marks the snapshot metadata with `transaction_ok`, creates `/run/thorch/reboot-required` when core system/kernel packages changed, and prunes old snapshots beyond `THORCH_SNAPSHOT_KEEP=5` while always preserving at least one known-good kernel snapshot.

## Managing Snapshots & Rolling Back

Manage snapshots graphically via **Thorch Tools → Updates & Rollback** (`thorch-tools --page updates`) or from a terminal:

```bash
# List available snapshots and inspect current rollback status
thorch-snapshots list
thorch-snapshots status

# Roll back the running system to snapshot 0003
sudo thorch-rollback --to 0003

# Repair an internal UFS install while booted from a Thorch microSD card
sudo thorch-rollback --internal --to 0003
```

## How Atomic Power-Loss-Safe Rollback Works

Rolling back a Linux system requires keeping the root filesystem (`@`) and the FAT32 `/boot` partition (kernel `Image` + DTB + BLS entry) synchronized even if battery power fails mid-operation. `thorch-rollback` enforces this atomically:

1. Takes a fresh `pre-rollback` snapshot of the current root so you can even undo a rollback.
2. Clones the chosen snapshot to a new writable subvolume (`@rb-<id>-<ts>`).
3. Stages the target `/boot` kernel/DTB files alongside live boot files as `*.new`.
4. Writes `/var/lib/thorch/rollback-pending` **exclusively inside the new root subvolume**.
5. Atomically flips the Btrfs default subvolume to `@rb-<id>-<ts>`.
6. Renames `*.new` files into place (preserving `/boot/Image.bak` and the `Thorch (previous kernel)` OpenABL BLS fallback entry) and deletes the pending marker.

### Self-Healing After Power Loss (`thorch-rollback-repair.service`)

If power drops between steps 3 and 6, `thorch-rollback-repair.service` reconciles state automatically on the next boot:

- If `/var/lib/thorch/rollback-pending` **exists** in the booted root, the flip succeeded — the service completes promoting `*.new` into `/boot`.
- If the marker is **absent**, the flip did not happen — the service safely removes orphaned `*.new` files without touching the live `/boot` kernel.
