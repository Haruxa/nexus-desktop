export type Locale = 'en' | 'ru' | 'uk' | 'zh' | 'es' | 'de';

export interface LanguageOption {
  code: Locale;
  nativeName: string;
  englishName: string;
}

export const LANG_STORAGE_KEY = 'nexus.lang.v1';

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian' },
  { code: 'uk', nativeName: 'Українська', englishName: 'Ukrainian' },
  { code: 'zh', nativeName: '简体中文', englishName: 'Chinese (Simplified)' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German' },
];

export interface Messages {
  // Navigation & Window Chrome
  navHome: string;
  navRules: string;
  navSettings: string;
  themeToDark: string;
  themeToLight: string;
  windowMin: string;
  windowClose: string;
  close: string;

  // Core States
  stateDisconnected: string;
  stateStopped: string;
  stateStarting: string;
  stateRunning: string;
  stateDegraded: string;
  stateStopping: string;
  stateFaulted: string;

  subDisconnected: string;
  subStopped: string;
  subStarting: string;
  subRunning: string;
  subDegraded: string;
  subStopping: string;
  subFaulted: string;

  // Service Health
  svcUnknown: string;
  svcChecking: string;
  svcHealthy: string;
  svcDegraded: string;
  svcUnavailable: string;

  // Home Screen
  powerAria: string;
  footEngines: string;
  footDoctor: string;
  footLogs: string;
  downloadCoreBanner: string;
  downloadCoreBannerSub: string;
  downloadingCore: string;

  // Modes
  modeClassicTitle: string;
  modeClassicDesc: string;
  modeSmartTitle: string;
  modeSmartDesc: string;
  modeHybridTitle: string;
  modeHybridDesc: string;
  modeExpertTitle: string;
  modeExpertDesc: string;
  modeClassicShort: string;
  modeClassicShortSub: string;
  modeSmartShort: string;
  modeSmartShortSub: string;

  // DNS
  dnsSystem: string;
  dnsPlain: string;
  dnsDoh: string;
  dnsDot: string;

  // Rule Actions
  actionZapret2: string;
  actionMihomo: string;
  actionDirect: string;
  actionBlock: string;
  actionZapret2Desc: string;
  actionMihomoDesc: string;
  actionDirectDesc: string;
  actionBlockDesc: string;

  // Rules Tab
  rulesTitle: string;
  rulesSubtitle: string;
  activeStrategyKicker: string;
  profilesCountSuffix: string;
  downloadLabel: string;
  activeStrategyHint: string;
  defaultProfilePlaceholder: string;
  smartGenTitle: string;
  smartGenSub: string;
  tgwsBannerTitle: string;
  tgwsBannerRunning: string;
  tgwsBannerOff: string;
  offTag: string;
  bentoEngine: string;
  bentoEngineReady: string;
  bentoEngineMissing: string;
  bentoDns: string;
  bentoGaming: string;
  bentoGamingSub: string;
  bentoTestSite: string;
  bentoTestSiteSub: string;
  customRulesTitle: string;
  customRulesSub: string;
  addRuleBtn: string;
  rulesEmpty: string;
  rulesDefaultOther: string;

  // Settings Tab
  settingsTitle: string;
  settingsSubtitle: string;
  autoStartTitle: string;
  autoStartSub: string;
  lightThemeTitle: string;
  lightThemeSub: string;
  reducedMotionTitle: string;
  reducedMotionSub: string;
  languageTitle: string;
  languageSub: string;
  moreSection: string;
  coreGithubTitle: string;
  coreGithubInstalled: string;
  coreGithubMissing: string;
  logsTitle: string;
  logsSub: string;
  backupsTitle: string;
  backupsSub: string;
  advancedTitle: string;
  advancedSub: string;
  guideTitle: string;
  guideSub: string;
  aboutTitle: string;
  aboutSub: string;

  // Sheet Titles
  sheetModeChoice: string;
  sheetEngines: string;
  sheetDoctor: string;
  sheetDns: string;
  sheetProfiles: string;
  sheetRuleNew: string;
  sheetRuleEdit: string;
  sheetServiceCheck: string;
  sheetLogs: string;
  sheetHistory: string;
  sheetExplain: string;
  sheetAdvanced: string;
  sheetHybrid: string;
  sheetGaming: string;
  sheetStudio: string;
  sheetPacketLab: string;
  sheetMemory: string;
  sheetRadar: string;
  sheetPlugins: string;
  sheetGenerator: string;
  sheetTgWs: string;
  sheetClashImport: string;
  sheetCoreUpdate: string;
  sheetLanguage: string;
  sheetApiConfig: string;
  sheetAbout: string;

  // TG WS Proxy Sheet
  tgwsNote: string;
  tgwsRunningTitle: string;
  tgwsStoppedTitle: string;
  tgwsStoppedHint: string;
  tgwsAutoStartTitle: string;
  tgwsAutoStartSub: string;
  tgwsCfTitle: string;
  tgwsCfSub: string;
  tgwsCfDomainsLabel: string;
  tgwsCfDomainsPlaceholder: string;
  tgwsFallbackTitle: string;
  tgwsFallbackSub: string;
  tgwsStatConns: string;
  tgwsStatWsTcp: string;
  tgwsStatUp: string;
  tgwsStatDown: string;
  tgwsConnectBtn: string;
  tgwsStartConnectBtn: string;
  tgwsCopyLinkBtn: string;
  tgwsNewSecretBtn: string;
  tgwsPortLabel: string;
  tgwsApplyPortBtn: string;
  tgwsAdvancedTitle: string;
  enginesStatPackets: string;
  enginesStatDesync: string;
  enginesStatApps: string;
  enginesStatFlows: string;
  enginesPresetTitle: string;
  enginesNativeSub: string;
  enginesDownloadDriver: string;
  enginesDownloadingDriver: string;
  doctorSummaryOk: string;
  doctorSummaryWarn: string;
  doctorSummaryErr: string;
  doctorRerunAria: string;

  // Clash YAML Import Sheet
  clashNote: string;
  clashDropTitle: string;
  clashDropSub: string;
  clashPasteLabel: string;
  clashTargetZapret: string;
  clashTargetMihomo: string;
  clashModeReplace: string;
  clashModeMerge: string;
  clashApplyDnsTitle: string;
  clashApplyDnsSub: string;
  clashParseBtn: string;
  clashParsingBtn: string;
  clashStatConverted: string;
  clashStatDefault: string;
  clashStatDns: string;
  clashApplyCountBtn: string;

  // Core GitHub Updater Sheet
  coreUpdateNote: string;
  coreStatusLabel: string;
  coreStatusNotInstalled: string;
  coreShaVerified: string;
  coreRepoLabel: string;
  coreTagLabel: string;
  coreUpdateBtn: string;
  coreDownloadBtn: string;
  coreDownloadingBtn: string;

  // Common Buttons & Tour
  tourBack: string;
  tourNext: string;
  tourFinish: string;
  aboutBody: string;
  understood: string;
}

