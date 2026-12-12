---
title: Power, Thermals, Audio & USB
description: Tune performance profiles, scx_lavd scheduler, fan curves, LRA haptics, Speaker EQ, suspend behavior, and USB networking.
---

Hardware controls are accessible through **Thorch Tools**, the **Thorch Hardware** System Settings KCM (`kcm_thorch_hardware`), the Bottom Shell, and the `thorch-hardwarectl` CLI.

## Performance Profiles & Scheduler (`thorch-hardwarectl`)

Thorch ships four tuned performance presets (**`eco`**, **`balanced`**, **`performance`**, **`max`**) plus `custom` overrides for CPU/GPU clocks, governors, boost, and the `scx_lavd` (`sched_ext`) gaming scheduler:

```bash
# Inspect live settings
thorch-hardwarectl status
thorch-hardwarectl status-json

# Switch performance preset
sudo thorch-hardwarectl set profile balanced     # eco | balanced | performance | max | custom

# Toggle scx_lavd sched_ext scheduler vs regular CFS/EEVDF
sudo thorch-hardwarectl set scheduler lavd       # lavd | regular

# Tune CPU/GPU governors or underclock tiers
sudo thorch-hardwarectl set cpu-underclock small # none | small | medium | large | custom
sudo thorch-hardwarectl set cpu-boost on         # on | off
sudo thorch-hardwarectl set cpu-governor performance
sudo thorch-hardwarectl set gpu-governor simple_ondemand
```

## Fan Control (`thorch-fancontrol`)

`thorch-fancontrol` actively manages the AYN Thor's cooling fan with handheld acoustics and battery life in mind:

- **3 °C Downward Hysteresis**: Prevents rapid fan speed oscillation around thermal thresholds.
- **Idle 5 V Boost Rail Shutoff**: Powers off the 5 V fan boost rail at idle (`pwm1_enable=3`) to save power and eliminate whine.
- **Thermal Zone Filtering**: Excludes PMIC and battery thermal zones from CPU/GPU ramp spikes.
- **Sleep-Charging Cooling**: Sets `pwm1_sleep_charging` (`THORCH_FAN_SLEEP_CHARGING_PWM=64`) to keep thermals safe while charging in suspend.

```bash
sudo thorch-hardwarectl set fan-profile moderate   # quiet | moderate | aggressive | custom
sudo thorch-hardwarectl set fan-sensor-mode max    # max | average
```

## LRA Haptics (`pm8550b_hv_haptics`)

`/usr/lib/udev/rules.d/90-thorch-haptics.rules` exposes `/dev/input/thorch-haptics` (`qcom-hv-haptics`, 1300 mV LRA with active closed-loop braking) to the desktop session.

- **UI, Trackpad & Mouse Click Haptics**: Controlled via **Hardware Settings → Haptics**, Bottom Shell **System / Keyboard** settings, or CLI:

  ```bash
  sudo thorch-hardwarectl set haptics-clicks on       # on | off
  sudo thorch-hardwarectl set haptics-strength medium # light | medium | strong
  ```

- **Keyboard Tap Vibration**: Configured independently for both `thorch-plasma-keyboard` and the Bottom Shell Laptop keyboard inside **Keyboard Settings** (`kcm_plasmakeyboard`).

## Joystick RGB LEDs

Joystick LEDs support `off`, `battery` (live charge indicator), and `static` color modes, and can mirror your desktop accent color via `thorch-themectl sync-rgb`:

```bash
sudo thorch-hardwarectl set rgb-mode battery           # off | battery | static
sudo thorch-hardwarectl set rgb-brightness 180         # 0..255
sudo thorch-hardwarectl set rgb-color 76 130 251       # R G B
```

## Speaker EQ & PipeWire Audio

PipeWire loads an SM8550 biquad equalizer node (`thorch_speaker_eq`) defined in `91-thorch-speaker-eq.conf` as a **WirePlumber 0.5 Smart Filter** attached directly to the internal speaker sink.

Because `@DEFAULT_SINK@` stays bound to the real hardware sink, volume scaling remains 1:1 and plugging in USB-C audio or connecting Bluetooth headphones switches cleanly without leaving EQ applied to external devices.

## Suspend (`s2idle`), Hall Lid & Low Battery

- **Suspend Hooks**: `/usr/lib/systemd/system-sleep/thorch-{cpuidle-state1,usb-role}` manages `cpuidle/state1` and USB role state cleanly across `s2idle` suspend and resume.
- **Hall Lid Sensor**: Kernel Hall lid wake gating prevents accidental wakes while the clamshell is closed.
- **Brownout Protection**: UPower cleanly powers off the device at **`3%` battery** to prevent abrupt brownouts and filesystem corruption.

## USB Networking (CDC-NCM)

Connecting the AYN Thor to another computer over USB exposes a CDC-NCM Ethernet interface via `thorch-usb-gadget` / `thorch-usb-network`:

- **Device IP**: `10.66.0.1`
- **SSH Access**: Available once `sshd` is enabled and you have configured a password during first boot:

  ```bash
  ssh thorch@10.66.0.1
  ```

This provides fast, reliable terminal access for debugging, file transfer, or recovery even without Wi-Fi.
