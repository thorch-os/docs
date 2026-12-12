---
title: Contributing & Security
description: Pull request standards, safety-sensitive testing requirements, security disclosure policy, and project licensing.
---

Thorch is experimental hardware bring-up code. Keep changes small, traceable, and easy to reproduce.

## Before Opening a Pull Request

Run the rootless checks from a supported Linux host:

```bash
make doctor
git fetch origin main
THORCH_CI_BASE_REF=origin/main make ci
```

`make ci` validates workflows, package metadata, source formatting, and rootless behavioral fixtures. It does **not** prove that image assembly, mounts, partitioning, or physical hardware work — run focused tests for the code you changed and document any privileged image or physical device testing you performed. A skipped test is not a pass.

## Packaging & Filesystem Conventions

- **`manifests/packages.json`** is the source of truth for package order, profiles, and declared external inputs.
- Whenever a package-owned file or declared version input changes, bump its `epoch:pkgver-pkgrel` using pacman version ordering.
- Declare all runtime, build, and check dependencies inside the `PKGBUILD` rather than installing them out-of-band.
- File placement rules:
  - Package defaults → `/usr`
  - Administrator configuration → `/etc` *(preserve local edits during upgrades)*
  - Persistent generated state → `/var/lib/thorch`
  - Temporary runtime state → `/run/thorch`
- Keep logic in `scripts/`; keep `Makefile` targets as short entry-point aliases.
- Never commit generated artifacts, disk images, package caches, root filesystems, secrets, signing keys, or proprietary firmware/client payloads.

## Safety-Sensitive Changes

| Area | Required Verification |
| --- | --- |
| **Installer / Block Devices** | Document every safety guard added or preserved and test on disposable media. |
| **Boot / Kernel / Initramfs / DTB** | Add or update a failure fixture and verify hardware recovery before release. |
| **Root Filesystem** | Test both Btrfs and ext4 paths where relevant. |
| **Hardware Controls / Input** | Run fake-device tests and record the device and hardware revision tested. |

## Security Policy

Please report vulnerabilities that could cause unintended partition writes, unsafe default credentials, privilege escalation, secret exposure, or supply-chain confusion.

- Never publish private device data, tokens, keys, local rootfs contents, `/etc/shadow`, or full generated images in bug reports.
- Release builds must always leave `THORCH_PASSWORD` empty so accounts stay locked until `thorch-firstboot`.
- Release inputs must be pinned to immutable commits with recorded provenance.

## License & Legal Notices

Unless a file specifies otherwise, Thorch source code, packaging recipes, build scripts, installer scripts, configuration, and documentation are licensed under the **GNU General Public License version 2 or later** (`GPL-2.0-or-later`).

Third-party upstream projects and imported artifacts (including the Linux kernel, Arch Linux ARM packages, ROCKNIX hardware enablement/firmware, FEX-Emu, KDE Plasma, and opt-in user-fetched Valve/Steam payloads) retain their own licenses and provenance notices.

Thorch is an unofficial experimental project and is not affiliated with, endorsed by, or supported by AYN Technologies, Arch Linux ARM, ROCKNIX, Valve, KDE, FEX-Emu, Moonlight, or Tailscale. All trademarks belong to their respective owners.
