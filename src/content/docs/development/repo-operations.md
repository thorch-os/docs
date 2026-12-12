---
title: Repository Operations & Keys
description: Maintainer runbook for LAN repo testing, publishing signed Pacman repositories, cutting frozen ALARM base snapshots, and GPG key rotation.
---

This page covers maintainer workflows for operating **`https://repo.thorch.org`** (backed by Cloudflare R2).

## LAN Testing Before Publishing

Serve unsigned locally staged repositories directly over your LAN for on-device testing before publishing to R2:

```bash
make serve-repo
# Serves staged repos on http://<host-ip>:8000/{shared,sm8550}
```

## Publishing Manually

Sign and publish staged packages using a specific signing subkey fingerprint (note the trailing `!` to force subkey selection):

```bash
THORCH_REPO_GPG_KEY='<subkey-fpr>!' make publish-repo
```

In CI, pushes to `main` publish to `nightly` automatically via `.github/workflows/nightly.yml`, while promotion to `stable` is performed via `.github/workflows/promote-stable.yml` by copying cryptographically verified packages without rebuilding them.

## Cutting & Promoting a Frozen `[thorch-base]` Snapshot

1. Run the **Snapshot Frozen ALARM Base** workflow (`.github/workflows/snapshot-base.yml`) with `promote_channel=none`. This harvests upstream Arch Linux ARM packages, verifies upstream `.sig` and `%SHA256SUM%`, signs them, and publishes an immutable snapshot to `base/snapshots/<YYYYMMDD.N>/`.
2. Stamp `THORCH_BASE_SNAPSHOT=<YYYYMMDD.N>` in `config/thorch.conf` and `packages/thorch-base-lock/`, then rebuild and verify all Thorch packages against the frozen base.
3. Run `.github/workflows/snapshot-base.yml` with `promote_channel=nightly` and `snapshot_id=<YYYYMMDD.N>` to advance `base/nightly/` atomically.

## Key Rotation & Subkey Security

- **Offline Master Key**: The certify-only master GPG key and its revocation certificate stay strictly offline in a password manager and are **never** uploaded to GitHub Actions.
- **CI Signing Subkey**: Only the 2-year signing subkey (`sec#` master stripped) and its independent passphrase live in GitHub Environments:
  - `repo-nightly` (`main` branch only)
  - `repo-stable` (`main` branch only + manual approval)

:::danger[Never Put a Signing Subkey in `thorch-revoked`]
Never add a signing subkey fingerprint to `packages/thorch-keyring/thorch-revoked` — `pacman-key` treats revoked entries by disabling the **entire primary key**.

To rotate or revoke a signing subkey:
1. Sign the new subkey (or subkey revocation packet) using the offline master key.
2. Update `config/thorch-repo.gpg` and `packages/thorch-keyring/thorch.gpg`.
3. Publish a `thorch-keyring` update **before** switching CI to the new signing subkey.
:::
