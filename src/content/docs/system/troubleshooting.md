---
title: Troubleshooting & FAQ
description: Quick, plain-English fixes for common boot, display, Wi-Fi, controller, Steam, and update issues on the AYN Thor.
---

Running into a snag? Most common issues on the AYN Thor have a quick fix right here — and if you're still stuck, jump into the **[Thorch Discord](https://discord.gg/vbmkGaCxdC)** and we'll help you sort it out.

---

## Install & Boot Issues

### Windows says "You need to format the disk" after flashing
**Click Cancel!** That's completely normal. Thorch uses a Linux filesystem (Btrfs) that Windows doesn't recognize, so Windows always asks to format it right after flashing finishes.

### My Thor boots straight into Android instead of Thorch
1. Restart while **holding Volume Down (`Vol -`)** to open the **OpenABL** menu.
2. Make sure **Boot mode** is set to **Linux**, **Device model** is **AYN Thor**, and **Boot source** matches where Thorch is installed (**SD card** or **Auto**).
3. If holding Volume Down never opens OpenABL, you haven't flashed OpenABL yet (or an Android OTA overwrote it back to stock) — see [OpenABL Setup](/getting-started/openabl/).

### OpenABL says "no bootable image was found" or "No device trees found"
1. **Check `Boot source` in OpenABL**: Set **Boot source** to **`SD card`** when booting a Thorch microSD card. If you previously installed ROCKNIX or another Linux OS on internal storage, **`Auto`** tries internal storage first and **`Internal` / `USB`** ignores the microSD card completely.
2. **Verify the flashed microSD card on a PC**: Plug the card into your computer (click **Cancel** on any Windows format prompt) and confirm you see a FAT32 **`THORCH`** partition containing `Image`, `dtbs/`, `loader/`, and `openabl/` at its root. If you only see a `.img` / `.img.zst` file or nothing readable, extract the `.img.zst` archive first and re-flash it as a raw image.
3. **Do not manually add `.dtb` files or downgrade OpenABL**: Thorch already ships all SM8550 device trees in `/dtbs/`. Seeing **"No device trees found"** means OpenABL isn't seeing the `THORCH` partition at all (wrong `Boot source`, bad flash, or an unreadable card). Stay on **OpenABL `v1.3`** — downgrading to `v1.2` won't help and `v1.3` improves SD card detection retries.
4. **Make sure you have OpenABL, not legacy ROCKNIX ABL**: Current Thorch releases boot via OpenABL BLS (`/loader/entries/thorch.conf`) and no longer ship GRUB. Hold **Volume Down** on boot and confirm the OpenABL menu appears with a version badge (such as `v1.3`); if not, follow [OpenABL Setup](/getting-started/openabl/).
5. **Reseat / test another card or pull the pre-boot log**: Any healthy microSD card will boot Thorch (UHS-I / A2 cards are for speed, not required just to boot), though worn or counterfeit cards can fail detection. On OpenABL `v1.3`, you can also connect your Thor over USB-C while in the OpenABL menu and run `fastboot oem log` from a PC to capture the exact scan log for Discord.

### Stuck on a black screen when booting Linux
- Wait at least **60–90 seconds** on the very first boot while Thorch expands to fill your SD card.
- Check that your microSD card is seated firmly.
- Make sure you **extracted the `.img.zst` archive** to a `.img` file before flashing (some flashers write compressed files incorrectly if not decompressed first).
- Try another reputable microSD card — worn or fake cards are the #1 cause of failed SD boots.

### How do I boot back into Android?
Reboot while **holding Volume Down**, switch **Boot mode** in OpenABL to **Android**, and select **Start**.

### What is the default password?
There isn't one! For security, Thorch leaves the account locked until you choose your own password in the **Thorch Setup** wizard on first boot (username: `thorch`). If you skipped the wizard, open **Thorch Setup Wizard** from the Application Menu to finish it.

---

## Display & Touch Issues

### An app or game opened on the wrong screen
- Tap **Swap** on the **Bottom Deck**, or press **Select + Y** to swap windows between screens.
- Use **Select + D-Pad Up / Down** to send the active window to the top or bottom display.

### The bottom screen is blank or touch isn't responding
You may have toggled the bottom display off to save battery. Tap the **AYN button**, or run:
```bash
thorch-screenctl bottom toggle
```

### The on-screen keyboard appears on the top screen instead of the bottom
Tap the **Swap Screen** arrow button in the keyboard's bottom row, or run `thorch-screenctl keyboard bottom`.

---

## Controller & Input Issues

### My controller moves a mouse cursor instead of controlling my game!
You're still in **Desktop Mouse Mode**! Click **R3** (press down on the right thumbstick) or hold **Guide + R3** to switch into **Gamepad Mode** — or tap the **Mouse / Gamepad** tile on the Bottom Deck.

### How do I open Steam's Quick Access Menu (`...`)?
In Steam Gaming Mode, press **Back** or **Home + A**. The dedicated **AYN button** always opens/hides the Thorch Bottom Deck instead.

