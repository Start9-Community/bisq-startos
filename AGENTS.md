# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep `root/defaults/autostart` unconditional.** It overwrites the persisted copy on every launch so an upgraded volume never keeps an obsolete startup script; generating `bisq.properties` and clearing Bisq's stale `.lock`/`.pid` files belong there, not in `main.ts`.
- **Keep local-only mode fail closed.** Return a failing `primary` health check from `main.ts` while Bitcoin's peer interface is absent. Keep `check-bitcoin-node` as the reachability gate before the desktop starts. Both protect wallet addresses from being sent to remote Bitcoin peers in local-only mode.
- **Don't loosen the Selkies hardening env** (`DISABLE_SUDO`, `DISABLE_TERMINALS`, `SELKIES_COMMAND_ENABLED=false`, the sidebar flags): it keeps the webtop from being a shell on the box. `SELKIES_FILE_TRANSFERS` stays on for wallet exports.
- **Keep `bisq` in the manifest's `volumes`, though nothing mounts it.** The `1.10.9:1` migration reads a 0.3.5.1 install's data from it, and a migration can read only a declared volume.
