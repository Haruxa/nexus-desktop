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
  themeBtnTitle: string;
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
  bentoConnections: string;
  bentoConnectionsSub: string;
  bentoAddons: string;
  bentoAddonsSub: string;
  bentoAutoTune: string;
  bentoAutoTuneSub: string;
  clashExportBtn: string;
  clashExportCopied: string;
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

  // Settings Tab & Appearance
  settingsTitle: string;
  settingsSubtitle: string;
  autoStartTitle: string;
  autoStartSub: string;
  themeAppearanceTitle: string;
  themeAppearanceSub: string;
  themeModeSection: string;
  themeAccentSection: string;
  themeDark: string;
  themeLight: string;
  accentSakura: string;
  accentOcean: string;
  accentEmerald: string;
  accentAmber: string;
  accentViolet: string;
  accentMono: string;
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
  sheetTheme: string;
  sheetConnections: string;
  sheetAddons: string;
  sheetMarketplace: string;
  sheetAutoTune: string;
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
  themeBtnTitle: 'Theme & colors',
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
  subStopped: 'Core stopped',
  subStarting: 'Verifying & starting engine…',
  subRunning: 'Bypass active',
  subDegraded: 'Active with warnings',
  subStopping: 'Stopping processes…',
  subFaulted: 'Diagnostics needed',

  svcUnknown: 'Not checked',
  svcChecking: 'Checking…',
  svcHealthy: 'Reachable',
  svcDegraded: 'Unstable',
  svcUnavailable: 'Unreachable',

  powerAria: 'Toggle NexusCore',
  footEngines: 'Engines',
  footDoctor: 'Doctor',
  footLogs: 'Logs',
  downloadCoreBanner: 'Download NexusCore',
  downloadCoreBannerSub: 'SHA256-verified binary from GitHub Releases',
  downloadingCore: 'Downloading core…',

  modeClassicTitle: 'Classic mode',
  modeClassicDesc: 'Uses your active bypass strategy',
  modeSmartTitle: 'Smart mode',
  modeSmartDesc: 'Auto-tries fallback on failure',
  modeHybridTitle: 'Hybrid mode',
  modeHybridDesc: 'Bypass + Mihomo with conflict guard',
  modeExpertTitle: 'Expert mode',
  modeExpertDesc: 'Manual parameters with validation',
  modeClassicShort: 'Classic',
  modeClassicShortSub: 'Selected strategy',
  modeSmartShort: 'Smart',
  modeSmartShortSub: 'Auto-fallback',

  dnsSystem: 'System',
  dnsPlain: 'Plain DNS',
  dnsDoh: 'DoH (HTTPS)',
  dnsDot: 'DoT (TLS)',

  actionZapret2: 'Bypass',
  actionMihomo: 'Proxy',
  actionDirect: 'Direct',
  actionBlock: 'Block',
  actionZapret2Desc: 'DPI bypass (NexusEngine / Zapret2)',
  actionMihomoDesc: 'Proxy backend (Mihomo)',
  actionDirectDesc: 'Direct (no bypass)',
  actionBlockDesc: 'Block connection',

  rulesTitle: 'Rules',
  rulesSubtitle: 'Strategy, engine, and traffic rules',
  activeStrategyKicker: 'Active strategy',
  profilesCountSuffix: 'profiles',
  downloadLabel: 'Download',
  activeStrategyHint: 'Change strategy, SNI mask, or engine',
  defaultProfilePlaceholder: 'Download Flowseal 2.0.0',
  smartGenTitle: 'Strategy Generator',
  smartGenSub: 'Custom Zapret2 flags or 3 variants in 1 click',
  tgwsBannerTitle: 'TG WS Proxy',
  tgwsBannerRunning: '{addr} · active: {active}',
  tgwsBannerOff: 'Local Telegram MTProto → WSS bridge',
  offTag: 'Off',
  bentoEngine: 'Engine',
  bentoEngineReady: 'Zapret2',
  bentoEngineMissing: 'Not loaded',
  bentoConnections: 'Connections',
  bentoConnectionsSub: 'Live flows',
  bentoAddons: 'Addons (.nexus)',
  bentoAddonsSub: 'Marketplace & plugins',
  bentoAutoTune: 'Auto-Tune',
  bentoAutoTuneSub: 'Ping & best',
  clashExportBtn: 'Copy current rules (.yaml)',
  clashExportCopied: 'Rules YAML copied',
  bentoDns: 'DNS',
  bentoGaming: 'Gaming',
  bentoGamingSub: 'Game routes',
  bentoTestSite: 'Test rule',
  bentoTestSiteSub: 'Check match',
  customRulesTitle: 'Custom rules',
  customRulesSub: 'Top-down match · drop Clash .yaml here',
  addRuleBtn: '+ Add',
  rulesEmpty: 'No rules yet. Add DOMAIN, IP-CIDR, DST-PORT, or PROCESS-NAME, or drop a .yaml file.',
  rulesDefaultOther: 'All other traffic',

  settingsTitle: 'Settings',
  settingsSubtitle: 'Theme, language, backups, and tools',
  autoStartTitle: 'Launch with Windows',
  autoStartSub: 'Saved in config (off by default)',
  themeAppearanceTitle: 'Theme & colors',
  themeAppearanceSub: 'Dark/light mode and accent palette',
  themeModeSection: 'Brightness',
  themeAccentSection: 'Accent color',
  themeDark: 'Dark',
  themeLight: 'Light',
  accentSakura: 'Sakura',
  accentOcean: 'Ocean',
  accentEmerald: 'Emerald',
  accentAmber: 'Amber',
  accentViolet: 'Violet',
  accentMono: 'Graphite',
  lightThemeTitle: 'Light theme',
  lightThemeSub: 'Dark or light surfaces',
  reducedMotionTitle: 'Reduce motion',
  reducedMotionSub: 'Disable springs and orbit animations',
  languageTitle: 'Language',
  languageSub: 'Interface language',
  moreSection: 'More',
  coreGithubTitle: 'NexusCore (GitHub)',
  coreGithubInstalled: 'Installed',
  coreGithubMissing: 'Download SHA256-verified NexusCore.exe',
  logsTitle: 'Core & Engine Logs',
  logsSub: 'Live output, TG WS events, 1-click copy',
  backupsTitle: 'Config Backups',
  backupsSub: 'SQLite snapshots and 1-click rollback',
  advancedTitle: 'Advanced Tools',
  advancedSub: 'Diff, offline lab, memory, plugins',
  guideTitle: 'Quick Guide',
  guideSub: '4-step walkthrough',
  aboutTitle: 'About Nexus.',
  aboutSub: 'v0.1 · Open Source (GPL-3.0)',

  sheetTheme: 'Theme & Colors',
  sheetConnections: 'Live Connections',
  sheetAddons: 'Addons (.nexus)',
  sheetMarketplace: 'Addon Marketplace',
  sheetAutoTune: 'Auto-Tune & Ping',
  sheetModeChoice: 'Routing Mode',
  sheetEngines: 'Bypass Engines',
  sheetDoctor: 'System Diagnostics',
  sheetDns: 'DNS Settings',
  sheetProfiles: 'Flowseal 2.0.0 Profiles',
  sheetRuleNew: 'New Rule',
  sheetRuleEdit: 'Edit Rule',
  sheetServiceCheck: 'Check',
  sheetLogs: 'Event Log',
  sheetHistory: 'Config Backups',
  sheetExplain: 'Test Rule',
  sheetAdvanced: 'Advanced Tools',
  sheetHybrid: 'Hybrid Mode',
  sheetGaming: 'Gaming Guard',
  sheetStudio: 'Strategy Studio',
  sheetPacketLab: 'Packet Lab (Offline)',
  sheetMemory: 'Network Memory',
  sheetRadar: 'Anonymous Radar',
  sheetPlugins: 'Plugin Sandbox',
  sheetGenerator: 'Strategy Generator',
  sheetTgWs: 'TG WS Proxy',
  sheetClashImport: 'Import Clash (.yaml)',
  sheetCoreUpdate: 'NexusCore (GitHub)',
  sheetLanguage: 'Language',
  sheetApiConfig: 'Local API',
  sheetAbout: 'About Nexus.',

  tgwsNote: 'Local MTProto → WSS proxy on 127.0.0.1 with auto Cloudflare Proxy fallback. No VPN or admin rights needed.',
  tgwsRunningTitle: 'Proxy running',
  tgwsStoppedTitle: 'Proxy stopped',
  tgwsStoppedHint: 'Turn on and click "Connect in Telegram"',
  tgwsAutoStartTitle: 'Start with power button',
  tgwsAutoStartSub: 'Auto start/stop with main toggle',
  tgwsCfTitle: 'Cloudflare Proxy',
  tgwsCfSub: 'Bypass Telegram IP blocks via CF WS',
  tgwsCfDomainsLabel: 'Custom CF domains (optional)',
  tgwsCfDomainsPlaceholder: 'Auto pool or example.com',
  tgwsFallbackTitle: 'TCP fallback',
  tgwsFallbackSub: 'Use direct TCP :443 if WS fails',
  tgwsStatConns: 'Conns',
  tgwsStatWsTcp: 'WS / CF / TCP',
  tgwsStatUp: 'Up',
  tgwsStatDown: 'Down',
  tgwsConnectBtn: 'Connect in Telegram',
  tgwsStartConnectBtn: 'Start & Connect',
  tgwsCopyLinkBtn: 'Copy tg://',
  tgwsNewSecretBtn: 'New secret',
  tgwsPortLabel: 'Local port (1024–65535)',
  tgwsApplyPortBtn: 'Apply & restart',
  tgwsAdvancedTitle: 'Port & CF domains',
  enginesStatPackets: 'Packets',
  enginesStatDesync: 'Desynced',
  enginesStatApps: 'Apps',
  enginesStatFlows: 'Flows',
  enginesPresetTitle: 'Strategy',
  enginesNativeSub: 'Built-in Rust engine',
  enginesDownloadDriver: 'Download WinDivert 2.2.2',
  enginesDownloadingDriver: 'Downloading WinDivert…',
  doctorSummaryOk: 'System ready',
  doctorSummaryWarn: 'Warnings found',
  doctorSummaryErr: 'Action needed',
  doctorRerunAria: 'Re-run diagnostics',

  clashNote: 'Import Clash / Mihomo .yaml rules (domains, IP-CIDR, ports, PROCESS-NAME, MATCH) into Nexus.',
  clashDropTitle: 'Drop .yaml here or click',
  clashDropSub: 'rules:, payload:, dns:, rule-providers:',
  clashPasteLabel: 'Or paste YAML',
  clashTargetZapret: 'Bypass (NexusEngine)',
  clashTargetMihomo: 'Proxy (Mihomo)',
  clashModeReplace: 'Replace',
  clashModeMerge: 'Append',
  clashApplyDnsTitle: 'Apply DNS from YAML',
  clashApplyDnsSub: 'Use DoH / DoT when present',
  clashParseBtn: 'Parse & Preview',
  clashParsingBtn: 'Parsing…',
  clashStatConverted: 'Converted',
  clashStatDefault: 'Default',
  clashStatDns: 'DNS',
  clashApplyCountBtn: 'Apply {count} rules',

  coreUpdateNote: 'Downloads NexusCore-windows-x64.exe from GitHub, verifies SHA256SUMS.txt, and starts live.',
  coreStatusLabel: 'Core status',
  coreStatusNotInstalled: 'Not installed (%LOCALAPPDATA%\\NexusCore\\bin)',
  coreShaVerified: 'SHA256 verified',
  coreRepoLabel: 'GitHub repo (owner/repo)',
  coreTagLabel: 'Release tag',
  coreUpdateBtn: 'Update from GitHub',
  coreDownloadBtn: 'Download & Start',
  coreDownloadingBtn: 'Downloading & verifying…',

  tourBack: 'Back',
  tourNext: 'Next',
  tourFinish: 'Get started',
  aboutBody: 'Nexus. — compact open-source DPI bypass client (Svelte 5 + Tauri 2 + Rust NexusEngine) with Zapret2 support, TG WS Proxy, and Clash YAML rules. GPL-3.0-only.',
  understood: 'Got it',
};