const EN: Messages = {
  navHome: 'Home',
  navRules: 'Rules',
  navSettings: 'Settings',
  themeToDark: 'Dark theme',
  themeToLight: 'Light theme',
  windowMin: 'Minimize',
  windowClose: 'Close',
  close: 'Close',

  stateDisconnected: 'Offline',
  stateStopped: 'Disconnected',
  stateStarting: 'Starting…',
  stateRunning: 'Connected',
  stateDegraded: 'Degraded',
  stateStopping: 'Stopping…',
  stateFaulted: 'Core Error',

  subDisconnected: 'Waiting for local NexusCore API',
  subStopped: 'Core is stopped',
  subStarting: 'Verifying manifest and starting backend…',
  subRunning: 'Verified backend is active',
  subDegraded: 'Backend running with warnings',
  subStopping: 'Stopping Nexus. processes…',
  subFaulted: 'Diagnostics required',

  svcUnknown: 'Not checked',
  svcChecking: 'Checking…',
  svcHealthy: 'Reachable',
  svcDegraded: 'Unstable',
  svcUnavailable: 'Unreachable',

  powerAria: 'Toggle NexusCore',
  footEngines: 'Engines',
  footDoctor: 'Doctor',
  footLogs: 'Logs',
  downloadCoreBanner: 'Download NexusCore from GitHub',
  downloadCoreBannerSub: 'Verifies SHA256 from release and starts NexusCore.exe automatically',
  downloadingCore: 'Downloading core…',

  modeClassicTitle: 'Classic mode',
  modeClassicDesc: 'Runs one selected Flowseal 2.0.0 strategy profile',
  modeSmartTitle: 'Smart mode',
  modeSmartDesc: 'Automatically tries a fallback profile on failures',
  modeHybridTitle: 'Hybrid mode',
  modeHybridDesc: 'Zapret2 + Mihomo with conflict checks',
  modeExpertTitle: 'Expert mode',
  modeExpertDesc: 'Manual parameters with strict validation',
  modeClassicShort: 'Classic',
  modeClassicShortSub: 'Single Flowseal profile',
  modeSmartShort: 'Smart',
  modeSmartShortSub: 'Auto-switch on error',

  dnsSystem: 'System',
  dnsPlain: 'Plain DNS',
  dnsDoh: 'DoH (HTTPS)',
  dnsDot: 'DoT (TLS)',

  actionZapret2: 'Bypass',
  actionMihomo: 'Proxy',
  actionDirect: 'Direct',
  actionBlock: 'Block',
  actionZapret2Desc: 'Route via DPI bypass (Zapret2)',
  actionMihomoDesc: 'Route via proxy backend (Mihomo)',
  actionDirectDesc: 'Direct connection without bypass',
  actionBlockDesc: 'Block connection completely',

  rulesTitle: 'Rules',
  rulesSubtitle: 'Bypass strategy, routing mode, and custom rules',
  activeStrategyKicker: 'Active strategy',
  profilesCountSuffix: 'profiles',
  downloadLabel: 'Download',
  activeStrategyHint: 'Click to change strategy or bypass engine',
  defaultProfilePlaceholder: 'Click to download Flowseal 2.0.0',
  smartGenTitle: 'Smart Strategy Generator',
  smartGenSub: 'Build a custom Zapret2 strategy or 3 variants in 1 click',
  tgwsBannerTitle: 'TG WS Proxy for Telegram',
  tgwsBannerRunning: 'Listening on {addr} · active: {active}',
  tgwsBannerOff: 'Local MTProto → WSS bridge on 127.0.0.1 with no external servers',
  offTag: 'Off',
  bentoEngine: 'Engine',
  bentoEngineReady: 'Zapret2 ready',
  bentoEngineMissing: 'Not loaded',
  bentoDns: 'DNS',
  bentoGaming: 'Gaming',
  bentoGamingSub: 'Direct route',
  bentoTestSite: 'Test site',
  bentoTestSiteSub: 'Which rule?',
  customRulesTitle: 'Custom rules',
  customRulesSub: 'Evaluated top-down · drop Clash Party .yaml here',
  addRuleBtn: '+ Add',
  rulesEmpty:
    'No custom rules yet. Add Clash/Mihomo-style rules (DOMAIN-SUFFIX, IP-CIDR, DST-PORT) or drop a .yaml override file.',
  rulesDefaultOther: 'All other domains',

  settingsTitle: 'Settings',
  settingsSubtitle: 'Appearance, language, backups, and tools',
  autoStartTitle: 'Launch with Windows',
  autoStartSub: 'Saved in app config (disabled by default)',
  lightThemeTitle: 'Light theme',
  lightThemeSub: 'Switch between dark and light Material 3 surfaces',
  reducedMotionTitle: 'Reduce motion',
  reducedMotionSub: 'Disables continuous rotation and spring morphs',
  languageTitle: 'Language',
  languageSub: 'Interface display language',
  moreSection: 'More',
  coreGithubTitle: 'NexusCore (GitHub)',
  coreGithubInstalled: 'Installed',
  coreGithubMissing: 'Download & SHA256-verify NexusCore.exe from GitHub Releases',
  logsTitle: 'App & Zapret2 Logs',
  logsSub: 'Live core output, TG WS events, and 1-click copy',
  backupsTitle: 'Config Backups',
  backupsSub: 'Versioned SQLite snapshots and 1-click rollback',
  advancedTitle: 'Advanced Tools',
  advancedSub: 'Strategy diff, rule tester, network memory, plugins',
  guideTitle: 'Quick Guide',
  guideSub: 'Show the 4-step walkthrough again',
  aboutTitle: 'About Nexus.',
  aboutSub: 'Version 0.1 · Open Source (GPL-3.0)',

  sheetModeChoice: 'Routing Mode',
  sheetEngines: 'Bypass Engines',
  sheetDoctor: 'System Diagnostics',
  sheetDns: 'DNS Settings',
  sheetProfiles: 'Flowseal 2.0.0 Strategies',
  sheetRuleNew: 'New Rule',
  sheetRuleEdit: 'Edit Rule',
  sheetServiceCheck: 'Check',
  sheetLogs: 'Event Log',
  sheetHistory: 'Config Backups',
  sheetExplain: 'Test Site Rule',
  sheetAdvanced: 'Advanced Tools',
  sheetHybrid: 'Hybrid Mode',
  sheetGaming: 'Gaming Guard',
  sheetStudio: 'Strategy Studio',
  sheetPacketLab: 'Packet Lab (Offline)',
  sheetMemory: 'Network Memory',
  sheetRadar: 'Anonymous Radar',
  sheetPlugins: 'Plugin Sandbox',
  sheetGenerator: 'Smart Strategy Generator',
  sheetTgWs: 'TG WS Proxy (Telegram)',
  sheetClashImport: 'Import Clash / Mihomo (.yaml)',
  sheetCoreUpdate: 'NexusCore (GitHub)',
  sheetLanguage: 'Language',
  sheetApiConfig: 'Local API Connection',
  sheetAbout: 'About Nexus.',

  tgwsNote:
    'Local MTProto proxy runs strictly on 127.0.0.1 inside NexusCore — no VPN or admin rights needed. Traffic tunnels over Telegram WebSocket, with automatic Cloudflare Proxy (WSS 443 / WS 80) when your ISP blocks Telegram IPs.',
  tgwsRunningTitle: 'Proxy running',
  tgwsStoppedTitle: 'Proxy stopped',
  tgwsStoppedHint: 'Turn on and click "Connect in Telegram"',
  tgwsAutoStartTitle: 'Start with power button',
  tgwsAutoStartSub: 'Automatically start and stop TG WS Proxy with the main activation button',
  tgwsCfTitle: 'Cloudflare Proxy (CF-proxy)',
  tgwsCfSub: 'Bypass ISP Telegram IP blocks via Cloudflare WS without VPN (WSS 443 → WS 80)',
  tgwsCfDomainsLabel: 'Custom CF-proxy domains (optional)',
  tgwsCfDomainsPlaceholder: 'Auto pool (or your domain: example.com)',
  tgwsFallbackTitle: 'TCP fallback on WS failure',
  tgwsFallbackSub: 'Fall back to direct DC TCP :443 if WebSocket upgrade fails',
  tgwsStatConns: 'Connections',
  tgwsStatWsTcp: 'WS / CF / TCP',
  tgwsStatUp: 'Uploaded',
  tgwsStatDown: 'Downloaded',
  tgwsConnectBtn: 'Connect in Telegram',
  tgwsStartConnectBtn: 'Start & Connect in Telegram',
  tgwsCopyLinkBtn: 'Copy tg:// link',
  tgwsNewSecretBtn: 'Rotate secret',
  tgwsPortLabel: 'Local port (1024–65535)',
  tgwsApplyPortBtn: 'Apply settings & restart',
  tgwsAdvancedTitle: 'Port & custom CF domains',
  enginesStatPackets: 'Packets',
  enginesStatDesync: 'Desynced',
  enginesStatApps: 'Apps',
  enginesStatFlows: 'Flows',
  enginesPresetTitle: 'Strategy',
  enginesNativeSub: 'Built-in engine',
  enginesDownloadDriver: 'Download WinDivert 2.2.2 (405 KB)',
  enginesDownloadingDriver: 'Downloading WinDivert 2.2.2…',
  doctorSummaryOk: 'System ready',
  doctorSummaryWarn: 'Warnings found',
  doctorSummaryErr: 'Action needed',
  doctorRerunAria: 'Re-run diagnostics',

  clashNote:
    'Drop or paste a Clash Party / Mihomo .yaml override file. Domains, IP-CIDR, ports, GEOIP,lan, GEOSITE, and MATCH are converted into Nexus. rules with an honest report of unsupported entries.',
  clashDropTitle: 'Drop a .yaml file here or click to browse',
  clashDropSub: 'Supports rules:, payload:, dns:, and rule-providers:',
  clashPasteLabel: 'Or paste YAML directly',
  clashTargetZapret: 'Bypass (Zapret2)',
  clashTargetMihomo: 'Proxy (Mihomo)',
  clashModeReplace: 'Replace rules',
  clashModeMerge: 'Append to rules',
  clashApplyDnsTitle: 'Apply DNS from YAML',
  clashApplyDnsSub: 'Switches DNS mode (DoH / DoT) when configured in the file',
  clashParseBtn: 'Parse & Preview',
  clashParsingBtn: 'Parsing YAML…',
  clashStatConverted: 'Converted',
  clashStatDefault: 'Default',
  clashStatDns: 'Detected DNS',
  clashApplyCountBtn: 'Apply {count} rules',

  coreUpdateNote:
    'Downloads the official NexusCore-windows-x64.exe from GitHub Releases, verifies SHA256SUMS.txt (fail-closed: mismatched files are rejected), and starts NexusCore live without restarting Nexus.',
  coreStatusLabel: 'Core status',
  coreStatusNotInstalled: 'Not installed yet (%LOCALAPPDATA%\\NexusCore\\bin\\NexusCore.exe)',
  coreShaVerified: 'SHA256 verified',
  coreRepoLabel: 'Core GitHub repository (owner/repo)',
  coreTagLabel: 'Release tag (latest or v0.1.0)',
  coreUpdateBtn: 'Update Core from GitHub',
  coreDownloadBtn: 'Download & Start Core',
  coreDownloadingBtn: 'Downloading & verifying SHA256…',

  tourBack: 'Back',
  tourNext: 'Next',
  tourFinish: 'Get started',
  aboutBody:
    'Nexus. is a compact open-source desktop client (Svelte 5 + Tauri 2 + Rust control plane) with Zapret2/Flowseal 2.0.0 compatibility, native TG WS Proxy, and Clash YAML rule conversion. Licensed under GPL-3.0-only.',
  understood: 'Got it',
};

