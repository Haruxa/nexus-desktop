# Nexus. Addons API (`.nexus` Format v1)

**Nexus.** supports lightweight single-file `.nexus` addons that can customize the UI (CSS, themes, ambient effects, buttons, live widgets) and integrate with `NexusCore` (strategies, SNI masking, benchmarks, live connections, and Mihomo rules).

---

## 1. Where Addons Are Stored

All installed addons live in:

```text
%LOCALAPPDATA%\NexusCore\addons\
```

- Drop any valid `*.nexus` file into this folder and click **Refresh** in **Rules → Addons** (or open the folder directly via the folder button in the Addons sheet).
- Enabled/disabled state is stored in `state.json` inside the same folder.
- Newly installed addons start **disabled** until you toggle them ON.

---

## 2. `.nexus` Package Format (Schema v1)

A `.nexus` file is a UTF-8 JSON document (max **512 KiB**):

```json
{
  "format": "nexus-addon",
  "api_version": 1,
  "id": "my-cool-addon",
  "name": "My Cool Addon",
  "version": "1.0.0",
  "author": "YourName",
  "category": "visual",
  "description": "Short 1-2 line description shown in Nexus.",
  "permissions": ["ui:css", "ui:widgets", "ui:actions", "state:read", "core:strategy", "storage"],
  "styles": "/* Optional CSS automatically injected while enabled */",
  "script": "/* Optional JavaScript module body receiving the `nexus` SDK */"
}
```

### Field Validation Rules
| Field | Requirement |
| --- | --- |
| `format` | Must be `"nexus-addon"` |
| `api_version` | Must be `1` |
| `id` | `2..=48` chars, lowercase ASCII `a-z`, `0-9`, `-`, `_` only |
| `name` | `1..=80` chars |
| `version` | `1..=32` chars (semver recommended) |
| `category` | `"visual"` or `"functional"` (free-form short tag) |
| `styles` | Optional CSS string (auto-removed when addon is disabled) |
| `script` | Optional JS code executed with `'use strict'` and `nexus` SDK object |

---

## 3. Runtime SDK (`nexus` Object)

Every enabled addon script receives a single scoped `nexus` API object (raw API Bearer tokens are **never** exposed to addons).

### `nexus.addon`
```ts
nexus.addon.id      // string
nexus.addon.name    // string
nexus.addon.version // string
```

### `nexus.ui`
```ts
// Inject extra CSS dynamically (auto-cleaned on disable)
nexus.ui.injectCSS(css: string): void;

// Add a native M3 Expressive button to Topbar, Home, or Rules
nexus.ui.addButton({
  id: 'my-btn',
  slot: 'topbar' | 'home' | 'rules',
  label: '✦',
  subtitle?: 'Tooltip or sub-label',
  tone?: 'primary' | 'tonal' | 'surface',
  onClick: () => void | Promise<void>,
});
nexus.ui.removeButton(id: string): void;

// Render a live expressive widget card on Home or Rules
nexus.ui.addWidget({
  id: 'my-widget',
  slot: 'home' | 'rules',
  title: 'Widget Title',
  subtitle?: 'Live subtitle',
  badges: [{ label: '62 ms', tone: 'ok' | 'warn' | 'accent' | 'neutral' }],
  actions: [{ label: 'Run', onClick: () => void | Promise<void> }],
});

// Update widget fields live without recreating it
nexus.ui.updateWidget(id: string, patch: { title?, subtitle?, badges?, actions? }): void;
nexus.ui.removeWidget(id: string): void;

// Show a Nexus toast notification
nexus.ui.toast(message: string): void;

// Switch light/dark mode or accent palette ('sakura'|'ocean'|'emerald'|'amber'|'violet'|'mono')
nexus.ui.setTheme({ light?: boolean, accent?: string }): void;
```

### `nexus.state`
```ts
const st = nexus.state.get();
// {
//   connected, coreState, selectedEngine, presetId, fakeSni, mode,
//   rulesCount, activeFlows, services, stats, themeLight, themeAccent, lang
// }

const unsubscribe = nexus.state.subscribe((nextState) => {
  // called whenever core telemetry, health, or theme updates
});
```

### `nexus.core`
```ts
await nexus.core.togglePower();                 // Start or stop active engine
await nexus.core.setStrategy('ttl_bypass');     // Switch NexusEngine preset atomically
await nexus.core.setMaskSni('vkplay.ru');       // Switch TLS/QUIC SNI masquerade domain
await nexus.core.probeHealth();                 // Run TLS 443 probe (YouTube/Discord/TG)
const sites = await nexus.core.runBenchmark();  // 6-site TLS 443 latency benchmark
const conns = await nexus.core.getConnections();// Read live Conntrack flows
await nexus.core.addRule({                      // Add validated Mihomo rule
  id: 'my-rule-1',
  action: 'zapret2', // 'zapret2' | 'direct' | 'block'
  app: 'RobloxPlayerBeta.exe'
});
```

### `nexus.storage` (Isolated Per-Addon Persistence)
```ts
const val = nexus.storage.get('myKey', 'defaultValue');
nexus.storage.set('myKey', { enabled: true });
nexus.storage.remove('myKey');
```

### `nexus.timers` & `nexus.onUnload` (Leak-Free Lifecycle)
All timers created via `nexus.timers` and callbacks passed to `nexus.onUnload` are automatically cleaned up when the user disables or deletes the addon.

```ts
const id = nexus.timers.setInterval(() => {
  // runs every 2000ms (min clamped to 250ms)
}, 2000);

nexus.onUnload(() => {
  // remove custom DOM attributes or subscriptions
});
```

---

## 4. Setting Up a GitHub Addon Marketplace Repo

By default Nexus. fetches the marketplace catalog from:

```text
https://raw.githubusercontent.com/Haruxa/nexus-addons/main/index.json
```

(Users can switch to any public `owner/repo` right inside the Marketplace dialog.)

### Repository Layout
```text
nexus-addons/
├── index.json
└── addons/
    ├── aurora-glass.nexus
    └── quick-ops-hud.nexus
```

### `index.json` Format
```json
{
  "version": 1,
  "addons": [
    {
      "id": "aurora-glass",
      "name": "Aurora Glass UI",
      "version": "1.0.0",
      "author": "Nexus Team",
      "category": "visual",
      "description": "Atmospheric accent-reactive aurora backdrop, specular borders, and pulsing halo.",
      "permissions": ["ui:css", "ui:actions", "storage"],
      "file": "addons/aurora-glass.nexus",
      "sha256": "<64-char lowercase SHA256 of addons/aurora-glass.nexus>"
    }
  ]
}
```

When a user clicks **Install**, Nexus. downloads the `.nexus` file over HTTPS, verifies `sha256` fail-closed (if declared), validates the `.nexus` schema, and saves it to `%LOCALAPPDATA%\NexusCore\addons\{id}.nexus`.

---

## 5. Official Reference Examples

Check the 2 bundled reference addons included in this repository:
- [`addons/aurora-glass.nexus`](../addons/aurora-glass.nexus) — **Visual addon**: dynamic accent-reactive aurora backdrop, specular borders, pulsing connected halo, and a 3-mode topbar toggle (`Subtle` / `Vibrant` / `Ultra`).
- [`addons/quick-ops-hud.nexus`](../addons/quick-ops-hud.nexus) — **Functional addon**: live packet/s + flows + SNI + ping HUD widget on Home with 1-click SNI rotation, TLS ping test, and instant Roblox rule button.