const RU: Messages = {
  navHome: 'Главная',
  navRules: 'Правила',
  navSettings: 'Параметры',
  themeBtnTitle: 'Темы и цвета',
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
  subStarting: 'Проверка и запуск движка…',
  subRunning: 'Обход активен',
  subDegraded: 'Активно с предупреждениями',
  subStopping: 'Остановка процессов…',
  subFaulted: 'Нужна диагностика',

  svcUnknown: 'Не проверен',
  svcChecking: 'Проверка…',
  svcHealthy: 'Доступен',
  svcDegraded: 'Нестабилен',
  svcUnavailable: 'Недоступен',

  powerAria: 'Включить или выключить NexusCore',
  footEngines: 'Движки',
  footDoctor: 'Диагностика',
  footLogs: 'Логи',
  downloadCoreBanner: 'Скачать NexusCore',
  downloadCoreBannerSub: 'Проверка SHA256 и запуск с GitHub Releases',
  downloadingCore: 'Загружаем ядро…',

  modeClassicTitle: 'Классический режим',
  modeClassicDesc: 'Работает выбранная стратегия обхода',
  modeSmartTitle: 'Умный режим',
  modeSmartDesc: 'Автоподбор запасной стратегии при сбое',
  modeHybridTitle: 'Гибридный режим',
  modeHybridDesc: 'Обход + Mihomo с защитой от конфликтов',
  modeExpertTitle: 'Экспертный режим',
  modeExpertDesc: 'Ручные параметры со строгой проверкой',
  modeClassicShort: 'Классика',
  modeClassicShortSub: 'Выбранная стратегия',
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
  actionZapret2Desc: 'Через обход (NexusEngine / Zapret2)',
  actionMihomoDesc: 'Через прокси (Mihomo)',
  actionDirectDesc: 'Напрямую без обхода',
  actionBlockDesc: 'Блокировать соединение',

  rulesTitle: 'Правила',
  rulesSubtitle: 'Стратегия, движок и свои исключения',
  activeStrategyKicker: 'Активная стратегия',
  profilesCountSuffix: 'профилей',
  downloadLabel: 'Скачать',
  activeStrategyHint: 'Сменить стратегию, маску SNI или движок',
  defaultProfilePlaceholder: 'Скачать Flowseal 2.0.0',
  smartGenTitle: 'Генератор стратегий',
  smartGenSub: 'Своя стратегия Zapret2 или 3 варианта в 1 клик',
  tgwsBannerTitle: 'TG WS Proxy',
  tgwsBannerRunning: '{addr} · активных: {active}',
  tgwsBannerOff: 'Локальный MTProto → WSS мост для Telegram',
  offTag: 'Выкл',
  bentoEngine: 'Движок',
  bentoEngineReady: 'Zapret2',
  bentoEngineMissing: 'Не загружен',
  bentoConnections: 'Подключения',
  bentoConnectionsSub: 'Живые потоки',
  bentoAddons: 'Дополнения (.nexus)',
  bentoAddonsSub: 'Маркетплейс и модули',
  bentoAutoTune: 'Автоподбор',
  bentoAutoTuneSub: 'Пинг и подбор',
  clashExportBtn: 'Скопировать правила (.yaml)',
  clashExportCopied: 'YAML правил скопирован',
  bentoDns: 'DNS',
  bentoGaming: 'Для игр',
  bentoGamingSub: 'Игровой трафик',
  bentoTestSite: 'Тест правила',
  bentoTestSiteSub: 'Что сработает?',
  customRulesTitle: 'Свои правила',
  customRulesSub: 'Сверху вниз · можно кинуть .yaml из Clash',
  addRuleBtn: '+ Добавить',
  rulesEmpty: 'Правил пока нет. Добавьте домен, IP, порт или процесс (.exe), либо перетащите .yaml.',
  rulesDefaultOther: 'Весь остальной трафик',

  settingsTitle: 'Параметры',
  settingsSubtitle: 'Темы, язык, бэкапы и инструменты',
  autoStartTitle: 'Запуск с Windows',
  autoStartSub: 'Сохраняется в конфиге (выкл. по умолчанию)',
  themeAppearanceTitle: 'Тема и акценты',
  themeAppearanceSub: 'Светлая/тёмная тема и акцентный цвет',
  themeModeSection: 'Оформление',
  themeAccentSection: 'Акцентный цвет',
  themeDark: 'Тёмная',
  themeLight: 'Светлая',
  accentSakura: 'Сакура',
  accentOcean: 'Океан',
  accentEmerald: 'Изумруд',
  accentAmber: 'Янтарь',
  accentViolet: 'Индиго',
  accentMono: 'Графит',
  lightThemeTitle: 'Светлая тема',
  lightThemeSub: 'Тёмное или светлое оформление',
  reducedMotionTitle: 'Меньше анимаций',
  reducedMotionSub: 'Отключает вращение и плавные эффекты',
  languageTitle: 'Язык интерфейса',
  languageSub: 'Язык меню Nexus.',
  moreSection: 'Дополнительно',
  coreGithubTitle: 'Ядро NexusCore (GitHub)',
  coreGithubInstalled: 'Установлено',
  coreGithubMissing: 'Скачать NexusCore.exe с проверкой SHA256',
  logsTitle: 'Логи ядра и движков',
  logsSub: 'Живой вывод, TG WS и копирование в 1 клик',
  backupsTitle: 'Резервные копии',
  backupsSub: 'Снимки конфига и быстрый откат',
  advancedTitle: 'Для продвинутых',
  advancedSub: 'Diff стратегий, офлайн-тест, память, плагины',
  guideTitle: 'Короткий гайд',
  guideSub: '4 шага по работе Nexus.',
  aboutTitle: 'О Nexus.',
  aboutSub: 'Версия 0.1 · Open Source (GPL-3.0)',

  sheetTheme: 'Темы и цвета',
  sheetConnections: 'Активные подключения',
  sheetAddons: 'Дополнения (.nexus)',
  sheetMarketplace: 'Маркетплейс дополнений',
  sheetAutoTune: 'Автоподбор и пинг',
  sheetModeChoice: 'Режим работы',
  sheetEngines: 'Движки обхода',
  sheetDoctor: 'Диагностика системы',
  sheetDns: 'Настройка DNS',
  sheetProfiles: 'Профили Flowseal 2.0.0',
  sheetRuleNew: 'Новое правило',
  sheetRuleEdit: 'Изменить правило',
  sheetServiceCheck: 'Проверка',
  sheetLogs: 'Журнал событий',
  sheetHistory: 'Резервные копии',
  sheetExplain: 'Тест правила',
  sheetAdvanced: 'Для продвинутых',
  sheetHybrid: 'Гибридный режим',
  sheetGaming: 'Игровой режим',
  sheetStudio: 'Сравнение стратегий',
  sheetPacketLab: 'Тест правил (офлайн)',
  sheetMemory: 'Память сетей',
  sheetRadar: 'Анонимная статистика',
  sheetPlugins: 'Защита плагинов',
  sheetGenerator: 'Генератор стратегий',
  sheetTgWs: 'TG WS Proxy',
  sheetClashImport: 'Импорт Clash (.yaml)',
  sheetCoreUpdate: 'Ядро NexusCore (GitHub)',
  sheetLanguage: 'Язык интерфейса',
  sheetApiConfig: 'Локальный API',
  sheetAbout: 'О Nexus.',

  tgwsNote: 'Локальный MTProto → WSS прокси на 127.0.0.1 с авто-переходом на Cloudflare Proxy. Без VPN и прав админа.',
  tgwsRunningTitle: 'Прокси запущен',
  tgwsStoppedTitle: 'Прокси остановлен',
  tgwsStoppedHint: 'Включите и нажмите «Подключить в Telegram»',
  tgwsAutoStartTitle: 'Запуск с главной кнопкой',
  tgwsAutoStartSub: 'Вкл./выкл. вместе с основным обходом',
  tgwsCfTitle: 'Cloudflare Proxy',
  tgwsCfSub: 'Обход блокировки IP Telegram через CF WS',
  tgwsCfDomainsLabel: 'Свои CF-домены (необязательно)',
  tgwsCfDomainsPlaceholder: 'Авто-пул или example.com',
  tgwsFallbackTitle: 'TCP fallback',
  tgwsFallbackSub: 'Прямой TCP :443 при отказе WS',
  tgwsStatConns: 'Подкл.',
  tgwsStatWsTcp: 'WS / CF / TCP',
  tgwsStatUp: 'Отпр.',
  tgwsStatDown: 'Получ.',
  tgwsConnectBtn: 'Подключить в Telegram',
  tgwsStartConnectBtn: 'Запустить и подключить',
  tgwsCopyLinkBtn: 'Копировать tg://',
  tgwsNewSecretBtn: 'Новый секрет',
  tgwsPortLabel: 'Локальный порт (1024–65535)',
  tgwsApplyPortBtn: 'Применить и перезапустить',
  tgwsAdvancedTitle: 'Порт и CF-домены',
  enginesStatPackets: 'Пакеты',
  enginesStatDesync: 'Обход',
  enginesStatApps: 'Прилож.',
  enginesStatFlows: 'Потоки',
  enginesPresetTitle: 'Стратегия',
  enginesNativeSub: 'Встроенный Rust-движок',
  enginesDownloadDriver: 'Скачать WinDivert 2.2.2',
  enginesDownloadingDriver: 'Загружаем WinDivert…',
  doctorSummaryOk: 'Система готова',
  doctorSummaryWarn: 'Есть предупреждения',
  doctorSummaryErr: 'Нужно внимание',
  doctorRerunAria: 'Повторить диагностику',

  clashNote: 'Импорт правил из Clash / Mihomo .yaml (домены, IP-CIDR, порты, PROCESS-NAME, MATCH) в Nexus.',
  clashDropTitle: 'Перетащите .yaml или нажмите',
  clashDropSub: 'rules:, payload:, dns:, rule-providers:',
  clashPasteLabel: 'Или вставьте YAML',
  clashTargetZapret: 'Обход (NexusEngine)',
  clashTargetMihomo: 'Прокси (Mihomo)',
  clashModeReplace: 'Заменить',
  clashModeMerge: 'Добавить',
  clashApplyDnsTitle: 'Применить DNS из YAML',
  clashApplyDnsSub: 'Включит DoH / DoT, если указан в файле',
  clashParseBtn: 'Разобрать и проверить',
  clashParsingBtn: 'Разбираем…',
  clashStatConverted: 'Перенесено',
  clashStatDefault: 'По умолч.',
  clashStatDns: 'DNS',
  clashApplyCountBtn: 'Применить {count} правил',

  coreUpdateNote: 'Скачивает NexusCore-windows-x64.exe с GitHub, проверяет SHA256SUMS.txt и запускает без перезапуска клиента.',
  coreStatusLabel: 'Статус ядра',
  coreStatusNotInstalled: 'Не установлено (%LOCALAPPDATA%\\NexusCore\\bin)',
  coreShaVerified: 'SHA256 проверен',
  coreRepoLabel: 'Репозиторий GitHub (owner/repo)',
  coreTagLabel: 'Тег релиза',
  coreUpdateBtn: 'Обновить с GitHub',
  coreDownloadBtn: 'Скачать и запустить',
  coreDownloadingBtn: 'Скачиваем и проверяем…',

  tourBack: 'Назад',
  tourNext: 'Далее',
  tourFinish: 'Начать',
  aboutBody: 'Nexus. — компактный клиент с открытым кодом (Svelte 5 + Tauri 2 + Rust NexusEngine), поддержкой Zapret2, TG WS Proxy и правил Clash YAML. GPL-3.0-only.',
  understood: 'Понятно',
};