const RU: Messages = {
  navHome: 'Главная',
  navRules: 'Правила',
  navSettings: 'Параметры',
  themeToDark: 'Тёмная тема',
  themeToLight: 'Светлая тема',
  windowMin: 'Свернуть',
  windowClose: 'Закрыть',
  close: 'Закрыть',

  stateDisconnected: 'Нет связи',
  stateStopped: 'Отключено',
  stateStarting: 'Запуск…',
  stateRunning: 'Подключено',
  stateDegraded: 'Деградация',
  stateStopping: 'Остановка…',
  stateFaulted: 'Ошибка ядра',

  subDisconnected: 'Ожидание локального API NexusCore',
  subStopped: 'Ядро остановлено',
  subStarting: 'Проверка манифеста и запуск backend…',
  subRunning: 'Проверенный backend активен',
  subDegraded: 'Backend активен с предупреждениями',
  subStopping: 'Завершение процессов Nexus.…',
  subFaulted: 'Требуется диагностика',

  svcUnknown: 'Не проверен',
  svcChecking: 'Проверка…',
  svcHealthy: 'Доступен',
  svcDegraded: 'Нестабилен',
  svcUnavailable: 'Недоступен',

  powerAria: 'Включить или выключить NexusCore',
  footEngines: 'Движки',
  footDoctor: 'Диагностика',
  footLogs: 'Логи',
  downloadCoreBanner: 'Скачать NexusCore с GitHub',
  downloadCoreBannerSub: 'Проверит SHA256 из релиза и запустит NexusCore.exe автоматически',
  downloadingCore: 'Загружаем ядро…',

  modeClassicTitle: 'Классический режим',
  modeClassicDesc: 'Работает один выбранный профиль Flowseal 2.0.0',
  modeSmartTitle: 'Умный режим',
  modeSmartDesc: 'Сам пробует запасной профиль, если сайты перестали открываться',
  modeHybridTitle: 'Гибридный режим',
  modeHybridDesc: 'Совместная работа Zapret2 + Mihomo с проверкой конфликтов',
  modeExpertTitle: 'Экспертный режим',
  modeExpertDesc: 'Ручная настройка параметров с проверкой ошибок',
  modeClassicShort: 'Классика',
  modeClassicShortSub: 'Один профиль Flowseal',
  modeSmartShort: 'Умный режим',
  modeSmartShortSub: 'Автоподбор при сбое',

  dnsSystem: 'Системный',
  dnsPlain: 'Обычный DNS',
  dnsDoh: 'DoH (HTTPS)',
  dnsDot: 'DoT (TLS)',

  actionZapret2: 'Обход',
  actionMihomo: 'Прокси',
  actionDirect: 'Напрямую',
  actionBlock: 'Блок',
  actionZapret2Desc: 'Через обход блокировок (Zapret2)',
  actionMihomoDesc: 'Через прокси-движок (Mihomo)',
  actionDirectDesc: 'Напрямую без обхода и без прокси',
  actionBlockDesc: 'Полностью блокировать соединение',

  rulesTitle: 'Правила',
  rulesSubtitle: 'Стратегия обхода, режим и свои исключения',
  activeStrategyKicker: 'Активная стратегия',
  profilesCountSuffix: 'профилей',
  downloadLabel: 'Скачать',
  activeStrategyHint: 'Нажмите, чтобы выбрать стратегию или движок',
  defaultProfilePlaceholder: 'Нажмите, чтобы скачать Flowseal 2.0.0',
  smartGenTitle: 'Умный генератор стратегий',
  smartGenSub: 'Собрать свою стратегию под провайдера или 3 варианта в 1 клик',
  tgwsBannerTitle: 'TG WS Proxy для Telegram',
  tgwsBannerRunning: 'Работает на {addr} · активных: {active}',
  tgwsBannerOff: 'Локальный MTProto → WSS мост на 127.0.0.1 без сторонних серверов',
  offTag: 'Выкл',
  bentoEngine: 'Движок',
  bentoEngineReady: 'Zapret2 готов',
  bentoEngineMissing: 'Не загружен',
  bentoDns: 'DNS',
  bentoGaming: 'Для игр',
  bentoGamingSub: 'Прямой путь',
  bentoTestSite: 'Тест сайта',
  bentoTestSiteSub: 'Какое правило?',
  customRulesTitle: 'Свои правила',
  customRulesSub: 'Применяются сверху вниз · можно кинуть .yaml из Clash Party',
  addRuleBtn: '+ Добавить',
  rulesEmpty:
    'Своих правил пока нет. Добавляйте правила как в Clash/Mihomo (DOMAIN-SUFFIX, IP-CIDR, DST-PORT) или перетащите .yaml файл.',
  rulesDefaultOther: 'Все остальные сайты',

  settingsTitle: 'Параметры',
  settingsSubtitle: 'Внешний вид, язык, резервные копии и инструменты',
  autoStartTitle: 'Запускать вместе с Windows',
  autoStartSub: 'Сохраняется в настройках приложения (по умолчанию выкл.)',
  lightThemeTitle: 'Светлая тема',
  lightThemeSub: 'Переключает оформление между тёмным и светлым',
  reducedMotionTitle: 'Уменьшить анимации',
  reducedMotionSub: 'Отключает вращение кнопки и плавные переливы',
  languageTitle: 'Язык интерфейса',
  languageSub: 'Язык меню и подсказок Nexus.',
  moreSection: 'Дополнительно',
  coreGithubTitle: 'Ядро NexusCore (GitHub)',
  coreGithubInstalled: 'Установлено',
  coreGithubMissing: 'Скачать и проверить NexusCore.exe по SHA256 с GitHub Releases',
  logsTitle: 'Логи приложения и Zapret2',
  logsSub: 'Живой вывод ядра, TG WS события и копирование в 1 клик',
  backupsTitle: 'Резервные копии настроек',
  backupsSub: 'Сохранение версий конфига и быстрый откат в 1 клик',
  advancedTitle: 'Для продвинутых',
  advancedSub: 'Сравнение стратегий, тест правил, память сетей, плагины',
  guideTitle: 'Короткий гайд по приложению',
  guideSub: 'Показать 4 подсказки о том, как всё работает',
  aboutTitle: 'О Nexus.',
  aboutSub: 'Версия 0.1 · Открытый исходный код (GPL-3.0)',

  sheetModeChoice: 'Режим работы',
  sheetEngines: 'Движки обхода',
  sheetDoctor: 'Диагностика системы',
  sheetDns: 'Настройка DNS',
  sheetProfiles: 'Стратегии Flowseal 2.0.0',
  sheetRuleNew: 'Новое правило',
  sheetRuleEdit: 'Изменить правило',
  sheetServiceCheck: 'Проверка',
  sheetLogs: 'Журнал событий',
  sheetHistory: 'Резервные копии',
  sheetExplain: 'Тест сайта',
  sheetAdvanced: 'Для продвинутых',
  sheetHybrid: 'Гибридный режим',
  sheetGaming: 'Игровой режим',
  sheetStudio: 'Сравнение стратегий',
  sheetPacketLab: 'Тест правил (офлайн)',
  sheetMemory: 'Память сетей',
  sheetRadar: 'Анонимная статистика',
  sheetPlugins: 'Защита плагинов',
  sheetGenerator: 'Умный генератор стратегий',
  sheetTgWs: 'TG WS Proxy (Telegram)',
  sheetClashImport: 'Импорт Clash / Mihomo (.yaml)',
  sheetCoreUpdate: 'Ядро NexusCore (GitHub)',
  sheetLanguage: 'Язык интерфейса',
  sheetApiConfig: 'Локальное соединение',
  sheetAbout: 'О Nexus.',

  tgwsNote:
    'Локальный MTProto-прокси работает на 127.0.0.1 внутри NexusCore — без VPN и без прав администратора. Трафик идёт через Telegram WebSocket, а при блокировке IP Telegram провайдером автоматически переключается на Cloudflare Proxy (WSS 443 / WS 80).',
  tgwsRunningTitle: 'Прокси запущен',
  tgwsStoppedTitle: 'Прокси остановлен',
  tgwsStoppedHint: 'Включите и нажмите «Подключить в Telegram»',
  tgwsAutoStartTitle: 'Запускать с кнопкой активации',
  tgwsAutoStartSub: 'Автоматически включать и выключать TG WS Proxy вместе с главной кнопкой',
  tgwsCfTitle: 'Cloudflare Proxy (CF-прокси)',
  tgwsCfSub: 'Обход блокировки IP Telegram без VPN через Cloudflare WS (WSS 443 → WS 80)',
  tgwsCfDomainsLabel: 'Свои домены CF-прокси (необязательно)',
  tgwsCfDomainsPlaceholder: 'Авто-пул (или свой домен: example.com)',
  tgwsFallbackTitle: 'TCP fallback при отказе WS',
  tgwsFallbackSub: 'Если дата-центр не ответил по WebSocket, пробовать прямой TCP 443',
  tgwsStatConns: 'Подключения',
  tgwsStatWsTcp: 'WS / CF / TCP',
  tgwsStatUp: 'Отправлено',
  tgwsStatDown: 'Получено',
  tgwsConnectBtn: 'Подключить в Telegram',
  tgwsStartConnectBtn: 'Запустить и подключить в Telegram',
  tgwsCopyLinkBtn: 'Скопировать tg://',
  tgwsNewSecretBtn: 'Новый секрет',
  tgwsPortLabel: 'Локальный порт (1024–65535)',
  tgwsApplyPortBtn: 'Применить настройки и перезапустить',
  tgwsAdvancedTitle: 'Порт и свои CF-домены',
  enginesStatPackets: 'Пакеты',
  enginesStatDesync: 'Обход',
  enginesStatApps: 'Прилож.',
  enginesStatFlows: 'Потоки',
  enginesPresetTitle: 'Стратегия',
  enginesNativeSub: 'Встроенный движок',
  enginesDownloadDriver: 'Скачать WinDivert 2.2.2 (405 КБ)',
  enginesDownloadingDriver: 'Загружаем WinDivert 2.2.2…',
  doctorSummaryOk: 'Система готова',
  doctorSummaryWarn: 'Есть предупреждения',
  doctorSummaryErr: 'Нужно внимание',
  doctorRerunAria: 'Повторить диагностику',

  clashNote:
    'Загрузите или вставьте override-файл .yaml из Clash Party / Mihomo. Домены, IP-CIDR, порты, GEOIP,lan, GEOSITE и MATCH конвертируются в правила Nexus. с честным отчётом о несовместимых строках.',
  clashDropTitle: 'Перетащите .yaml сюда или нажмите',
  clashDropSub: 'Поддерживаются секции rules:, payload:, dns:, rule-providers:',
  clashPasteLabel: 'Или вставьте текст YAML напрямую',
  clashTargetZapret: 'Обход (Zapret2)',
  clashTargetMihomo: 'Прокси (Mihomo)',
  clashModeReplace: 'Заменить текущие',
  clashModeMerge: 'Добавить к текущим',
  clashApplyDnsTitle: 'Применить DNS из YAML',
  clashApplyDnsSub: 'Переключит режим DNS (DoH / DoT), если он указан в файле',
  clashParseBtn: 'Разобрать и проверить',
  clashParsingBtn: 'Разбираем YAML…',
  clashStatConverted: 'Конвертировано',
  clashStatDefault: 'По умолчанию',
  clashStatDns: 'DNS из файла',
  clashApplyCountBtn: 'Применить {count} правил',

  coreUpdateNote:
    'Клиент скачивает официальный бинарник NexusCore-windows-x64.exe из GitHub Releases, проверяет SHA256SUMS.txt (при несовпадении файл отклоняется) и сразу запускает ядро без перезапуска Nexus.',
  coreStatusLabel: 'Статус ядра',
  coreStatusNotInstalled: 'Ещё не установлено (%LOCALAPPDATA%\\NexusCore\\bin\\NexusCore.exe)',
  coreShaVerified: 'SHA256 проверен',
  coreRepoLabel: 'Репозиторий ядра на GitHub (owner/repo)',
  coreTagLabel: 'Тег релиза (latest или v0.1.0)',
  coreUpdateBtn: 'Обновить ядро с GitHub',
  coreDownloadBtn: 'Скачать и запустить ядро',
  coreDownloadingBtn: 'Скачиваем и проверяем SHA256…',

  tourBack: 'Назад',
  tourNext: 'Далее',
  tourFinish: 'Начать работу',
  aboutBody:
    'Nexus. — компактный клиент с открытым исходным кодом (Svelte 5 + Tauri 2 + Rust control plane) с совместимостью Flowseal 2.0.0 / Zapret2, встроенным TG WS Proxy и импортом правил Clash YAML. Лицензия GPL-3.0-only.',
  understood: 'Понятно',
};

