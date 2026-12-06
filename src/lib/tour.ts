import type { Locale } from './i18n';

export interface TourStep {
  id: string;
  title: string;
  body: string;
  hint: string;
}

export const TOUR_STORAGE_KEY = 'nexus.onboarding.completed.v1';

const TOUR_BY_LOCALE: Record<Locale, readonly TourStep[]> = {
  en: [
    {
      id: 'welcome',
      title: 'Welcome to Nexus.',
      body: 'A clean, open-source DPI bypass and routing client powered by Zapret2 and Flowseal 2.0.0. Every downloaded binary and strategy archive is verified via SHA256.',
      hint: 'Step 1 of 4 · Zero background telemetry, GPL-3.0 open source',
    },
    {
      id: 'power',
      title: 'One expressive power control',
      body: 'Tap the center button to start or stop the core. Nexus. always displays the honest live state: Disconnected, Starting, Connected, or Core Error.',
      hint: 'Step 2 of 4 · Click YouTube, Discord, or Telegram to probe reachability or enable TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Strategies, TG WS & Clash .yaml rules',
      body: 'In the Rules tab you can switch Flowseal 2.0.0 strategies, generate custom Zapret2 strategies, turn on the built-in TG WS Proxy, or drop a Clash Party .yaml override file.',
      hint: 'Step 3 of 4 · Imported .bat and .yaml files are parsed statically without executing scripts',
    },
    {
      id: 'connect',
      title: 'Ready to go',
      body: 'Your settings and revisions are stored locally in SQLite. You can switch languages, update Nexus. Core from GitHub, or roll back snapshots anytime in Settings.',
      hint: 'Step 4 of 4 · Re-open this guide anytime in Settings',
    },
  ],
  ru: [
    {
      id: 'welcome',
      title: 'Добро пожаловать в Nexus.',
      body: 'Это компактное и безопасное приложение для обхода блокировок на базе Zapret2. Оно скачивает официальные стратегии Flowseal 2.0.0 и проверяет каждый файл по SHA256.',
      hint: 'Шаг 1 из 4 · Без скрытой телеметрии, открытый код GPL-3.0',
    },
    {
      id: 'power',
      title: 'Одна большая кнопка запуска',
      body: 'Нажмите кнопку по центру экрана, чтобы включить или выключить ядро. Nexus. всегда показывает реальный статус: Отключено, Запуск…, Подключено или Ошибка.',
      hint: 'Шаг 2 из 4 · Кликните на YouTube, Discord или Telegram для проверки или настройки TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Стратегии, TG WS и Clash .yaml',
      body: 'Во вкладке «Правила» можно выбрать профиль Flowseal 2.0.0, собрать свою стратегию, включить встроенный TG WS Proxy или перетащить .yaml правила из Clash Party.',
      hint: 'Шаг 3 из 4 · Файлы .bat и .yaml разбираются статически — чужие скрипты не запускаются',
    },
    {
      id: 'connect',
      title: 'Всё готово к работе',
      body: 'Настройки и снимки сохраняются локально в SQLite. В «Параметрах» можно сменить язык, обновить ядро с GitHub или откатиться к рабочей конфигурации.',
      hint: 'Шаг 4 из 4 · Этот гайд можно открыть снова в любой момент в «Параметрах»',
    },
  ],
  uk: [
    {
      id: 'welcome',
      title: 'Ласкаво просимо до Nexus.',
      body: 'Компактний відкритий клієнт для обходу блокувань на базі Zapret2 та Flowseal 2.0.0 із перевіркою кожного файлу за SHA256.',
      hint: 'Крок 1 із 4 · Без телеметрії, ліцензія GPL-3.0',
    },
    {
      id: 'power',
      title: 'Одна головна кнопка запуску',
      body: 'Натисніть кнопку в центрі екрана, щоб увімкнути або вимкнути ядро. Nexus. завжди показує чесний реальний статус.',
      hint: 'Крок 2 із 4 · Натисніть на YouTube, Discord або Telegram для перевірки або TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Стратегії, TG WS та Clash .yaml',
      body: 'У вкладці «Правила» обирайте стратегії Flowseal 2.0.0, вмикайте вбудований TG WS Proxy або перетягуйте .yaml правила з Clash Party.',
      hint: 'Крок 3 із 4 · Файли .bat та .yaml аналізуються статично без виконання скриптів',
    },
    {
      id: 'connect',
      title: 'Усе готово до роботи',
      body: 'Усі налаштування зберігаються локально в SQLite. У «Параметрах» можна змінити мову, оновити ядро з GitHub або зробити відкат.',
      hint: 'Крок 4 із 4 · Гайд завжди доступний у «Параметрах»',
    },
  ],
  zh: [
    {
      id: 'welcome',
      title: '欢迎使用 Nexus.',
      body: '基于 Zapret2 与 Flowseal 2.0.0 的开源桌面客户端，所有核心二进制文件与策略均经过 SHA256 严格校验。',
      hint: '第 1 步（共 4 步）· 零后台遥测，GPL-3.0 开源',
    },
    {
      id: 'power',
      title: '一键启停核心',
      body: '点击中央按钮即可启动或停止核心。Nexus. 始终如实展示实时状态，绝不伪造连接结果。',
      hint: '第 2 步（共 4 步）· 点击 YouTube、Discord 或 Telegram 可检测连通性或启用 TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: '策略、TG WS 与 Clash .yaml 规则',
      body: '在「规则」页切换 Flowseal 2.0.0 策略、使用智能策略生成器、开启内置 TG WS Proxy，或直接拖入 Clash Party .yaml 规则文件。',
      hint: '第 3 步（共 4 步）· 所有 .bat 和 .yaml 均为静态解析，不执行外部脚本',
    },
    {
      id: 'connect',
      title: '准备就绪',
      body: '所有配置与版本快照均本地保存于 SQLite。随时可在「设置」切换语言、从 GitHub 更新核心或一键回滚。',
      hint: '第 4 步（共 4 步）· 可在「设置」中随时重新打开本指南',
    },
  ],
  es: [
    {
      id: 'welcome',
      title: 'Bienvenido a Nexus.',
      body: 'Cliente de código abierto basado en Zapret2 y Flowseal 2.0.0 con verificación SHA256 obligatoria para cada binario y estrategia.',
      hint: 'Paso 1 de 4 · Sin telemetría oculta, licencia GPL-3.0',
    },
    {
      id: 'power',
      title: 'Un único botón central',
      body: 'Pulsa el botón central para encender o apagar el núcleo. Nexus. siempre muestra el estado real sin simulaciones.',
      hint: 'Paso 2 de 4 · Pulsa YouTube, Discord o Telegram para probar acceso o activar TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Estrategias, TG WS y Clash .yaml',
      body: 'En la pestaña Reglas puedes cambiar perfiles Flowseal 2.0.0, activar el TG WS Proxy integrado o arrastrar archivos .yaml de Clash Party.',
      hint: 'Paso 3 de 4 · Los archivos .bat y .yaml se analizan de forma estática y segura',
    },
    {
      id: 'connect',
      title: 'Todo listo',
      body: 'Tus ajustes y copias se guardan localmente en SQLite. Cambia el idioma o actualiza Nexus. Core desde GitHub en Ajustes.',
      hint: 'Paso 4 de 4 · Puedes reabrir esta guía cuando quieras en Ajustes',
    },
  ],
  de: [
    {
      id: 'welcome',
      title: 'Willkommen bei Nexus.',
      body: 'Kompakter Open-Source-Client auf Basis von Zapret2 und Flowseal 2.0.0 mit strikter SHA256-Prüfung für jede Datei.',
      hint: 'Schritt 1 von 4 · Keine Telemetrie, GPL-3.0 Open Source',
    },
    {
      id: 'power',
      title: 'Ein zentraler Schalter',
      body: 'Tippe auf den zentralen Button zum Starten oder Stoppen des Kerns. Nexus. zeigt immer den echten Live-Status.',
      hint: 'Schritt 2 von 4 · Klicke auf YouTube, Discord oder Telegram für Tests oder TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Strategien, TG WS & Clash .yaml',
      body: 'Im Tab „Regeln“ wechselst du Flowseal-2.0.0-Profile, startest den eingebauten TG WS Proxy oder ziehst Clash-Party-.yaml-Dateien hinein.',
      hint: 'Schritt 3 von 4 · .bat- und .yaml-Dateien werden rein statisch ohne Skriptausführung gelesen',
    },
    {
      id: 'connect',
      title: 'Einsatzbereit',
      body: 'Alle Einstellungen und Snapshots liegen lokal in SQLite. Sprache, GitHub-Kernupdates und Rollbacks findest du in den Optionen.',
      hint: 'Schritt 4 von 4 · Diese Anleitung lässt sich jederzeit in den Optionen erneut öffnen',
    },
  ],
};

export const TOUR_STEPS: readonly TourStep[] = TOUR_BY_LOCALE.en;

export function getTourSteps(locale: Locale): readonly TourStep[] {
  return TOUR_BY_LOCALE[locale] ?? TOUR_BY_LOCALE.en;
}

export function clampTourStep(index: number): number {
  if (index < 0) return 0;
  if (index >= TOUR_STEPS.length) return TOUR_STEPS.length - 1;
  return index;
}
