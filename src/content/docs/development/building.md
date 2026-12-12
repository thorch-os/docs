---
title: Building Packages & Images
description: Compile the Linux 7.3.5 SM8550 kernel, build all 23 Arch Linux ARM packages, and assemble Thorch disk images locally or in Docker.
---

Thorch builds a Linux `7.3.5` SM8550 kernel, compiles 23 Arch Linux ARM (`aarch64`) packages under QEMU/native chroot (with loopback `distcc` cross-compilation on `x86_64`), and assembles a dual-partition GPT raw image (FAT32 `THORCH` boot + default Btrfs `THORCH_ROOT`).

## Quick Start (Native Arch Linux Host)

Install the host prerequisites:

`base-devel`, `aarch64-linux-gnu-gcc`, `btrfs-progs`, `dosfstools`, `mtools`, `qemu-user-static`, `qemu-user-static-binfmt`, `rsync`, `dtc`, `pahole`, `git`, `curl`, and `pacman-contrib`.

Verify your host environment, then build end-to-end:

```bash
git clone https://github.com/thorch-os/thorch.git
cd thorch

make doctor        # Verify host prerequisites
make sync          # Fetch pinned ROCKNIX SM8550 patches, DTS, and configs
make kernel        # Build Image, DTBs, and modules into build/kernel-out
make packages      # Build all 23 manifest packages into output/repo
make build         # Assemble output/thorch-arch-aarch64.img
make check         # Validate GPT layout, FAT32 boot, BLS entries, and OpenABL kit
```

### Fast Iteration Targets

- `make packages-userspace` — Skips rebuilding `linux-thorch` when iterating on userspace packages.
- `make fast` — Reuses fresh cached packages and regenerates the disk image.

## Container Workflow (Cross-Distro)

Use the pinned builder container for reproducible builds on any Linux host:

```bash
make docker-image-pull || make docker-image-build
make docker-nightly     # Or make docker-packages, make docker-build, etc.
```

## Rootless CI Checks

Run the same rootless validation suite enforced by `.github/workflows/ci.yml`:

```bash
git fetch origin main
THORCH_CI_BASE_REF=origin/main make ci
```

## Configuration (`config/thorch.conf`)

All build variables can be overridden in the environment before running `make`:

| Variable | Default | Notes |
| --- | --- | --- |
| `THORCH_ROOT_FSTYPE` | `btrfs` | Root filesystem (`btrfs` or `ext4`). |
| `THORCH_BTRFS_MOUNT_OPTIONS` | `rw,noatime,compress=zstd:1` | Mount options written to BLS `options` and `/etc/fstab`. |
| `THORCH_USER_CACHE_TMPFS_SIZE` | `512M` | Optional `~/.cache` tmpfs (`0` to disable). |
| `THORCH_ROOTFS_RUNNER` | `chroot` | Rootfs execution backend (`chroot` default; fallback `systemd-nspawn`). |
| `THORCH_IMAGE_SIZE` | `auto` | Auto-shrinks Btrfs root and adds `THORCH_IMAGE_AUTO_HEADROOM` (`1G`). |
| `THORCH_KERNEL_JOBS` | `nproc` | Parallel Kbuild jobs (`build-thorch-kernel.sh`). |
| `THORCH_PACKAGE_JOBS` | `nproc` | `MAKEFLAGS` and `CMAKE_BUILD_PARALLEL_LEVEL` inside `makepkg`. |
| `FEX_NINJA_JOBS` | `4` | Ninja job cap for memory-heavy `thorch-fex` builds. |
| `THORCH_PASSWORD` | *(empty)* | Must remain empty for releases so accounts stay locked until first boot. |

## Package Manifest (`manifests/packages.json`)

`manifests/packages.json` is the single source of truth for package build order, OTA repository scopes (`soc` vs `shared`), and profiles (`scripts/package-manifest.py`):

- **`image` profile (22 packages)**: `linux-thorch`, `thorch-openabl`, `thorch-firmware-sm8550`, `thorch-bsp`, `thorch-keyring`, `thorch-base-lock`, `thorch-snapshots`, `thorch-updater`, `thorch-kwin`, `thorch-plasma-keyboard`, `thorch-kde-defaults`, `thorch-firstboot`, `thorch-installer`, `thorch-inputplumber`, `thorch-magnetic-mouse`, `thorch-mesa`, `thorch-fex`, `thorch-gamescope`, `thorch-mangohud`, `thorch-gamepadcalibration`, `thorch-gaming-installers`, `thorch-tools`.
- **`build` / `release` profile (23 packages)**: Includes all 22 image packages plus the optional `thorch-waydroid-installer`.