const UK: Messages = {
  ...EN,
  navHome: 'Головна',
  navRules: 'Правила',
  navSettings: 'Параметри',
  themeToDark: 'Темна тема',
  themeToLight: 'Світла тема',
  windowMin: 'Згорнути',
  windowClose: 'Закрити',
  close: 'Закрити',

  stateDisconnected: 'Немає звʼязку',
  stateStopped: 'Вимкнено',
  stateStarting: 'Запуск…',
  stateRunning: 'Підключено',
  stateDegraded: 'Деградація',
  stateStopping: 'Зупинка…',
  stateFaulted: 'Помилка ядра',

  subDisconnected: 'Очікування локального API NexusCore',
  subStopped: 'Ядро зупинено',
  subStarting: 'Перевірка маніфесту та запуск backend…',
  subRunning: 'Перевірений backend активний',
  subDegraded: 'Backend працює з попередженнями',
  subStopping: 'Завершення процесів Nexus.…',
  subFaulted: 'Потрібна діагностика',

  svcUnknown: 'Не перевірено',
  svcChecking: 'Перевірка…',
  svcHealthy: 'Доступно',
  svcDegraded: 'Нестабільно',
  svcUnavailable: 'Недоступно',

  powerAria: 'Увімкнути або вимкнути NexusCore',
  footEngines: 'Рушії',
  footDoctor: 'Діагностика',
  footLogs: 'Логи',
  downloadCoreBanner: 'Завантажити NexusCore з GitHub',
  downloadCoreBannerSub: 'Перевірить SHA256 релізу та запустить NexusCore.exe автоматично',
  downloadingCore: 'Завантаження ядра…',

  modeClassicTitle: 'Класичний режим',
  modeClassicDesc: 'Працює один обраний профіль Flowseal 2.0.0',
  modeSmartTitle: 'Розумний режим',
  modeSmartDesc: 'Автоматично підбирає запасний профіль при збоях',
  modeHybridTitle: 'Гібридний режим',
  modeHybridDesc: 'Спільна робота Zapret2 + Mihomo з перевіркою конфліктів',
  modeExpertTitle: 'Експертний режим',
  modeExpertDesc: 'Ручне налаштування параметрів із валідацією',
  modeClassicShort: 'Класика',
  modeClassicShortSub: 'Один профіль Flowseal',
  modeSmartShort: 'Розумний',
  modeSmartShortSub: 'Автопідбір при збої',

  dnsSystem: 'Системний',
  dnsPlain: 'Звичайний DNS',
  actionZapret2: 'Обхід',
  actionMihomo: 'Проксі',
  actionDirect: 'Напряму',
  actionBlock: 'Блок',

  rulesTitle: 'Правила',
  rulesSubtitle: 'Стратегія обходу, режим та власні винятки',
  activeStrategyKicker: 'Активна стратегія',
  profilesCountSuffix: 'профілів',
  downloadLabel: 'Завантажити',
  activeStrategyHint: 'Натисніть, щоб обрати стратегію або рушій',
  defaultProfilePlaceholder: 'Натисніть, щоб завантажити Flowseal 2.0.0',
  smartGenTitle: 'Розумний генератор стратегій',
  smartGenSub: 'Зібрати власну стратегію або 3 варіанти в 1 клік',
  tgwsBannerTitle: 'TG WS Proxy для Telegram',
  tgwsBannerRunning: 'Працює на {addr} · активних: {active}',
  tgwsBannerOff: 'Локальний MTProto → WSS міст на 127.0.0.1 без сторонніх серверів',
  offTag: 'Вимк',
  bentoEngine: 'Рушій',
  bentoEngineReady: 'Zapret2 готовий',
  bentoEngineMissing: 'Не завантажено',
  bentoGaming: 'Для ігор',
  bentoGamingSub: 'Прямий шлях',
  bentoTestSite: 'Тест сайту',
  bentoTestSiteSub: 'Яке правило?',
  customRulesTitle: 'Власні правила',
  customRulesSub: 'Застосовуються зверху вниз · перетягніть .yaml із Clash Party',
  addRuleBtn: '+ Додати',
  rulesDefaultOther: 'Усі інші сайти',

  settingsTitle: 'Параметри',
  settingsSubtitle: 'Вигляд, мова, резервні копії та інструменти',
  autoStartTitle: 'Запускати разом із Windows',
  autoStartSub: 'Зберігається в налаштуваннях (вимкнено за замовчуванням)',
  lightThemeTitle: 'Світла тема',
  lightThemeSub: 'Перемикає оформлення між темним і світлим',
  reducedMotionTitle: 'Зменшити анімації',
  reducedMotionSub: 'Вимикає обертання кнопки та плавні переходи',
  languageTitle: 'Мова інтерфейсу',
  languageSub: 'Мова меню та підказок Nexus.',
  moreSection: 'Додатково',
  coreGithubTitle: 'Ядро NexusCore (GitHub)',
  coreGithubInstalled: 'Встановлено',
  coreGithubMissing: 'Завантажити та перевірити NexusCore.exe за SHA256 із GitHub Releases',
  logsTitle: 'Логи додатка та Zapret2',
  logsSub: 'Живий вивід ядра, події TG WS та копіювання в 1 клік',
  backupsTitle: 'Резервні копії',
  backupsSub: 'Збереження версій конфігу та швидкий відкат',
  advancedTitle: 'Для досвідчених',
  advancedSub: 'Порівняння стратегій, тест правил, памʼять мереж, плагіни',
  guideTitle: 'Короткий гайд',
  guideSub: 'Показати 4 підказки про роботу додатка',
  aboutTitle: 'Про Nexus.',
  aboutSub: 'Версія 0.1 · Відкритий код (GPL-3.0)',

  sheetLanguage: 'Мова інтерфейсу',
  sheetAbout: 'Про Nexus.',
  sheetCoreUpdate: 'Ядро NexusCore (GitHub)',
  tgwsAutoStartTitle: 'Запускати з кнопкою активації',
  tgwsAutoStartSub: 'Автоматично вмикати й вимикати TG WS Proxy разом із головною кнопкою',
  tgwsCfTitle: 'Cloudflare Proxy (CF-проксі)',
  tgwsCfSub: 'Обхід блокування IP Telegram без VPN через Cloudflare WS (WSS 443 → WS 80)',
  tgwsCfDomainsLabel: 'Власні домени CF-проксі (необовʼязково)',
  tgwsCfDomainsPlaceholder: 'Авто-пул (або свій домен: example.com)',
  tgwsConnectBtn: 'Підключити в Telegram',
  tgwsStartConnectBtn: 'Запустити та підключити в Telegram',
  tgwsCopyLinkBtn: 'Скопіювати tg://',
  tgwsNewSecretBtn: 'Новий секрет',
  tgwsAdvancedTitle: 'Порт і власні CF-домени',
  enginesStatPackets: 'Пакети',
  enginesStatDesync: 'Обхід',
  enginesStatApps: 'Програми',
  enginesStatFlows: 'Потоки',
  enginesPresetTitle: 'Стратегія',
  enginesNativeSub: 'Вбудований рушій',
  enginesDownloadDriver: 'Завантажити WinDivert 2.2.2 (405 КБ)',
  enginesDownloadingDriver: 'Завантажуємо WinDivert 2.2.2…',
  doctorSummaryOk: 'Система готова',
  doctorSummaryWarn: 'Є попередження',
  doctorSummaryErr: 'Потрібна увага',
  doctorRerunAria: 'Повторити діагностику',
  clashParseBtn: 'Розібрати та перевірити',
  clashApplyCountBtn: 'Застосувати {count} правил',
  coreUpdateBtn: 'Оновити ядро з GitHub',
  coreDownloadBtn: 'Завантажити та запустити ядро',
  tourBack: 'Назад',
  tourNext: 'Далі',
  tourFinish: 'Почати роботу',
  understood: 'Зрозуміло',
};