const UK: Messages = {
  ...EN,
  navHome: 'Головна',
  navRules: 'Правила',
  navSettings: 'Параметри',
  themeBtnTitle: 'Теми та кольори',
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
  subStarting: 'Перевірка та запуск рушія…',
  subRunning: 'Обхід активний',
  subDegraded: 'Активно з попередженнями',
  subStopping: 'Зупинка процесів…',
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
  downloadCoreBanner: 'Завантажити NexusCore',
  downloadCoreBannerSub: 'Перевірка SHA256 і запуск із GitHub Releases',
  downloadingCore: 'Завантаження ядра…',

  modeClassicTitle: 'Класичний режим',
  modeClassicDesc: 'Працює обрана стратегія обходу',
  modeSmartTitle: 'Розумний режим',
  modeSmartDesc: 'Автопідбір запасної стратегії при збої',
  modeHybridTitle: 'Гібридний режим',
  modeHybridDesc: 'Обхід + Mihomo із захистом від конфліктів',
  modeExpertTitle: 'Експертний режим',
  modeExpertDesc: 'Ручні параметри з валідацією',
  modeClassicShort: 'Класика',
  modeClassicShortSub: 'Обрана стратегія',
  modeSmartShort: 'Розумний',
  modeSmartShortSub: 'Автопідбір при збої',

  dnsSystem: 'Системний',
  dnsPlain: 'Звичайний DNS',
  actionZapret2: 'Обхід',
  actionMihomo: 'Проксі',
  actionDirect: 'Напряму',
  actionBlock: 'Блок',
  actionZapret2Desc: 'Через обхід (NexusEngine / Zapret2)',
  actionMihomoDesc: 'Через проксі (Mihomo)',
  actionDirectDesc: 'Напряму без обходу',
  actionBlockDesc: 'Блокувати зʼєднання',

  rulesTitle: 'Правила',
  rulesSubtitle: 'Стратегія, рушій та власні винятки',
  activeStrategyKicker: 'Активна стратегія',
  profilesCountSuffix: 'профілів',
  downloadLabel: 'Завантажити',
  activeStrategyHint: 'Змінити стратегію, маску SNI або рушій',
  defaultProfilePlaceholder: 'Завантажити Flowseal 2.0.0',
  smartGenTitle: 'Генератор стратегій',
  smartGenSub: 'Власна стратегія Zapret2 або 3 варіанти в 1 клік',
  tgwsBannerTitle: 'TG WS Proxy',
  tgwsBannerRunning: '{addr} · активних: {active}',
  tgwsBannerOff: 'Локальний MTProto → WSS міст для Telegram',
  offTag: 'Вимк',
  bentoEngine: 'Рушій',
  bentoEngineReady: 'Zapret2',
  bentoEngineMissing: 'Не завантажено',
  bentoConnections: 'Зʼєднання',
  bentoConnectionsSub: 'Живі потоки',
  bentoAddons: 'Доповнення (.nexus)',
  bentoAddonsSub: 'Маркетплейс і модулі',
  bentoAutoTune: 'Автопідбір',
  bentoAutoTuneSub: 'Пінг і підбір',
  clashExportBtn: 'Скопіювати правила (.yaml)',
  clashExportCopied: 'YAML правил скопійовано',
  bentoGaming: 'Для ігор',
  bentoGamingSub: 'Ігровий трафік',
  bentoTestSite: 'Тест правила',
  bentoTestSiteSub: 'Що спрацює?',
  customRulesTitle: 'Власні правила',
  customRulesSub: 'Зверху вниз · перетягніть .yaml із Clash',
  addRuleBtn: '+ Додати',
  rulesEmpty: 'Правил поки немає. Додайте домен, IP, порт або процес (.exe), чи перетягніть .yaml.',
  rulesDefaultOther: 'Увесь інший трафік',

  settingsTitle: 'Параметри',
  settingsSubtitle: 'Теми, мова, копії та інструменти',
  autoStartTitle: 'Запуск із Windows',
  autoStartSub: 'Зберігається в конфігу (вимк. за замовчуванням)',
  themeAppearanceTitle: 'Тема та акценти',
  themeAppearanceSub: 'Світла/темна тема й акцентний колір',
  themeModeSection: 'Оформлення',
  themeAccentSection: 'Акцентний колір',
  themeDark: 'Темна',
  themeLight: 'Світла',
  accentSakura: 'Сакура',
  accentOcean: 'Океан',
  accentEmerald: 'Смарагд',
  accentAmber: 'Бурштин',
  accentViolet: 'Індиго',
  accentMono: 'Графіт',
  lightThemeTitle: 'Світла тема',
  lightThemeSub: 'Темне або світле оформлення',
  reducedMotionTitle: 'Менше анімацій',
  reducedMotionSub: 'Вимикає обертання та плавні ефекти',
  languageTitle: 'Мова інтерфейсу',
  languageSub: 'Мова меню Nexus.',
  moreSection: 'Додатково',
  coreGithubTitle: 'Ядро NexusCore (GitHub)',
  coreGithubInstalled: 'Встановлено',
  coreGithubMissing: 'Завантажити NexusCore.exe з перевіркою SHA256',
  logsTitle: 'Логи ядра та рушіїв',
  logsSub: 'Живий вивід, TG WS та копіювання в 1 клік',
  backupsTitle: 'Резервні копії',
  backupsSub: 'Знімки конфігу та швидкий відкат',
  advancedTitle: 'Для досвідчених',
  advancedSub: 'Diff стратегій, офлайн-тест, памʼять, плагіни',
  guideTitle: 'Короткий гайд',
  guideSub: '4 кроки по роботі Nexus.',
  aboutTitle: 'Про Nexus.',
  aboutSub: 'Версія 0.1 · Open Source (GPL-3.0)',

  sheetTheme: 'Теми та кольори',
  sheetConnections: 'Активні зʼєднання',
  sheetAddons: 'Доповнення (.nexus)',
  sheetMarketplace: 'Маркетплейс доповнень',
  sheetAutoTune: 'Автопідбір і пінг',
  sheetModeChoice: 'Режим роботи',
  sheetEngines: 'Рушії обходу',
  sheetDoctor: 'Діагностика системи',
  sheetDns: 'Налаштування DNS',
  sheetProfiles: 'Профілі Flowseal 2.0.0',
  sheetRuleNew: 'Нове правило',
  sheetRuleEdit: 'Змінити правило',
  sheetServiceCheck: 'Перевірка',
  sheetLogs: 'Журнал подій',
  sheetHistory: 'Резервні копії',
  sheetExplain: 'Тест правила',
  sheetAdvanced: 'Для досвідчених',
  sheetHybrid: 'Гібридний режим',
  sheetGaming: 'Ігровий режим',
  sheetStudio: 'Порівняння стратегій',
  sheetPacketLab: 'Тест правил (офлайн)',
  sheetMemory: 'Памʼять мереж',
  sheetRadar: 'Анонімна статистика',
  sheetPlugins: 'Захист плагінів',
  sheetGenerator: 'Генератор стратегій',
  sheetTgWs: 'TG WS Proxy',
  sheetClashImport: 'Імпорт Clash (.yaml)',
  sheetLanguage: 'Мова інтерфейсу',
  sheetAbout: 'Про Nexus.',
  sheetCoreUpdate: 'Ядро NexusCore (GitHub)',
  tgwsNote: 'Локальний MTProto → WSS проксі на 127.0.0.1 з авто-переходом на Cloudflare Proxy. Без VPN і прав адміна.',
  tgwsRunningTitle: 'Проксі запущено',
  tgwsStoppedTitle: 'Проксі зупинено',
  tgwsStoppedHint: 'Увімкніть і натисніть «Підключити в Telegram»',
  tgwsAutoStartTitle: 'Запуск із головною кнопкою',
  tgwsAutoStartSub: 'Вмик./вимк. разом з основним обходом',
  tgwsCfTitle: 'Cloudflare Proxy',
  tgwsCfSub: 'Обхід блокування IP Telegram через CF WS',
  tgwsCfDomainsLabel: 'Власні CF-домени (необовʼязково)',
  tgwsCfDomainsPlaceholder: 'Авто-пул або example.com',
  tgwsFallbackTitle: 'TCP fallback',
  tgwsFallbackSub: 'Прямий TCP :443 при відмові WS',
  tgwsConnectBtn: 'Підключити в Telegram',
  tgwsStartConnectBtn: 'Запустити та підключити',
  tgwsCopyLinkBtn: 'Копіювати tg://',
  tgwsNewSecretBtn: 'Новий секрет',
  tgwsAdvancedTitle: 'Порт і CF-домени',
  enginesStatPackets: 'Пакети',
  enginesStatDesync: 'Обхід',
  enginesStatApps: 'Програми',
  enginesStatFlows: 'Потоки',
  enginesPresetTitle: 'Стратегія',
  enginesNativeSub: 'Вбудований Rust-рушій',
  enginesDownloadDriver: 'Завантажити WinDivert 2.2.2',
  enginesDownloadingDriver: 'Завантажуємо WinDivert…',
  doctorSummaryOk: 'Система готова',
  doctorSummaryWarn: 'Є попередження',
  doctorSummaryErr: 'Потрібна увага',
  doctorRerunAria: 'Повторити діагностику',
  clashNote: 'Імпорт правил із Clash / Mihomo .yaml (домени, IP-CIDR, порти, PROCESS-NAME, MATCH) у Nexus.',
  clashTargetZapret: 'Обхід (NexusEngine)',
  clashTargetMihomo: 'Проксі (Mihomo)',
  clashParseBtn: 'Розібрати та перевірити',
  clashApplyCountBtn: 'Застосувати {count} правил',
  coreUpdateBtn: 'Оновити з GitHub',
  coreDownloadBtn: 'Завантажити та запустити',
  tourBack: 'Назад',
  tourNext: 'Далі',
  tourFinish: 'Почати',
  aboutBody: 'Nexus. — компактний клієнт із відкритим кодом (Svelte 5 + Tauri 2 + Rust NexusEngine), підтримкою Zapret2, TG WS Proxy та правил Clash YAML. GPL-3.0-only.',
  understood: 'Зрозуміло',
};

