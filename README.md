<div align="center">

# nexus-desktop

**Компактный десктопный клиент для [nexus-core](https://github.com/Haruxa/nexus-core) в стиле Material 3 Expressive (Svelte 5 + TypeScript + Tauri 2).**

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](LICENSE)
[![Svelte 5](https://img.shields.io/badge/Svelte-5-FF3E00.svg)](package.json)
[![Tauri 2](https://img.shields.io/badge/Tauri-2-24C8DB.svg)](src-tauri/Cargo.toml)
[![Core Repo](https://img.shields.io/badge/Core-Haruxa%2Fnexus--core-ff9bc2.svg)](https://github.com/Haruxa/nexus-core)

</div>

---

## Скриншоты интерфейса

<div align="center">
  <table>
    <tr>
      <td align="center">
        <img src="docs/images/home-dark.png" alt="Nexus Desktop — Главный экран (тёмная тема)" width="300" />
        <br />
        <sub><b>Главная (Тёмная тема)</b> — парящие панели с блюром, кнопка питания, быстрая группа действий</sub>
      </td>
      <td align="center">
        <img src="docs/images/settings-light.png" alt="Nexus Desktop — Параметры (светлая тема)" width="300" />
        <br />
        <sub><b>Параметры (Светлая тема)</b> — тональные поверхности M3 Expressive и матовый блюр при прокрутке</sub>
      </td>
    </tr>
  </table>
</div>

---

## Возможности клиента

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎨 Material 3 Expressive + Frosted Blur</h3>
      Компактное окно <code>410×580</code> без системной рамки, парящие верхняя шапка и нижняя навигация с <code>backdrop-filter: blur</code>, тональные роли M3, тёмная и светлая темы, симметричные Connected Button Groups и полная поддержка <code>prefers-reduced-motion</code>.
    </td>
    <td width="50%" valign="top">
      <h3>🔄 Sidecar-архитектура и автозагрузка ядра</h3>
      Клиент полностью отделён от исходников ядра и запускает <code>nexusd.exe</code> из <a href="https://github.com/Haruxa/nexus-core">Haruxa/nexus-core</a> как sidecar. Если ядро ещё не установлено, клиент сам скачает релиз с GitHub, проверит <code>SHA256SUMS.txt</code> (fail-closed) и запустит его без перезапуска окна.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>✈️ Встроенный TG WS Proxy</h3>
      Управление локальным MTProto → WSS прокси (<code>127.0.0.1:1443</code>) прямо из приложения: живая статистика, выбор порта, TCP fallback, смена секрета, фильтр логов <code>TG WS</code> и подключение Telegram Desktop в 1 клик по <code>tg://proxy</code>.
    </td>
    <td width="50%" valign="top">
      <h3>📄 Импорт <code>.yaml</code> из Clash Party / Mihomo</h3>
      Перетаскивание (drag-and-drop) или вставка override-файлов <code>.yaml</code> прямо на вкладке «Правила» с предпросмотром, автоопределением DNS (DoH/DoT), честным отчётом о пропущенных <code>PROCESS-NAME</code> / <code>.mrs</code> и откатом через «Резервные копии».
    </td>
  </tr>
</table>

---

## Что использовано (стек и зависимости)

| Слой | Технологии | Назначение |
|---|---|---|
| **Frontend UI** | **Svelte 5**, **TypeScript**, **Vite 6**, **Vitest** | Реактивный интерфейс Material 3 Expressive, клиент локального API `/v1` |
| **Desktop Shell** | **Tauri 2 (Rust)**, WebView2 | Лёгкая нативная оболочка без Electron, управление sidecar-процессом `nexusd.exe` |
| **Core Downloader** | `reqwest` (native-tls) + `sha2` | Fail-closed загрузка и SHA256-проверка `nexusd-windows-x64.exe` из GitHub Releases |
| **Ядро** | **[Haruxa/nexus-core](https://github.com/Haruxa/nexus-core)** | Отдельный репозиторий с `nexusd`, Zapret2/Flowseal адаптером, TG WS Proxy и Clash YAML конвертером |
| **Типографика** | Google Sans Bold (bundled `.woff2`) + Segoe UI Variable | Офлайн-отрисовка кириллицы и латиницы без внешних CDN |

---

## Правила и гарантии безопасности

1. **Строгий loopback и изоляция токена:** при каждом запуске хост генерирует одноразовый 64-hex `NEXUS_API_TOKEN` и передаёт его в `nexusd.exe` исключительно через переменную окружения (не через аргументы командной строки и не в stdout).
2. **Обязательная проверка SHA256 при скачивании ядра:** загрузчик обращается только по HTTPS к allowlist-доменам GitHub (`api.github.com`, `github.com`, `*.githubusercontent.com`) и **отклоняет** бинарник при отсутствии или несовпадении SHA256.
3. **Безопасное открытие `tg://` ссылок:** команда `open_tg_proxy_link` пропускает строго только `tg://proxy?server=127.0.0.1&port=<1024..65535>&secret=dd<32hex>` без вызова shell.
4. **Честное отображение состояния:** отсутствие ядра или сбой бэкенда всегда показываются явно (без фейкового «зелёного» статуса). Телеметрия отсутствует.
5. **Чистый репозиторий:** в git не коммитятся `.exe`/`.dll`/`.sys`, токены, логи и дампы трафика.

---

## Как клиент находит ядро (`nexusd.exe`)

1. Переменная окружения `NEXUS_CORE_BIN`
2. Рядом с `NexusCore.exe` (`<папка>\nexusd.exe` или `<папка>\bin\nexusd.exe`)
3. `%LOCALAPPDATA%\NexusCore\bin\nexusd.exe` (сюда клиент сам докачивает проверенное ядро из `Haruxa/nexus-core`)

Источник по умолчанию задан в [`src-tauri/core-source.json`](src-tauri/core-source.json) (`Haruxa/nexus-core`) и может быть изменён в UI (**Параметры → Ядро nexus-core (GitHub)**).

---

## Локальная сборка

```powershell
npm ci
npm run check
npm test
npm run build
npm run tauri -- build --no-bundle
```

---

## Лицензия

Проект распространяется под лицензией **GNU General Public License v3.0 (`GPL-3.0-only`)**. Полный текст см. в файле [`LICENSE`](LICENSE).
Эталон дизайна интерфейса: [`DESIGN.md`](DESIGN.md) и [`design/expressive-motion.html`](design/expressive-motion.html).