const ZH: Messages = {
  ...EN,
  navHome: '主页',
  navRules: '规则',
  navSettings: '设置',
  themeToDark: '深色主题',
  themeToLight: '浅色主题',
  windowMin: '最小化',
  windowClose: '关闭',
  close: '关闭',

  stateDisconnected: '未连接',
  stateStopped: '已停止',
  stateStarting: '正在启动…',
  stateRunning: '已连接',
  stateDegraded: '降级运行',
  stateStopping: '正在停止…',
  stateFaulted: '核心错误',

  subDisconnected: '正在等待本地 NexusCore API',
  subStopped: '核心已停止',
  subStarting: '正在校验清单并启动后端…',
  subRunning: '已验证的后端正在运行',
  subDegraded: '后端运行中（存在警告）',
  subStopping: '正在停止 Nexus. 进程…',
  subFaulted: '需要运行诊断',

  svcUnknown: '未检测',
  svcChecking: '检测中…',
  svcHealthy: '可用',
  svcDegraded: '不稳定',
  svcUnavailable: '不可达',

  powerAria: '启动或停止 NexusCore',
  footEngines: '引擎',
  footDoctor: '诊断',
  footLogs: '日志',
  downloadCoreBanner: '从 GitHub 下载 NexusCore',
  downloadCoreBannerSub: '校验发布版 SHA256 并自动启动 NexusCore.exe',
  downloadingCore: '正在下载核心…',

  modeClassicTitle: '经典模式',
  modeClassicDesc: '运行单个已选定的 Flowseal 2.0.0 策略配置',
  modeSmartTitle: '智能模式',
  modeSmartDesc: '连接失败时自动尝试备用策略',
  modeHybridTitle: '混合模式',
  modeHybridDesc: 'Zapret2 + Mihomo 协同路由与冲突检测',
  modeExpertTitle: '专家模式',
  modeExpertDesc: '手动配置参数并执行严格校验',
  modeClassicShort: '经典',
  modeClassicShortSub: '单个 Flowseal 配置',
  modeSmartShort: '智能',
  modeSmartShortSub: '异常自动切换',

  dnsSystem: '系统默认',
  dnsPlain: '普通 DNS',
  actionZapret2: '绕过',
  actionMihomo: '代理',
  actionDirect: '直连',
  actionBlock: '拦截',

  rulesTitle: '规则',
  rulesSubtitle: '策略配置、路由模式与自定义规则',
  activeStrategyKicker: '当前策略',
  profilesCountSuffix: '个配置',
  downloadLabel: '下载',
  activeStrategyHint: '点击切换绕过策略或引擎',
  defaultProfilePlaceholder: '点击下载 Flowseal 2.0.0',
  smartGenTitle: '智能策略生成器',
  smartGenSub: '按运营商定制策略，或一键生成 3 个方案',
  tgwsBannerTitle: 'Telegram 内置 TG WS Proxy',
  tgwsBannerRunning: '监听 {addr} · 活跃连接：{active}',
  tgwsBannerOff: '本地 127.0.0.1 MTProto → WSS 桥接，无需第三方服务器',
  offTag: '关闭',
  bentoEngine: '引擎',
  bentoEngineReady: 'Zapret2 就绪',
  bentoEngineMissing: '未加载',
  bentoGaming: '游戏直连',
  bentoGamingSub: '直连白名单',
  bentoTestSite: '规则测试',
  bentoTestSiteSub: '匹配哪条？',
  customRulesTitle: '自定义规则',
  customRulesSub: '按顺序优先匹配 · 可拖入 Clash Party .yaml 文件',
  addRuleBtn: '+ 添加',
  rulesDefaultOther: '其余所有网站',

  settingsTitle: '设置',
  settingsSubtitle: '外观、语言、配置备份与高级工具',
  autoStartTitle: '随 Windows 启动',
  autoStartSub: '保存在本地配置中（默认关闭）',
  lightThemeTitle: '浅色主题',
  lightThemeSub: '切换深色与浅色 Material 3 界面',
  reducedMotionTitle: '减少动画',
  reducedMotionSub: '关闭持续旋转与弹性变形动画',
  languageTitle: '界面语言',
  languageSub: '选择 Nexus. 的显示语言',
  moreSection: '更多',
  coreGithubTitle: 'NexusCore (GitHub)',
  coreGithubInstalled: '已安装',
  coreGithubMissing: '从 GitHub Releases 下载并校验 SHA256',
  logsTitle: '应用与 Zapret2 日志',
  logsSub: '实时核心输出、TG WS 事件及一键复制',
  backupsTitle: '配置备份',
  backupsSub: 'SQLite 历史版本与一键回滚',
  advancedTitle: '高级工具',
  advancedSub: '策略对比、规则测试、网络记忆、插件沙箱',
  guideTitle: '快速指南',
  guideSub: '重新查看 4 步使用介绍',
  aboutTitle: '关于 Nexus.',
  aboutSub: '版本 0.1 · 开源软件 (GPL-3.0)',

  sheetLanguage: '界面语言',
  sheetAbout: '关于 Nexus.',
  sheetCoreUpdate: 'NexusCore (GitHub)',
  tgwsAutoStartTitle: '随主开关自动启动',
  tgwsAutoStartSub: '点击主页激活按钮时自动启停 TG WS Proxy',
  tgwsCfTitle: 'Cloudflare 代理 (CF-Proxy)',
  tgwsCfSub: '无需 VPN 通过 Cloudflare WS 绕过 Telegram IP 封锁 (WSS 443 → WS 80)',
  tgwsCfDomainsLabel: '自定义 CF 代理域名（可选）',
  tgwsCfDomainsPlaceholder: '自动池（或输入自有域名：example.com）',
  tgwsConnectBtn: '在 Telegram 中连接',
  tgwsStartConnectBtn: '启动并在 Telegram 中连接',
  tgwsCopyLinkBtn: '复制 tg:// 链接',
  tgwsNewSecretBtn: '更换密钥',
  tgwsAdvancedTitle: '端口与自定义 CF 域名',
  enginesStatPackets: '数据包',
  enginesStatDesync: '已绕过',
  enginesStatApps: '应用规则',
  enginesStatFlows: '连接流',
  enginesPresetTitle: '策略',
  enginesNativeSub: '内置引擎',
  enginesDownloadDriver: '下载 WinDivert 2.2.2 (405 KB)',
  enginesDownloadingDriver: '正在下载 WinDivert 2.2.2…',
  doctorSummaryOk: '系统就绪',
  doctorSummaryWarn: '存在警告',
  doctorSummaryErr: '需要处理',
  doctorRerunAria: '重新运行诊断',
  clashParseBtn: '解析并预览',
  clashApplyCountBtn: '应用 {count} 条规则',
  coreUpdateBtn: '从 GitHub 更新核心',
  coreDownloadBtn: '下载并启动核心',
  tourBack: '上一步',
  tourNext: '下一步',
  tourFinish: '开始使用',
  understood: '知道了',
};

