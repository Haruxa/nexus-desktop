<div align="center">

# Nexus. (`nexus-desktop`)

**Compact Material 3 Expressive desktop app (`Nexus.exe`, Svelte 5 + Tauri 2) with multi-language support, frosted chrome, and verified GitHub core auto-download for [`NexusCore`](https://github.com/Haruxa/nexus-core).**

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Tauri 2 + Svelte 5](https://img.shields.io/badge/UI-Tauri%202%20%2B%20Svelte%205-ff9bc2.svg)](package.json)
[![Platform](https://img.shields.io/badge/Platform-Windows%20x64-0078D6.svg)](#build-from-source)
[![Core Daemon](https://img.shields.io/badge/Core-Haruxa%2Fnexus--core-orange.svg)](https://github.com/Haruxa/nexus-core)

</div>

---

## Interface Preview

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="docs/images/home-dark.png" alt="Nexus. Home Screen (Dark)" width="250" /><br />
        <sub><b>Home</b> · Dark Expressive</sub>
      </td>
      <td align="center">
        <img src="docs/images/rules-dark.png" alt="Nexus. Rules & Strategies (Dark)" width="250" /><br />
        <sub><b>Rules</b> · Strategies, TG WS &amp; .yaml</sub>
      </td>
      <td align="center">
        <img src="docs/images/settings-light.png" alt="Nexus. Settings & Languages (Light)" width="250" /><br />
        <sub><b>Settings</b> · Light Mode &amp; Languages</sub>
      </td>
    </tr>
  </table>
</div>

---

## Key Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎨 Material 3 Expressive &amp; 6 Languages</h3>
      Compact 410×580 frameless window, dark &amp; light tonal surfaces, frosted glass top/bottom bars, smooth symmetric icon shape-morphing, Reduced Motion toggle, and built-in localization: <b>English, Русский, Українська, 简体中文, Español, Deutsch</b>.
    </td>
    <td width="50%" valign="top">
      <h3>⬇️ Decoupled Core Auto-Download</h3>
      <code>Nexus.</code> ships without an embedded core binary. On first run (or via <b>Settings → NexusCore (GitHub)</b>), it fetches <code>NexusCore-windows-x64.exe</code> from <a href="https://github.com/Haruxa/nexus-core">Haruxa/nexus-core</a> Releases, verifies its SHA256 against <code>SHA256SUMS.txt</code> (fail-closed), and starts it immediately.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>✈️ One-Click TG WS + CF-Proxy</h3>
      Controls the native Rust MTProto → WebSocket + Cloudflare Proxy (<code>127.0.0.1:1443</code>) inside <code>NexusCore.exe</code>: live connection/traffic counters (<code>WS / CF / TCP</code>), secret rotation, automatic WSS 443 → WS 80 fallback, and 1-click <code>tg://proxy</code> launch in Telegram Desktop.
    </td>
    <td width="50%" valign="top">
      <h3>📄 Drag-and-Drop Clash Party <code>.yaml</code></h3>
      Drop any Clash Party / Mihomo <code>.yaml</code> override file straight onto the Rules list: preview converted domain/IP-CIDR/port/DNS rules, inspect honest warnings for unsupported entries, and apply with 1 click.
    </td>
  </tr>
</table>

---

## How the Two-Repo Architecture Works

**Nexus.** splits the desktop client and the core engine cleanly — just like `clash-party` and `mihomo`:

1. **[Haruxa/nexus-desktop](https://github.com/Haruxa/nexus-desktop)** — lightweight Tauri 2 + Svelte 5 desktop app (`Nexus.exe`), completely decoupled from the core source tree.
2. **[Haruxa/nexus-core](https://github.com/Haruxa/nexus-core)** — standalone Rust core daemon (`NexusCore.exe`), native DPI-bypass engine (`nexus-engine`), CLI (`nexusctl.exe`), Clash YAML converter, and native TG WS + CF-Proxy.
3. On launch, `Nexus.exe` searches for `NexusCore.exe` in:
   - `%LOCALAPPDATA%\NexusCore\bin\NexusCore.exe` (downloaded & SHA256-verified from GitHub Releases)
   - next to `Nexus.exe` (portable side-by-side mode)
   - `NEXUS_CORE_BIN` environment override
4. Every sidecar launch generates a fresh 256-bit per-session `NEXUS_API_TOKEN`, starts `NexusCore.exe` on an ephemeral `127.0.0.1` port (`--port 0 --ready-json --exit-on-stdin-eof`), and automatically terminates the core when `Nexus.exe` exits.

---

## Stack & Upstream Provenance

| Layer | Technology / Source | License |
|---|---|---|
| **UI** | Svelte 5 + TypeScript + Vite 6 + Vitest | `MIT` |
| **Desktop Host** | Tauri 2 (`src-tauri`) + Rust + `reqwest` (`rustls-tls`) + `sha2` | `MIT / Apache-2.0` |
| **Core Daemon** | [Haruxa/nexus-core](https://github.com/Haruxa/nexus-core) (`NexusCore.exe`, `nexusctl.exe`) | `GPL-3.0-only` |
| **Bypass Strategies & Engines (via core)** | [Flowseal 2.0.0](https://github.com/Flowseal/zapret-discord-youtube) · [Zapret2 v1.0.7](https://github.com/bol-van/zapret2) · [WinDivert v2.2.2](https://github.com/basil00/WinDivert) · [Flowseal/tg-ws-proxy](https://github.com/Flowseal/tg-ws-proxy) · [Mihomo v1.19.34](https://github.com/MetaCubeX/mihomo) | `MIT / LGPL-3.0 / GPL-3.0` |

---

## Project Rules & Security Policy

1. **Strict SHA256 verification (fail-closed):** No downloaded core binary is ever written or launched unless its hash matches `SHA256SUMS.txt` from the configured GitHub release.
2. **Allowlisted deep-links:** Only validated `tg://proxy?server=127.0.0.1&port=...&secret=...` URIs may be launched via the OS shell — arbitrary commands and URLs are rejected.
3. **Zero external binaries in Git:** `NexusCore.exe`, `winws2.exe`, `WinDivert64.sys`, and installers are never committed to this repository.
4. **Offline-first UI:** Bundled fonts, local SQLite snapshots, and zero telemetry by default.

---

## Build from Source

```powershell
# 1. Install frontend dependencies
npm ci

# 2. Typecheck, unit tests (incl. 6-language i18n checks), and bundle
npm run check
npm test
npm run build

# 3. Rust host checks & tests
Set-Location src-tauri
cargo fmt --all -- --check
cargo clippy --all-targets -- -D warnings
cargo test

# 4. Build standalone Windows desktop binary
Set-Location ..
npm run tauri -- build --no-bundle
```

Core release repository configuration lives in [`src-tauri/core-source.json`](src-tauri/core-source.json) (`Haruxa/nexus-core`).

---

## License

**Nexus.** is licensed under the **GNU General Public License v3.0 (`GPL-3.0-only`)**. See [`LICENSE`](LICENSE) for the full text.