const ZH: Messages = {
  ...EN,
  navHome: '主页',
  navRules: '规则',
  navSettings: '设置',
  themeBtnTitle: '主题与配色',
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

  subDisconnected: '等待本地 NexusCore API',
  subStopped: '核心已停止',
  subStarting: '正在校验并启动引擎…',
  subRunning: '绕过已启用',
  subDegraded: '运行中（有警告）',
  subStopping: '正在停止进程…',
  subFaulted: '需要诊断',

  svcUnknown: '未检测',
  svcChecking: '检测中…',
  svcHealthy: '可用',
  svcDegraded: '不稳定',
  svcUnavailable: '不可达',

  powerAria: '启动或停止 NexusCore',
  footEngines: '引擎',
  footDoctor: '诊断',
  footLogs: '日志',
  downloadCoreBanner: '下载 NexusCore',
  downloadCoreBannerSub: 'GitHub Releases · SHA256 校验',
  downloadingCore: '正在下载核心…',

  modeClassicTitle: '经典模式',
  modeClassicDesc: '使用当前选定的绕过策略',
  modeSmartTitle: '智能模式',
  modeSmartDesc: '失败时自动切换备用策略',
  modeHybridTitle: '混合模式',
  modeHybridDesc: '绕过 + Mihomo 冲突检测',
  modeExpertTitle: '专家模式',
  modeExpertDesc: '手动参数与严格校验',
  modeClassicShort: '经典',
  modeClassicShortSub: '当前策略',
  modeSmartShort: '智能',
  modeSmartShortSub: '异常自动切换',

  dnsSystem: '系统默认',
  dnsPlain: '普通 DNS',
  actionZapret2: '绕过',
  actionMihomo: '代理',
  actionDirect: '直连',
  actionBlock: '拦截',
  actionZapret2Desc: 'DPI 绕过 (NexusEngine / Zapret2)',
  actionMihomoDesc: '代理引擎 (Mihomo)',
  actionDirectDesc: '直连（不绕过）',
  actionBlockDesc: '拦截连接',

  rulesTitle: '规则',
  rulesSubtitle: '策略、引擎与自定义分流',
  activeStrategyKicker: '当前策略',
  profilesCountSuffix: '个配置',
  downloadLabel: '下载',
  activeStrategyHint: '切换策略、SNI 伪装或引擎',
  defaultProfilePlaceholder: '下载 Flowseal 2.0.0',
  smartGenTitle: '策略生成器',
  smartGenSub: '自定义 Zapret2 策略或一键生成 3 套方案',
  tgwsBannerTitle: 'TG WS Proxy',
  tgwsBannerRunning: '{addr} · 活跃：{active}',
  tgwsBannerOff: '本地 Telegram MTProto → WSS 桥接',
  offTag: '关闭',
  bentoEngine: '引擎',
  bentoEngineReady: 'Zapret2',
  bentoEngineMissing: '未加载',
  bentoConnections: '连接监控',
  bentoConnectionsSub: '实时流量',
  bentoAddons: '扩展插件 (.nexus)',
  bentoAddonsSub: '插件市场与模块',
  bentoAutoTune: '智能优选',
  bentoAutoTuneSub: '测速与优选',
  clashExportBtn: '复制当前规则 (.yaml)',
  clashExportCopied: '已复制规则 YAML',
  bentoGaming: '游戏',
  bentoGamingSub: '游戏分流',
  bentoTestSite: '测试规则',
  bentoTestSiteSub: '检查命中',
  customRulesTitle: '自定义规则',
  customRulesSub: '按顺序匹配 · 可拖入 Clash .yaml',
  addRuleBtn: '+ 添加',
  rulesEmpty: '暂无规则。可添加域名、IP、端口或进程 (.exe)，或拖入 .yaml 文件。',
  rulesDefaultOther: '其余所有流量',

  settingsTitle: '设置',
  settingsSubtitle: '主题、语言、备份与工具',
  autoStartTitle: '随 Windows 启动',
  autoStartSub: '保存在配置中（默认关闭）',
  themeAppearanceTitle: '主题与配色',
  themeAppearanceSub: '深色/浅色模式与强调色',
  themeModeSection: '外观模式',
  themeAccentSection: '强调色',
  themeDark: '深色',
  themeLight: '浅色',
  accentSakura: '樱粉',
  accentOcean: '海洋',
  accentEmerald: '翡翠',
  accentAmber: '琥珀',
  accentViolet: '紫罗兰',
  accentMono: '石墨',
  lightThemeTitle: '浅色主题',
  lightThemeSub: '切换深色与浅色界面',
  reducedMotionTitle: '减少动画',
  reducedMotionSub: '关闭旋转与弹性动画',
  languageTitle: '界面语言',
  languageSub: 'Nexus. 显示语言',
  moreSection: '更多',
  coreGithubTitle: 'NexusCore (GitHub)',
  coreGithubInstalled: '已安装',
  coreGithubMissing: '下载经 SHA256 校验的 NexusCore.exe',
  logsTitle: '核心与引擎日志',
  logsSub: '实时输出、TG WS 与一键复制',
  backupsTitle: '配置备份',
  backupsSub: 'SQLite 快照与一键回滚',
  advancedTitle: '高级工具',
  advancedSub: '策略对比、离线测试、记忆、插件',
  guideTitle: '快速指南',
  guideSub: '4 步使用介绍',
  aboutTitle: '关于 Nexus.',
  aboutSub: 'v0.1 · 开源软件 (GPL-3.0)',

  sheetTheme: '主题与配色',
  sheetConnections: '实时连接',
  sheetAddons: '扩展插件 (.nexus)',
  sheetMarketplace: '扩展插件市场',
  sheetAutoTune: '智能优选与测速',
  sheetModeChoice: '路由模式',
  sheetEngines: '绕过引擎',
  sheetDoctor: '系统诊断',
  sheetDns: 'DNS 设置',
  sheetProfiles: 'Flowseal 2.0.0 配置',
  sheetRuleNew: '新建规则',
  sheetRuleEdit: '编辑规则',
  sheetServiceCheck: '连通性检测',
  sheetLogs: '事件日志',
  sheetHistory: '配置备份',
  sheetExplain: '测试规则',
  sheetAdvanced: '高级工具',
  sheetHybrid: '混合模式',
  sheetGaming: '游戏模式',
  sheetStudio: '策略对比',
  sheetPacketLab: '离线规则测试',
  sheetMemory: '网络记忆',
  sheetRadar: '匿名统计',
  sheetPlugins: '插件沙箱',
  sheetGenerator: '策略生成器',
  sheetTgWs: 'TG WS Proxy',
  sheetClashImport: '导入 Clash (.yaml)',
  sheetLanguage: '界面语言',
  sheetAbout: '关于 Nexus.',
  sheetCoreUpdate: 'NexusCore (GitHub)',
  tgwsNote: '本地 127.0.0.1 MTProto → WSS 代理，支持自动 Cloudflare Proxy 回退，无需 VPN 或管理员权限。',
  tgwsRunningTitle: '代理运行中',
  tgwsStoppedTitle: '代理已停止',
  tgwsStoppedHint: '开启后点击「在 Telegram 中连接」',
  tgwsAutoStartTitle: '随主开关启动',
  tgwsAutoStartSub: '与主开关同步启停',
  tgwsCfTitle: 'Cloudflare Proxy',
  tgwsCfSub: '通过 CF WS 绕过 Telegram IP 封锁',
  tgwsCfDomainsLabel: '自定义 CF 域名（可选）',
  tgwsCfDomainsPlaceholder: '自动池或 example.com',
  tgwsFallbackTitle: 'TCP 回退',
  tgwsFallbackSub: 'WS 失败时直连 TCP :443',
  tgwsConnectBtn: '在 Telegram 中连接',
  tgwsStartConnectBtn: '启动并连接',
  tgwsCopyLinkBtn: '复制 tg://',
  tgwsNewSecretBtn: '更换密钥',
  tgwsAdvancedTitle: '端口与 CF 域名',
  enginesStatPackets: '数据包',
  enginesStatDesync: '已绕过',
  enginesStatApps: '应用',
  enginesStatFlows: '连接流',
  enginesPresetTitle: '策略',
  enginesNativeSub: '内置 Rust 引擎',
  enginesDownloadDriver: '下载 WinDivert 2.2.2',
  enginesDownloadingDriver: '正在下载 WinDivert…',
  doctorSummaryOk: '系统就绪',
  doctorSummaryWarn: '存在警告',
  doctorSummaryErr: '需要处理',
  doctorRerunAria: '重新诊断',
  clashNote: '将 Clash / Mihomo .yaml 规则（域名、IP-CIDR、端口、PROCESS-NAME、MATCH）导入 Nexus.',
  clashTargetZapret: '绕过 (NexusEngine)',
  clashTargetMihomo: '代理 (Mihomo)',
  clashParseBtn: '解析并预览',
  clashApplyCountBtn: '应用 {count} 条规则',
  coreUpdateBtn: '从 GitHub 更新',
  coreDownloadBtn: '下载并启动',
  tourBack: '上一步',
  tourNext: '下一步',
  tourFinish: '开始',
  aboutBody: 'Nexus. — 轻量开源 DPI 绕过客户端（Svelte 5 + Tauri 2 + Rust NexusEngine），兼容 Zapret2、内置 TG WS Proxy 与 Clash YAML。GPL-3.0-only。',
  understood: '知道了',
};