const ES: Messages = {
  ...EN,
  navHome: 'Inicio',
  navRules: 'Reglas',
  navSettings: 'Ajustes',
  themeToDark: 'Tema oscuro',
  themeToLight: 'Tema claro',
  windowMin: 'Minimizar',
  windowClose: 'Cerrar',
  close: 'Cerrar',

  stateDisconnected: 'Sin conexión',
  stateStopped: 'Desconectado',
  stateStarting: 'Iniciando…',
  stateRunning: 'Conectado',
  stateDegraded: 'Degradado',
  stateStopping: 'Deteniendo…',
  stateFaulted: 'Error del núcleo',

  subDisconnected: 'Esperando la API local de NexusCore',
  subStopped: 'El núcleo está detenido',
  subStarting: 'Verificando manifiesto e iniciando motor…',
  subRunning: 'Motor verificado activo',
  subDegraded: 'Motor activo con advertencias',
  subStopping: 'Deteniendo procesos de Nexus.…',
  subFaulted: 'Se requiere diagnóstico',

  svcUnknown: 'Sin probar',
  svcChecking: 'Probando…',
  svcHealthy: 'Accesible',
  svcDegraded: 'Inestable',
  svcUnavailable: 'Inaccesible',

  powerAria: 'Encender o apagar NexusCore',
  footEngines: 'Motores',
  footDoctor: 'Diagnóstico',
  footLogs: 'Registros',
  downloadCoreBanner: 'Descargar NexusCore de GitHub',
  downloadCoreBannerSub: 'Verifica SHA256 y arranca NexusCore.exe automáticamente',
  downloadingCore: 'Descargando núcleo…',

  modeClassicTitle: 'Modo clásico',
  modeClassicDesc: 'Usa un perfil fijo de Flowseal 2.0.0',
  modeSmartTitle: 'Modo inteligente',
  modeSmartDesc: 'Prueba un perfil alternativo ante fallos',
  modeHybridTitle: 'Modo híbrido',
  modeHybridDesc: 'Zapret2 + Mihomo con control de conflictos',
  modeExpertTitle: 'Modo experto',
  modeExpertDesc: 'Parámetros manuales con validación estricta',
  modeClassicShort: 'Clásico',
  modeClassicShortSub: 'Un perfil Flowseal',
  modeSmartShort: 'Inteligente',
  modeSmartShortSub: 'Cambio automático',

  dnsSystem: 'Sistema',
  dnsPlain: 'DNS simple',
  actionZapret2: 'Bypass',
  actionMihomo: 'Proxy',
  actionDirect: 'Directo',
  actionBlock: 'Bloquear',

  rulesTitle: 'Reglas',
  rulesSubtitle: 'Estrategia, modo de enrutamiento y excepciones',
  activeStrategyKicker: 'Estrategia activa',
  profilesCountSuffix: 'perfiles',
  downloadLabel: 'Descargar',
  activeStrategyHint: 'Pulsa para cambiar la estrategia o el motor',
  smartGenTitle: 'Generador inteligente',
  smartGenSub: 'Crea una estrategia propia o 3 variantes en 1 clic',
  tgwsBannerTitle: 'TG WS Proxy para Telegram',
  tgwsBannerRunning: 'Activo en {addr} · conexiones: {active}',
  tgwsBannerOff: 'Puente local MTProto → WSS en 127.0.0.1 sin servidores externos',
  offTag: 'Off',
  bentoEngine: 'Motor',
  bentoEngineReady: 'Zapret2 listo',
  bentoEngineMissing: 'No descargado',
  bentoGaming: 'Juegos',
  bentoGamingSub: 'Ruta directa',
  bentoTestSite: 'Probar sitio',
  bentoTestSiteSub: '¿Qué regla?',
  customRulesTitle: 'Mis reglas',
  customRulesSub: 'Orden superior-inferior · arrastra un .yaml de Clash Party',
  addRuleBtn: '+ Añadir',
  rulesDefaultOther: 'Todos los demás sitios',

  settingsTitle: 'Ajustes',
  settingsSubtitle: 'Apariencia, idioma, copias de seguridad y herramientas',
  autoStartTitle: 'Iniciar con Windows',
  autoStartSub: 'Guardado localmente (desactivado por defecto)',
  lightThemeTitle: 'Tema claro',
  lightThemeSub: 'Alterna entre tema oscuro y claro Material 3',
  reducedMotionTitle: 'Reducir animaciones',
  reducedMotionSub: 'Desactiva rotaciones continuas y efectos elásticos',
  languageTitle: 'Idioma',
  languageSub: 'Idioma de la interfaz de Nexus.',
  moreSection: 'Más',
  coreGithubTitle: 'NexusCore (GitHub)',
  coreGithubInstalled: 'Instalado',
  coreGithubMissing: 'Descargar y verificar NexusCore.exe por SHA256 desde GitHub',
  logsTitle: 'Registros del núcleo y Zapret2',
  logsSub: 'Salida en vivo, eventos TG WS y copia en 1 clic',
  backupsTitle: 'Copias de seguridad',
  backupsSub: 'Instantáneas SQLite y restauración en 1 clic',
  advancedTitle: 'Herramientas avanzadas',
  advancedSub: 'Comparador, prueba de reglas, memoria de red, plugins',
  guideTitle: 'Guía rápida',
  guideSub: 'Mostrar de nuevo el recorrido de 4 pasos',
  aboutTitle: 'Acerca de Nexus.',
  aboutSub: 'Versión 0.1 · Código abierto (GPL-3.0)',

  sheetLanguage: 'Idioma',
  sheetAbout: 'Acerca de Nexus.',
  sheetCoreUpdate: 'NexusCore (GitHub)',
  tgwsAutoStartTitle: 'Iniciar con el botón principal',
  tgwsAutoStartSub: 'Activa y detiene TG WS Proxy automáticamente junto con el botón principal',
  tgwsCfTitle: 'Cloudflare Proxy (CF-proxy)',
  tgwsCfSub: 'Evita bloqueos de IP de Telegram sin VPN vía Cloudflare WS (WSS 443 → WS 80)',
  tgwsCfDomainsLabel: 'Dominios CF-proxy propios (opcional)',
  tgwsCfDomainsPlaceholder: 'Pool automático (o tu dominio: example.com)',
  tgwsConnectBtn: 'Conectar en Telegram',
  tgwsStartConnectBtn: 'Iniciar y conectar en Telegram',
  tgwsCopyLinkBtn: 'Copiar enlace tg://',
  tgwsNewSecretBtn: 'Nuevo secreto',
  tgwsAdvancedTitle: 'Puerto y dominios CF propios',
  enginesStatPackets: 'Paquetes',
  enginesStatDesync: 'Desync',
  enginesStatApps: 'Apps',
  enginesStatFlows: 'Flujos',
  enginesPresetTitle: 'Estrategia',
  enginesNativeSub: 'Motor integrado',
  enginesDownloadDriver: 'Descargar WinDivert 2.2.2 (405 KB)',
  enginesDownloadingDriver: 'Descargando WinDivert 2.2.2…',
  doctorSummaryOk: 'Sistema listo',
  doctorSummaryWarn: 'Advertencias',
  doctorSummaryErr: 'Requiere atención',
  doctorRerunAria: 'Repetir diagnóstico',
  clashParseBtn: 'Analizar y previsualizar',
  clashApplyCountBtn: 'Aplicar {count} reglas',
  coreUpdateBtn: 'Actualizar núcleo de GitHub',
  coreDownloadBtn: 'Descargar e iniciar núcleo',
  tourBack: 'Atrás',
  tourNext: 'Siguiente',
  tourFinish: 'Empezar',
  understood: 'Entendido',
};

