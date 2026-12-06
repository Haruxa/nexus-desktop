# Nexus Desktop (`nexus-desktop`)

Компактный десктопный клиент для **`nexus-core`** в стиле **Material 3 Expressive** (Svelte 5 + TypeScript + Vite + Tauri 2, окно `410×580`).

Клиент полностью отделён от исходников ядра и запускает бинарник **`nexusd.exe`** из репозитория `nexus-core` как sidecar-процесс, общаясь с ним строго по локальному `/v1` HTTP/WebSocket API (по аналогии со связкой `clash-party` + `mihomo`).

## Как клиент находит и докачивает ядро (`nexusd.exe`)
При старте `NexusCore.exe` ищет `nexusd.exe` в следующем порядке:
1. Переменная окружения `NEXUS_CORE_BIN`
2. Рядом с `NexusCore.exe` (`<папка>\nexusd.exe` или `<папка>\bin\nexusd.exe`)
3. `%LOCALAPPDATA%\NexusCore\bin\nexusd.exe`

Если пользователь скачал только `NexusCore.exe` с GitHub Releases (без `nexusd.exe`), клиент открывается штатно и предлагает в 1 клик **«Скачать ядро nexus-core с GitHub»**:
- Источник задаётся в [`src-tauri/core-source.json`](src-tauri/core-source.json) (по умолчанию `nexus-core/nexus-core`, можно переопределить в UI или через `NEXUS_CORE_REPO`).
- Загрузчик обращается только по HTTPS к allowlist-доменам GitHub, скачивает `nexusd-windows-x64.exe` и `SHA256SUMS.txt` (или сверяет `digest` релиза / `pinned_sha256`), **отклоняет бинарник при отсутствии или несовпадении SHA256**, атомарно устанавливает его в `%LOCALAPPDATA%\NexusCore\bin\nexusd.exe` и сразу запускает ядро без перезапуска клиента.

Клиент генерирует случайный per-session `NEXUS_API_TOKEN`, передаёт его дочернему `nexusd.exe` только через переменную окружения, получает адрес `http://127.0.0.1:<port>` через `--ready-json` и аккуратно завершает `nexusd.exe` при закрытии окна.

## Локальная разработка и сборка

```powershell
npm ci
npm run check
npm test
npm run build
npm run tauri -- build --no-bundle
```

Готовый клиент собирается в `src-tauri/target/release/nexus-desktop-host.exe`. Положите рядом `nexusd.exe` из `nexus-core` — и приложение готово к запуску.

## Дизайн и лицензия
- Эталон внешнего вида: [design/expressive-motion.html](design/expressive-motion.html) и [DESIGN.md](DESIGN.md).
- Руководство пользователя: [USER_GUIDE.md](USER_GUIDE.md).
- Лицензия: **GPL-3.0-only** ([LICENSE](LICENSE)).