const ES: Messages = {
  ...EN,
  navHome: 'Inicio',
  navRules: 'Reglas',
  navSettings: 'Ajustes',
  themeBtnTitle: 'Tema y colores',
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

  subDisconnected: 'Esperando API local de NexusCore',
  subStopped: 'Núcleo detenido',
  subStarting: 'Verificando e iniciando motor…',
  subRunning: 'Bypass activo',
  subDegraded: 'Activo con advertencias',
  subStopping: 'Deteniendo procesos…',
  subFaulted: 'Requiere diagnóstico',

  svcUnknown: 'Sin probar',
  svcChecking: 'Probando…',
  svcHealthy: 'Accesible',
  svcDegraded: 'Inestable',
  svcUnavailable: 'Inaccesible',

  powerAria: 'Encender o apagar NexusCore',
  footEngines: 'Motores',
  footDoctor: 'Diagnóstico',
  footLogs: 'Registros',
  downloadCoreBanner: 'Descargar NexusCore',
  downloadCoreBannerSub: 'Verificado con SHA256 desde GitHub Releases',
  downloadingCore: 'Descargando núcleo…',

  modeClassicTitle: 'Modo clásico',
  modeClassicDesc: 'Usa tu estrategia de bypass activa',
  modeSmartTitle: 'Modo inteligente',
  modeSmartDesc: 'Prueba alternativa automática ante fallos',
  modeHybridTitle: 'Modo híbrido',
  modeHybridDesc: 'Bypass + Mihomo con control de conflictos',
  modeExpertTitle: 'Modo experto',
  modeExpertDesc: 'Parámetros manuales con validación',
  modeClassicShort: 'Clásico',
  modeClassicShortSub: 'Estrategia activa',
  modeSmartShort: 'Inteligente',
  modeSmartShortSub: 'Cambio automático',

  dnsSystem: 'Sistema',
  dnsPlain: 'DNS simple',
  actionZapret2: 'Bypass',
  actionMihomo: 'Proxy',
  actionDirect: 'Directo',
  actionBlock: 'Bloquear',
  actionZapret2Desc: 'Bypass DPI (NexusEngine / Zapret2)',
  actionMihomoDesc: 'Proxy (Mihomo)',
  actionDirectDesc: 'Directo sin bypass',
  actionBlockDesc: 'Bloquear conexión',

  rulesTitle: 'Reglas',
  rulesSubtitle: 'Estrategia, motor y reglas propias',
  activeStrategyKicker: 'Estrategia activa',
  profilesCountSuffix: 'perfiles',
  downloadLabel: 'Descargar',
  activeStrategyHint: 'Cambiar estrategia, máscara SNI o motor',
  defaultProfilePlaceholder: 'Descargar Flowseal 2.0.0',
  smartGenTitle: 'Generador de estrategias',
  smartGenSub: 'Flags de Zapret2 o 3 variantes en 1 clic',
  tgwsBannerTitle: 'TG WS Proxy',
  tgwsBannerRunning: '{addr} · activas: {active}',
  tgwsBannerOff: 'Puente local MTProto → WSS para Telegram',
  offTag: 'Off',
  bentoEngine: 'Motor',
  bentoEngineReady: 'Zapret2',
  bentoEngineMissing: 'No cargado',
  bentoConnections: 'Conexiones',
  bentoConnectionsSub: 'Flujos vivos',
  bentoAddons: 'Complementos (.nexus)',
  bentoAddonsSub: 'Tienda y módulos',
  bentoAutoTune: 'Auto-ajuste',
  bentoAutoTuneSub: 'Ping y mejor',
  clashExportBtn: 'Copiar reglas (.yaml)',
  clashExportCopied: 'YAML de reglas copiado',
  bentoGaming: 'Juegos',
  bentoGamingSub: 'Rutas de juegos',
  bentoTestSite: 'Probar regla',
  bentoTestSiteSub: 'Ver coincidencia',
  customRulesTitle: 'Mis reglas',
  customRulesSub: 'Orden superior-inferior · arrastra Clash .yaml',
  addRuleBtn: '+ Añadir',
  rulesEmpty: 'Sin reglas aún. Añade dominio, IP, puerto o proceso (.exe), o arrastra un .yaml.',
  rulesDefaultOther: 'Resto del tráfico',

  settingsTitle: 'Ajustes',
  settingsSubtitle: 'Tema, idioma, copias y herramientas',
  autoStartTitle: 'Iniciar con Windows',
  autoStartSub: 'Guardado en config (apagado por defecto)',
  themeAppearanceTitle: 'Tema y colores',
  themeAppearanceSub: 'Modo claro/oscuro y paleta de acento',
  themeModeSection: 'Apariencia',
  themeAccentSection: 'Color de acento',
  themeDark: 'Oscuro',
  themeLight: 'Claro',
  accentSakura: 'Sakura',
  accentOcean: 'Océano',
  accentEmerald: 'Esmeralda',
  accentAmber: 'Ámbar',
  accentViolet: 'Violeta',
  accentMono: 'Grafito',
  lightThemeTitle: 'Tema claro',
  lightThemeSub: 'Tema oscuro o claro',
  reducedMotionTitle: 'Reducir animaciones',
  reducedMotionSub: 'Desactiva giros y efectos elásticos',
  languageTitle: 'Idioma',
  languageSub: 'Idioma de la interfaz',
  moreSection: 'Más',
  coreGithubTitle: 'NexusCore (GitHub)',
  coreGithubInstalled: 'Instalado',
  coreGithubMissing: 'Descargar NexusCore.exe verificado (SHA256)',
  logsTitle: 'Registros del núcleo',
  logsSub: 'Salida en vivo, TG WS y copia en 1 clic',
  backupsTitle: 'Copias de seguridad',
  backupsSub: 'Snapshots SQLite y restauración rápida',
  advancedTitle: 'Herramientas avanzadas',
  advancedSub: 'Diff, laboratorio offline, memoria, plugins',
  guideTitle: 'Guía rápida',
  guideSub: 'Recorrido de 4 pasos',
  aboutTitle: 'Acerca de Nexus.',
  aboutSub: 'v0.1 · Código abierto (GPL-3.0)',

  sheetTheme: 'Tema y colores',
  sheetConnections: 'Conexiones activas',
  sheetAddons: 'Complementos (.nexus)',
  sheetMarketplace: 'Tienda de complementos',
  sheetAutoTune: 'Auto-ajuste y ping',
  sheetModeChoice: 'Modo de ruta',
  sheetEngines: 'Motores de bypass',
  sheetDoctor: 'Diagnóstico',
  sheetDns: 'Ajustes DNS',
  sheetProfiles: 'Perfiles Flowseal 2.0.0',
  sheetRuleNew: 'Nueva regla',
  sheetRuleEdit: 'Editar regla',
  sheetServiceCheck: 'Prueba',
  sheetLogs: 'Registros',
  sheetHistory: 'Copias de seguridad',
  sheetExplain: 'Probar regla',
  sheetAdvanced: 'Avanzado',
  sheetHybrid: 'Modo híbrido',
  sheetGaming: 'Modo juegos',
  sheetStudio: 'Comparar estrategias',
  sheetPacketLab: 'Lab offline',
  sheetMemory: 'Memoria de red',
  sheetRadar: 'Radar anónimo',
  sheetPlugins: 'Sandbox de plugins',
  sheetGenerator: 'Generador',
  sheetTgWs: 'TG WS Proxy',
  sheetClashImport: 'Importar Clash (.yaml)',
  sheetLanguage: 'Idioma',
  sheetAbout: 'Acerca de Nexus.',
  sheetCoreUpdate: 'NexusCore (GitHub)',
  tgwsNote: 'Proxy local MTProto → WSS en 127.0.0.1 con respaldo automático Cloudflare Proxy. Sin VPN ni admin.',
  tgwsRunningTitle: 'Proxy activo',
  tgwsStoppedTitle: 'Proxy detenido',
  tgwsStoppedHint: 'Actívalo y pulsa «Conectar en Telegram»',
  tgwsAutoStartTitle: 'Iniciar con botón principal',
  tgwsAutoStartSub: 'Se activa y detiene con el núcleo',
  tgwsCfTitle: 'Cloudflare Proxy',
  tgwsCfSub: 'Evita bloqueos de IP de Telegram vía CF WS',
  tgwsCfDomainsLabel: 'Dominios CF propios (opcional)',
  tgwsCfDomainsPlaceholder: 'Pool auto o example.com',
  tgwsFallbackTitle: 'Respaldo TCP',
  tgwsFallbackSub: 'TCP :443 directo si falla WS',
  tgwsConnectBtn: 'Conectar en Telegram',
  tgwsStartConnectBtn: 'Iniciar y conectar',
  tgwsCopyLinkBtn: 'Copiar tg://',
  tgwsNewSecretBtn: 'Nuevo secreto',
  tgwsAdvancedTitle: 'Puerto y dominios CF',
  enginesStatPackets: 'Paquetes',
  enginesStatDesync: 'Desync',
  enginesStatApps: 'Apps',
  enginesStatFlows: 'Flujos',
  enginesPresetTitle: 'Estrategia',
  enginesNativeSub: 'Motor nativo Rust',
  enginesDownloadDriver: 'Descargar WinDivert 2.2.2',
  enginesDownloadingDriver: 'Descargando WinDivert…',
  doctorSummaryOk: 'Sistema listo',
  doctorSummaryWarn: 'Advertencias',
  doctorSummaryErr: 'Requiere atención',
  doctorRerunAria: 'Repetir diagnóstico',
  clashNote: 'Importa reglas Clash / Mihomo .yaml (dominios, IP-CIDR, puertos, PROCESS-NAME, MATCH) en Nexus.',
  clashTargetZapret: 'Bypass (NexusEngine)',
  clashTargetMihomo: 'Proxy (Mihomo)',
  clashParseBtn: 'Analizar y previsualizar',
  clashApplyCountBtn: 'Aplicar {count} reglas',
  coreUpdateBtn: 'Actualizar desde GitHub',
  coreDownloadBtn: 'Descargar e iniciar',
  tourBack: 'Atrás',
  tourNext: 'Siguiente',
  tourFinish: 'Empezar',
  aboutBody: 'Nexus. — cliente ligero de código abierto (Svelte 5 + Tauri 2 + Rust NexusEngine) con soporte Zapret2, TG WS Proxy y Clash YAML. GPL-3.0-only.',
  understood: 'Entendido',
};