### Sticks drift slightly or triggers don't hit 100%
Open **Thorch Tools → Controller / Gamepad** and run **Gamepad Calibration** (or run `sudo thorch-gamepad-calibration calibrate`).

### I don't like the magnetic button snapping in Desktop Mouse Mode
Open **Thorch Tools → Controller** to tone it down to **Subtle** or turn it **Off** completely.

### Gamepad calibration fails or Desktop Mouse controls feel different after enabling Direct Mode
In opt-in **Direct Controller Mode** (`thorch-direct-input on`), InputPlumber is masked:
- Desktop Mouse falls back to `thorch-inputd` (Left Stick cursor, Right Stick scroll, **Guide + R3** toggle) and pauses automatically while Steam or another app holds a gamepad/hidraw device.
- Interactive calibration currently requires InputPlumber — run `sudo thorch-direct-input off`, calibrate, then run `sudo thorch-direct-input on` again.
- If you booted an older kernel without patch `1312` (such as `Thorch (previous kernel)`), `sudo thorch-direct-input off` still restores InputPlumber cleanly. See [InputPlumber & Direct Mode](/guides/input-modes/).

---

## Wi-Fi, Audio & Hardware Issues

### 5 GHz Wi-Fi networks don't show up or connect slowly
Make sure your **timezone** is set accurately in System Settings (or the Setup Wizard) — Thorch uses your timezone to set the local wireless regulatory region so 5 GHz channels work properly.

### The cooling fan turned completely off — is it broken?
No! Thorch powers the fan completely off when the Thor is cool and idle to stay quiet and save battery. It spins up smoothly once temperatures rise.

### My Thor powered itself off around 3% battery
That's intentional brownout protection so your filesystem doesn't corrupt from a sudden voltage drop. Plug it in before hitting 3%.

---

## Steam & Gaming Issues

### Steam is taking a few minutes on first launch (or got stuck)
On the very first tap, Thorch downloads Steam, **FEX**, and community **Proton** builds over Wi-Fi — give it a few minutes with a steady connection. If it fails partway through, open **Thorch Tools → Apps & Gaming** and run **Repair Steam** (or `thorch-repair-steam-arm64`).

### A Windows game won't start or crashes immediately
In Steam, open the game's **Properties → Compatibility**, enable **Force the use of a specific Steam Play compatibility tool**, and test **Armada Proton**, **GE-Proton**, and **Proton CachyOS**.

### My microSD card isn't showing up in Steam
Unplug and reinsert the card, then go to **Steam → Settings → Storage → Add Drive** to add the mounted card as a Steam library.

---

## Update & Recovery Issues

### My Thor won't boot after an update
1. Reboot holding **Volume Down** and pick **`Thorch (previous kernel)`** in OpenABL.
2. Once booted, open **Thorch Tools → Updates & Rollback** and roll back to your previous snapshot.
3. If you're on internal storage and still can't boot, boot your Thorch microSD card (set **Boot source** to **SD card** in OpenABL if needed) and run `sudo thorch-rollback --internal --to <snapshot-id>` — see [Snapshots & Rollback](/system/snapshots-and-rollback/).

### My internal Thorch install is broken (or on an older pre-snapshot build) — can I repair it without wiping Android?
Yes! Boot your Thor from a **Thorch microSD card** (in OpenABL, set **Boot source** to **SD card** so it doesn't try the broken internal install first):
- **If you have a working snapshot**: run `sudo thorch-rollback --internal --to <snapshot-id>` to roll back without losing `/home`.
- **If you need a clean reinstall (or are upgrading from an older pre-OTA build)**: open **Thorch Tools → Internal Storage** and choose **Reinstall / Reuse existing Linux partitions** (or run `sudo thorch-install-internal`). This replaces only the Linux partitions and leaves Android untouched.

### Accessing your Thor without Wi-Fi (USB-C SSH)
Plug your Thor into a computer over USB-C and SSH directly over the built-in USB network:
```bash
ssh thorch@10.66.0.1
```

---

## Still Stuck? Ask the Community on Discord!

The fastest way to get help is to post in the **[Thorch Discord](https://discord.gg/vbmkGaCxdC)** (or file a bug on [GitHub Issues](https://github.com/thorch-os/thorch/issues)).

To help people diagnose your issue quickly, generate a diagnostic log first:

```bash
sudo thorch-debug-report
```

This creates `/tmp/thorch-debug-report.txt` with system, Wi-Fi, display, and boot logs.

If your Thor won't boot into Thorch yet, connect it to a PC over USB-C while in the **OpenABL `v1.3`** menu and run `fastboot oem log` to capture the bootloader scan log instead.

:::caution[Quick Privacy Check Before Sharing]
When posting logs in Discord or GitHub, skim them first and never share passwords, private keys, tokens, or personal credentials. Letting people know whether you're on **microSD or internal storage** and what you were doing right before the issue makes troubleshooting much faster!
:::