const DE: Messages = {
  ...EN,
  navHome: 'Start',
  navRules: 'Regeln',
  navSettings: 'Optionen',
  themeToDark: 'Dunkles Design',
  themeToLight: 'Helles Design',
  windowMin: 'Minimieren',
  windowClose: 'Schließen',
  close: 'Schließen',

  stateDisconnected: 'Offline',
  stateStopped: 'Getrennt',
  stateStarting: 'Startet…',
  stateRunning: 'Verbunden',
  stateDegraded: 'Eingeschränkt',
  stateStopping: 'Stoppt…',
  stateFaulted: 'Kernfehler',

  subDisconnected: 'Warte auf lokale NexusCore API',
  subStopped: 'Kern ist gestoppt',
  subStarting: 'Prüfe Manifest und starte Backend…',
  subRunning: 'Verifiziertes Backend aktiv',
  subDegraded: 'Backend läuft mit Warnungen',
  subStopping: 'Beende Nexus.-Prozesse…',
  subFaulted: 'Diagnose erforderlich',

  svcUnknown: 'Ungeprüft',
  svcChecking: 'Prüft…',
  svcHealthy: 'Erreichbar',
  svcDegraded: 'Instabil',
  svcUnavailable: 'Nicht erreichbar',

  powerAria: 'NexusCore umschalten',
  footEngines: 'Engines',
  footDoctor: 'Diagnose',
  footLogs: 'Logs',
  downloadCoreBanner: 'NexusCore von GitHub laden',
  downloadCoreBannerSub: 'Prüft SHA256 aus dem Release und startet NexusCore.exe direkt',
  downloadingCore: 'Lade Kern…',

  modeClassicTitle: 'Klassischer Modus',
  modeClassicDesc: 'Nutzt ein festes Flowseal-2.0.0-Profil',
  modeSmartTitle: 'Smart-Modus',
  modeSmartDesc: 'Probiert bei Ausfällen automatisch Ersatzprofile',
  modeHybridTitle: 'Hybrid-Modus',
  modeHybridDesc: 'Zapret2 + Mihomo mit Konfliktprüfung',
  modeExpertTitle: 'Expertenmodus',
  modeExpertDesc: 'Manuelle Parameter mit strikter Prüfung',
  modeClassicShort: 'Klassisch',
  modeClassicShortSub: 'Ein Flowseal-Profil',
  modeSmartShort: 'Smart',
  modeSmartShortSub: 'Auto-Wechsel',

  dnsSystem: 'System',
  dnsPlain: 'Standard-DNS',
  actionZapret2: 'Bypass',
  actionMihomo: 'Proxy',
  actionDirect: 'Direkt',
  actionBlock: 'Block',

  rulesTitle: 'Regeln',
  rulesSubtitle: 'Strategie, Routing-Modus und eigene Ausnahmen',
  activeStrategyKicker: 'Aktive Strategie',
  profilesCountSuffix: 'Profile',
  downloadLabel: 'Laden',
  activeStrategyHint: 'Klicken, um Strategie oder Engine zu wechseln',
  smartGenTitle: 'Smarter Strategie-Generator',
  smartGenSub: 'Eigene Strategie bauen oder 3 Varianten mit 1 Klick',
  tgwsBannerTitle: 'TG WS Proxy für Telegram',
  tgwsBannerRunning: 'Aktiv auf {addr} · Verbindungen: {active}',
  tgwsBannerOff: 'Lokale MTProto → WSS Bridge auf 127.0.0.1 ohne Drittserver',
  offTag: 'Aus',
  bentoEngine: 'Engine',
  bentoEngineReady: 'Zapret2 bereit',
  bentoEngineMissing: 'Nicht geladen',
  bentoGaming: 'Gaming',
  bentoGamingSub: 'Direktroute',
  bentoTestSite: 'Site-Test',
  bentoTestSiteSub: 'Welche Regel?',
  customRulesTitle: 'Eigene Regeln',
  customRulesSub: 'Von oben nach unten · Clash-Party-.yaml hier ablegen',
  addRuleBtn: '+ Neu',
  rulesDefaultOther: 'Alle anderen Seiten',

  settingsTitle: 'Optionen',
  settingsSubtitle: 'Design, Sprache, Backups und Werkzeuge',
  autoStartTitle: 'Mit Windows starten',
  autoStartSub: 'Lokal gespeichert (standardmäßig aus)',
  lightThemeTitle: 'Helles Design',
  lightThemeSub: 'Zwischen dunklem und hellem Material 3 wechseln',
  reducedMotionTitle: 'Bewegung reduzieren',
  reducedMotionSub: 'Deaktiviert Rotationen und Feder-Animationen',
  languageTitle: 'Sprache',
  languageSub: 'Anzeigesprache von Nexus.',
  moreSection: 'Weitere',
  coreGithubTitle: 'NexusCore (GitHub)',
  coreGithubInstalled: 'Installiert',
  coreGithubMissing: 'NexusCore.exe per SHA256 von GitHub Releases laden',
  logsTitle: 'App- & Zapret2-Logs',
  logsSub: 'Live-Ausgabe, TG-WS-Ereignisse & 1-Klick-Kopie',
  backupsTitle: 'Konfigurations-Backups',
  backupsSub: 'SQLite-Snapshots und 1-Klick-Rollback',
  advancedTitle: 'Erweitert',
  advancedSub: 'Strategie-Diff, Regeltest, Netzwerkspeicher, Plugins',
  guideTitle: 'Kurzanleitung',
  guideSub: '4-Schritte-Einführung erneut anzeigen',
  aboutTitle: 'Über Nexus.',
  aboutSub: 'Version 0.1 · Open Source (GPL-3.0)',

  sheetLanguage: 'Sprache',
  sheetAbout: 'Über Nexus.',
  sheetCoreUpdate: 'NexusCore (GitHub)',
  tgwsAutoStartTitle: 'Mit Hauptschalter starten',
  tgwsAutoStartSub: 'Startet und stoppt TG WS Proxy automatisch mit dem Hauptschalter',
  tgwsCfTitle: 'Cloudflare Proxy (CF-Proxy)',
  tgwsCfSub: 'Umgeht Telegram-IP-Sperren ohne VPN über Cloudflare WS (WSS 443 → WS 80)',
  tgwsCfDomainsLabel: 'Eigene CF-Proxy-Domains (optional)',
  tgwsCfDomainsPlaceholder: 'Auto-Pool (oder eigene Domain: example.com)',
  tgwsConnectBtn: 'In Telegram verbinden',
  tgwsStartConnectBtn: 'Starten & in Telegram verbinden',
  tgwsCopyLinkBtn: 'tg:// Link kopieren',
  tgwsNewSecretBtn: 'Neues Secret',
  tgwsAdvancedTitle: 'Port & eigene CF-Domains',
  enginesStatPackets: 'Pakete',
  enginesStatDesync: 'Desync',
  enginesStatApps: 'Apps',
  enginesStatFlows: 'Flows',
  enginesPresetTitle: 'Strategie',
  enginesNativeSub: 'Integrierte Engine',
  enginesDownloadDriver: 'WinDivert 2.2.2 laden (405 KB)',
  enginesDownloadingDriver: 'Lade WinDivert 2.2.2…',
  doctorSummaryOk: 'System bereit',
  doctorSummaryWarn: 'Warnungen',
  doctorSummaryErr: 'Prüfung nötig',
  doctorRerunAria: 'Diagnose wiederholen',
  clashParseBtn: 'Prüfen & Vorschau',
  clashApplyCountBtn: '{count} Regeln anwenden',
  coreUpdateBtn: 'Kern von GitHub aktualisieren',
  coreDownloadBtn: 'Kern laden & starten',
  tourBack: 'Zurück',
  tourNext: 'Weiter',
  tourFinish: 'Loslegen',
  understood: 'Verstanden',
};

export const TRANSLATIONS: Record<Locale, Messages> = {
  en: EN,
  ru: RU,
  uk: UK,
  zh: ZH,
  es: ES,
  de: DE,
};

export function normalizeLocale(raw: string | null | undefined): Locale {
  if (!raw) return 'en';
  const base = raw.trim().toLowerCase().split(/[-_]/)[0];
  if (base === 'en' || base === 'ru' || base === 'uk' || base === 'zh' || base === 'es' || base === 'de') {
    return base;
  }
  return 'en';
}

export function detectInitialLocale(): Locale {
  if (typeof window !== 'undefined') {
    try {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param) return normalizeLocale(param);
    } catch {
      // ignore URL errors
    }
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved) return normalizeLocale(saved);
    } catch {
      // ignore storage errors
    }
    if (typeof navigator !== 'undefined' && navigator.language) {
      return normalizeLocale(navigator.language);
    }
  }
  return 'en';
}

export function languageLabel(code: Locale): string {
  return LANGUAGES.find((l) => l.code === code)?.nativeName ?? 'English';
}