const DE: Messages = {
  ...EN,
  navHome: 'Start',
  navRules: 'Regeln',
  navSettings: 'Optionen',
  themeBtnTitle: 'Design & Farben',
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
  subStopped: 'Kern gestoppt',
  subStarting: 'Prüfe & starte Engine…',
  subRunning: 'Bypass aktiv',
  subDegraded: 'Aktiv mit Warnungen',
  subStopping: 'Beende Prozesse…',
  subFaulted: 'Diagnose nötig',

  svcUnknown: 'Ungeprüft',
  svcChecking: 'Prüft…',
  svcHealthy: 'Erreichbar',
  svcDegraded: 'Instabil',
  svcUnavailable: 'Nicht erreichbar',

  powerAria: 'NexusCore umschalten',
  footEngines: 'Engines',
  footDoctor: 'Diagnose',
  footLogs: 'Logs',
  downloadCoreBanner: 'NexusCore laden',
  downloadCoreBannerSub: 'SHA256-geprüft von GitHub Releases',
  downloadingCore: 'Lade Kern…',

  modeClassicTitle: 'Klassischer Modus',
  modeClassicDesc: 'Nutzt die gewählte Bypass-Strategie',
  modeSmartTitle: 'Smart-Modus',
  modeSmartDesc: 'Automatischer Wechsel bei Störung',
  modeHybridTitle: 'Hybrid-Modus',
  modeHybridDesc: 'Bypass + Mihomo mit Konfliktschutz',
  modeExpertTitle: 'Expertenmodus',
  modeExpertDesc: 'Manuelle Parameter mit Prüfung',
  modeClassicShort: 'Klassisch',
  modeClassicShortSub: 'Aktive Strategie',
  modeSmartShort: 'Smart',
  modeSmartShortSub: 'Auto-Wechsel',

  dnsSystem: 'System',
  dnsPlain: 'Standard-DNS',
  actionZapret2: 'Bypass',
  actionMihomo: 'Proxy',
  actionDirect: 'Direkt',
  actionBlock: 'Block',
  actionZapret2Desc: 'DPI-Bypass (NexusEngine / Zapret2)',
  actionMihomoDesc: 'Proxy (Mihomo)',
  actionDirectDesc: 'Direkt ohne Bypass',
  actionBlockDesc: 'Verbindung blockieren',

  rulesTitle: 'Regeln',
  rulesSubtitle: 'Strategie, Engine und Ausnahmen',
  activeStrategyKicker: 'Aktive Strategie',
  profilesCountSuffix: 'Profile',
  downloadLabel: 'Laden',
  activeStrategyHint: 'Strategie, SNI-Tarnung oder Engine wechseln',
  defaultProfilePlaceholder: 'Flowseal 2.0.0 laden',
  smartGenTitle: 'Strategie-Generator',
  smartGenSub: 'Zapret2-Flags oder 3 Varianten per Klick',
  tgwsBannerTitle: 'TG WS Proxy',
  tgwsBannerRunning: '{addr} · aktiv: {active}',
  tgwsBannerOff: 'Lokale MTProto → WSS Bridge für Telegram',
  offTag: 'Aus',
  bentoEngine: 'Engine',
  bentoEngineReady: 'Zapret2',
  bentoEngineMissing: 'Nicht geladen',
  bentoConnections: 'Verbindungen',
  bentoConnectionsSub: 'Live-Flows',
  bentoAddons: 'Addons (.nexus)',
  bentoAddonsSub: 'Marktplatz & Module',
  bentoAutoTune: 'Auto-Tune',
  bentoAutoTuneSub: 'Ping & Best',
  clashExportBtn: 'Regeln kopieren (.yaml)',
  clashExportCopied: 'Regeln-YAML kopiert',
  bentoGaming: 'Gaming',
  bentoGamingSub: 'Spiel-Routen',
  bentoTestSite: 'Regeltest',
  bentoTestSiteSub: 'Treffer prüfen',
  customRulesTitle: 'Eigene Regeln',
  customRulesSub: 'Von oben nach unten · Clash .yaml ablegen',
  addRuleBtn: '+ Neu',
  rulesEmpty: 'Noch keine Regeln. Domain, IP, Port oder Prozess (.exe) anlegen oder .yaml ablegen.',
  rulesDefaultOther: 'Übriger Verkehr',

  settingsTitle: 'Optionen',
  settingsSubtitle: 'Design, Sprache, Backups und Tools',
  autoStartTitle: 'Mit Windows starten',
  autoStartSub: 'In Config gespeichert (standardmäßig aus)',
  themeAppearanceTitle: 'Design & Akzente',
  themeAppearanceSub: 'Hell/Dunkel und Akzentfarbe',
  themeModeSection: 'Modus',
  themeAccentSection: 'Akzentfarbe',
  themeDark: 'Dunkel',
  themeLight: 'Hell',
  accentSakura: 'Sakura',
  accentOcean: 'Ozean',
  accentEmerald: 'Smaragd',
  accentAmber: 'Bernstein',
  accentViolet: 'Violett',
  accentMono: 'Graphit',
  lightThemeTitle: 'Helles Design',
  lightThemeSub: 'Dunkle oder helle Oberfläche',
  reducedMotionTitle: 'Weniger Animationen',
  reducedMotionSub: 'Deaktiviert Rotationen und Federeffekte',
  languageTitle: 'Sprache',
  languageSub: 'Oberflächensprache',
  moreSection: 'Weitere',
  coreGithubTitle: 'NexusCore (GitHub)',
  coreGithubInstalled: 'Installiert',
  coreGithubMissing: 'NexusCore.exe per SHA256 laden',
  logsTitle: 'Kern- & Engine-Logs',
  logsSub: 'Live-Ausgabe, TG WS & 1-Klick-Kopie',
  backupsTitle: 'Backups',
  backupsSub: 'SQLite-Snapshots & 1-Klick-Rollback',
  advancedTitle: 'Erweitert',
  advancedSub: 'Diff, Offline-Test, Speicher, Plugins',
  guideTitle: 'Kurzanleitung',
  guideSub: '4-Schritte-Überblick',
  aboutTitle: 'Über Nexus.',
  aboutSub: 'v0.1 · Open Source (GPL-3.0)',

  sheetTheme: 'Design & Farben',
  sheetConnections: 'Aktive Verbindungen',
  sheetAddons: 'Addons (.nexus)',
  sheetMarketplace: 'Addon-Marktplatz',
  sheetAutoTune: 'Auto-Tune & Ping',
  sheetModeChoice: 'Routing-Modus',
  sheetEngines: 'Bypass-Engines',
  sheetDoctor: 'Diagnose',
  sheetDns: 'DNS-Einstellungen',
  sheetProfiles: 'Flowseal 2.0.0 Profile',
  sheetRuleNew: 'Neue Regel',
  sheetRuleEdit: 'Regel bearbeiten',
  sheetServiceCheck: 'Prüfung',
  sheetLogs: 'Ereignislog',
  sheetHistory: 'Backups',
  sheetExplain: 'Regeltest',
  sheetAdvanced: 'Erweitert',
  sheetHybrid: 'Hybrid-Modus',
  sheetGaming: 'Gaming Guard',
  sheetStudio: 'Strategie-Diff',
  sheetPacketLab: 'Packet Lab (Offline)',
  sheetMemory: 'Netzwerkspeicher',
  sheetRadar: 'Anonymer Radar',
  sheetPlugins: 'Plugin-Sandbox',
  sheetGenerator: 'Strategie-Generator',
  sheetTgWs: 'TG WS Proxy',
  sheetClashImport: 'Clash-Import (.yaml)',
  sheetLanguage: 'Sprache',
  sheetAbout: 'Über Nexus.',
  sheetCoreUpdate: 'NexusCore (GitHub)',
  tgwsNote: 'Lokaler MTProto → WSS Proxy auf 127.0.0.1 mit Auto-Cloudflare-Proxy. Kein VPN oder Admin nötig.',
  tgwsRunningTitle: 'Proxy aktiv',
  tgwsStoppedTitle: 'Proxy gestoppt',
  tgwsStoppedHint: 'Einschalten & „In Telegram verbinden“ klicken',
  tgwsAutoStartTitle: 'Mit Hauptschalter starten',
  tgwsAutoStartSub: 'Startet & stoppt mit dem Kern',
  tgwsCfTitle: 'Cloudflare Proxy',
  tgwsCfSub: 'Telegram-IP-Sperren via CF WS umgehen',
  tgwsCfDomainsLabel: 'Eigene CF-Domains (optional)',
  tgwsCfDomainsPlaceholder: 'Auto-Pool oder example.com',
  tgwsFallbackTitle: 'TCP-Fallback',
  tgwsFallbackSub: 'Direktes TCP :443 falls WS scheitert',
  tgwsConnectBtn: 'In Telegram verbinden',
  tgwsStartConnectBtn: 'Starten & verbinden',
  tgwsCopyLinkBtn: 'tg:// kopieren',
  tgwsNewSecretBtn: 'Neues Secret',
  tgwsAdvancedTitle: 'Port & CF-Domains',
  enginesStatPackets: 'Pakete',
  enginesStatDesync: 'Desync',
  enginesStatApps: 'Apps',
  enginesStatFlows: 'Flows',
  enginesPresetTitle: 'Strategie',
  enginesNativeSub: 'Integrierte Rust-Engine',
  enginesDownloadDriver: 'WinDivert 2.2.2 laden',
  enginesDownloadingDriver: 'Lade WinDivert…',
  doctorSummaryOk: 'System bereit',
  doctorSummaryWarn: 'Warnungen',
  doctorSummaryErr: 'Prüfung nötig',
  doctorRerunAria: 'Diagnose wiederholen',
  clashNote: 'Importiert Clash/Mihomo-.yaml-Regeln (Domains, IP-CIDR, Ports, PROCESS-NAME, MATCH) in Nexus.',
  clashTargetZapret: 'Bypass (NexusEngine)',
  clashTargetMihomo: 'Proxy (Mihomo)',
  clashParseBtn: 'Prüfen & Vorschau',
  clashApplyCountBtn: '{count} Regeln anwenden',
  coreUpdateBtn: 'Von GitHub aktualisieren',
  coreDownloadBtn: 'Laden & starten',
  tourBack: 'Zurück',
  tourNext: 'Weiter',
  tourFinish: 'Loslegen',
  aboutBody: 'Nexus. — kompakter Open-Source-Client (Svelte 5 + Tauri 2 + Rust NexusEngine) mit Zapret2-Support, TG WS Proxy und Clash YAML. GPL-3.0-only.',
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
