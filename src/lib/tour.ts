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
      body: 'Open-source DPI bypass powered by native Rust NexusEngine (plus optional Zapret2). Every binary is SHA256-verified.',
      hint: '1/4 · Zero telemetry · GPL-3.0',
    },
    {
      id: 'power',
      title: 'One expressive control',
      body: 'Tap the center button to start or stop. Nexus. always shows live verified state without faking connectivity.',
      hint: '2/4 · Tap YouTube, Discord, or Telegram to probe or enable TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Strategies, SNI mask & rules',
      body: 'Pick one of 4 presets, customize your SNI masquerade domain, add .exe game/app rules, or drop Clash .yaml files.',
      hint: '3/4 · PROCESS-NAME, DOMAIN-SUFFIX, IP-CIDR, DST-PORT supported',
    },
    {
      id: 'connect',
      title: 'Ready to go',
      body: 'Customize dark/light themes and accent colors from the top bar. Settings and backups stay locally in SQLite.',
      hint: '4/4 · Re-open this guide anytime in Settings',
    },
  ],
  ru: [
    {
      id: 'welcome',
      title: 'Добро пожаловать в Nexus.',
      body: 'Открытый клиент обхода DPI со встроенным Rust-движком NexusEngine (и опциональным Zapret2). Все файлы проверяются по SHA256.',
      hint: '1/4 · Без телеметрии · GPL-3.0',
    },
    {
      id: 'power',
      title: 'Одна кнопка запуска',
      body: 'Нажмите по центру, чтобы включить или выключить ядро. Статус всегда реальный, без поддельных индикаторов.',
      hint: '2/4 · Клик по YouTube, Discord или Telegram запускает проверку или TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Стратегии, маска SNI и правила',
      body: 'Выберите один из 4 пресетов, настройте свой домен маскировки, добавьте правила по .exe для игр или импортируйте Clash .yaml.',
      hint: '3/4 · Поддержка PROCESS-NAME, DOMAIN-SUFFIX, IP-CIDR, DST-PORT',
    },
    {
      id: 'connect',
      title: 'Всё готово',
      body: 'Меняйте тёмную/светлую тему и акцентные цвета прямо в верхней панели. Снимки и настройки хранятся локально в SQLite.',
      hint: '4/4 · Гайд всегда доступен в «Параметрах»',
    },
  ],
  uk: [
    {
      id: 'welcome',
      title: 'Ласкаво просимо до Nexus.',
      body: 'Відкритий клієнт обходу DPI із вбудованим Rust-рушієм NexusEngine (та опційним Zapret2). Усі файли перевіряються за SHA256.',
      hint: '1/4 · Без телеметрії · GPL-3.0',
    },
    {
      id: 'power',
      title: 'Одна кнопка запуску',
      body: 'Натисніть у центрі для запуску або зупинки ядра. Статус завжди чесний і реальний.',
      hint: '2/4 · Клік по YouTube, Discord чи Telegram запускає тест або TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Стратегії, маска SNI та правила',
      body: 'Обирайте один із 4 пресетів, змінюйте домен маскування, додавайте .exe правила для ігор або імпортуйте Clash .yaml.',
      hint: '3/4 · Підтримка PROCESS-NAME, DOMAIN-SUFFIX, IP-CIDR, DST-PORT',
    },
    {
      id: 'connect',
      title: 'Усе готово',
      body: 'Налаштовуйте теми та акцентні кольори з верхньої панелі. Усі знімки зберігаються локально в SQLite.',
      hint: '4/4 · Гайд доступний у «Параметрах»',
    },
  ],
  zh: [
    {
      id: 'welcome',
      title: '欢迎使用 Nexus.',
      body: '内置原生 Rust NexusEngine（可选 Zapret2）的开源 DPI 绕过客户端，所有文件均经 SHA256 严格校验。',
      hint: '1/4 · 零遥测 · GPL-3.0',
    },
    {
      id: 'power',
      title: '一键启停核心',
      body: '点击中央按钮即可启停核心。界面始终如实展示实时状态。',
      hint: '2/4 · 点击 YouTube、Discord 或 Telegram 可检测连通性或启用 TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: '策略、SNI 伪装与规则',
      body: '选择 4 套精选预设、自定义 SNI 伪装域名、添加 .exe 游戏/应用规则或拖入 Clash .yaml。',
      hint: '3/4 · 支持 PROCESS-NAME、DOMAIN-SUFFIX、IP-CIDR、DST-PORT',
    },
    {
      id: 'connect',
      title: '准备就绪',
      body: '可从顶栏切换深浅主题与强调色。所有设置与快照保存在本地 SQLite。',
      hint: '4/4 · 随时可在「设置」重看指南',
    },
  ],
  es: [
    {
      id: 'welcome',
      title: 'Bienvenido a Nexus.',
      body: 'Cliente abierto de bypass DPI con motor nativo Rust NexusEngine (y Zapret2 opcional). Todo verificado con SHA256.',
      hint: '1/4 · Sin telemetría · GPL-3.0',
    },
    {
      id: 'power',
      title: 'Un botón central',
      body: 'Pulsa al centro para activar o detener el núcleo. El estado mostrado es siempre real.',
      hint: '2/4 · Pulsa YouTube, Discord o Telegram para probar o abrir TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Estrategias, SNI y reglas',
      body: 'Elige entre 4 perfiles, personaliza tu dominio SNI, añade reglas .exe para juegos o arrastra archivos Clash .yaml.',
      hint: '3/4 · Soporta PROCESS-NAME, DOMAIN-SUFFIX, IP-CIDR, DST-PORT',
    },
    {
      id: 'connect',
      title: 'Todo listo',
      body: 'Personaliza tema claro/oscuro y colores de acento desde la barra superior. Copias guardadas localmente en SQLite.',
      hint: '4/4 · Reabre esta guía en Ajustes',
    },
  ],
  de: [
    {
      id: 'welcome',
      title: 'Willkommen bei Nexus.',
      body: 'Open-Source-DPI-Bypass mit nativer Rust-Engine NexusEngine (plus optionalem Zapret2). Jede Datei per SHA256 geprüft.',
      hint: '1/4 · Keine Telemetrie · GPL-3.0',
    },
    {
      id: 'power',
      title: 'Ein zentraler Schalter',
      body: 'Tippe in die Mitte zum Starten oder Stoppen. Nexus. zeigt stets den echten Live-Status.',
      hint: '2/4 · Tippe auf YouTube, Discord oder Telegram für Tests oder TG WS Proxy',
    },
    {
      id: 'flowseal',
      title: 'Strategien, SNI & Regeln',
      body: 'Wähle 1 von 4 Presets, passe die SNI-Tarnung an, erstelle .exe-Spielregeln oder ziehe Clash-.yaml-Dateien hinein.',
      hint: '3/4 · PROCESS-NAME, DOMAIN-SUFFIX, IP-CIDR, DST-PORT',
    },
    {
      id: 'connect',
      title: 'Einsatzbereit',
      body: 'Hell/Dunkel-Modus und Akzentfarben direkt in der oberen Leiste wechseln. Backups liegen lokal in SQLite.',
      hint: '4/4 · Anleitung jederzeit in Optionen öffnen',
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
