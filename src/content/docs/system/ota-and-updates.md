---
title: System Updates
description: How to check for and install Thorch system updates safely, and how to pick between Nightly and Stable channels.
---

Thorch delivers over-the-air (OTA) system updates straight to your device from **`repo.thorch.org`**. Every package is cryptographically signed, and Thorch automatically takes a safety snapshot before updating so you can roll back if anything ever goes wrong.

## How to Update

1. Open **Thorch Tools** from the taskbar or Application Menu.
2. Go to **Updates & Rollback**.
3. Tap **Check for Updates**, then **Install Updates**.
4. If the update includes a new kernel or core system change, Thorch will let you know when a reboot is needed to finish applying it.

:::tip[Your Games and Files Are Safe]
System updates only update the operating system. Your `/home` files, Steam games, saves, configs, and apps installed via Bazaar are kept separate and untouched.
:::

## Nightly vs. Stable Channels

Thorch offers two update channels that you can switch between anytime:

- **Nightly** *(default during early development)*: Gets the newest kernel, graphics driver, dual-screen, and Thorch Tools improvements as soon as they pass automated checks.
- **Stable**: Tested releases promoted manually from verified Nightly builds once they've soaked without regressions.

You can also choose between a **rolling** Arch Linux ARM base (latest upstream packages) or a **locked** base snapshot (frozen upstream base tested together with Thorch) if you want maximum predictability.

## Common Update Questions

- **"Snapshot skipped" or low space warning?** Thorch needs at least **1 GB of free space** on the root partition to create an automatic pre-update snapshot. Clear out large unused downloads or old files if you're running tight on space.
- **Can I still use `pacman -Syu`?** Yes, on current OpenABL / OTA Thorch builds (Dec 2026+): Thorch's update repositories are integrated directly with Pacman, and automatic pre-update snapshots trigger on normal `pacman` upgrades too. *(If you are still on an older pre-OTA legacy build, do **not** run `pacman -Syu` — flash the latest release image instead.)*
- **An update broke something — what do I do?** You can undo it in seconds — see [Snapshots & Rollback](/system/snapshots-and-rollback/).

<details>
<summary>Prefer the terminal? (Update & channel commands)</summary>

```bash
# Check for available updates
sudo thorch-update --check

# Apply updates interactively or in the background
thorch-update
sudo thorch-update --apply

# Check or switch update channel / base mode
thorch-channel status
sudo thorch-channel set-channel stable
sudo thorch-channel set-channel nightly
sudo thorch-channel set-base locked --yes
sudo thorch-channel set-base rolling --yes
```

</details>
