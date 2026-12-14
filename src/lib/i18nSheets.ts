import type { Locale } from './i18n';

export interface SheetMessages {
  // Common
  selected: string;
  select: string;
  active: string;
  apply: string;
  save: string;
  delete: string;
  clear: string;
  ok: string;
  important: string;
  missing: string;
  verified: string;
  argsSuffix: string;
  byteUnits: [string, string, string, string];

  // Mode Choice
  modeChoiceNote: string;
  modeClassicLongDesc: string;

  // DNS
  dnsNote: string;
  dnsSystemDesc: string;
  dnsPlainDesc: string;
  dnsDohDesc: string;
  dnsDotDesc: string;

  // Profiles / Strategies
  profilesNote: string;
  profilesCreateCustom: string;
  profilesUpdating: string;
  profilesUpdateFlowseal: string;
  profilesMySection: string;
  profilesListSection: string;
  profilesShaOk: string;
  profilesShaMismatch: string;
  profilesManualDirLabel: string;
  profilesImportFromDir: string;
  profilesDeleteAria: string;

  // Rule Editor
  ruleEditorNote: string;
  ruleDomainLabel: string;
  ruleExactLabel: string;
  ruleKeywordLabel: string;
  ruleIpLabel: string;
  ruleAppLabel: string;
  ruleGeositeLabel: string;
  ruleGeoipLabel: string;
  ruleNetworkLabel: string;
  ruleQuickSection: string;
  ruleAppEngineWarn: string;
  ruleAppSwitchBtn: string;
  rulePortRequired: string;
  rulePortOptional: string;
  ruleActionLabel: string;
  ruleSaveBtn: string;
  ruleNeedTarget: string;
  ruleBadPort: string;
  ruleSaved: string;
  ruleDeleted: string;

  // Live Connections Monitor
  connSearchPlaceholder: string;
  connFilterAll: string;
  connPause: string;
  connResume: string;
  connEmpty: string;
  connEmptyStopped: string;
  connMakeRuleBtn: string;
  connCountLabel: string;

  // Auto-Tune & Benchmark
  autoTuneNote: string;
  autoTunePingBtn: string;
  autoTuneFindBestBtn: string;
  autoTuneTesting: string;
  autoTuneSitesSection: string;
  autoTunePresetsSection: string;
  autoTuneWinnerTag: string;
  autoTuneApplied: string;
  autoTuneNeedRunning: string;

  // Addons & Marketplace
  addonsNote: string;
  addonsMarketplaceBtn: string;
  addonsFolderBtn: string;
  addonsRefreshBtn: string;
  addonsInstalledSection: string;
  addonsEmpty: string;
  addonsCatVisual: string;
  addonsCatFunctional: string;
  addonsMarketNote: string;
  addonsMarketRepoLabel: string;
  addonsMarketLoadBtn: string;
  addonsMarketLoading: string;
  addonsMarketInstallBtn: string;
  addonsMarketInstalledTag: string;
  addonsMarketEmpty: string;
  addonsBackBtn: string;

  // Service Detail
  serviceStatusLabel: string;
  serviceNotCheckedHint: string;
  serviceCheckingBtn: string;
  serviceCheckNowBtn: string;
  serviceTgWsRunningBtn: string;
  serviceTgWsEnableBtn: string;
  serviceOpenDoctorBtn: string;

  // Logs
  logNote: string;
  logFilterAll: string;
  logFilterCore: string;
  logFilterErr: string;
  logCopyBtn: string;
  logEmpty: string;

  // Engines
  enginesNote: string;
  enginesEmptyNote: string;
  enginesDownloadBtn: string;
  enginesVersionUnknown: string;
  enginesShaChecked: string;
  enginesTgWsSection: string;
  enginesMaskTitle: string;
  enginesMaskSub: string;
  enginesMaskPlaceholder: string;
  enginesMaskApply: string;
  enginesMaskApplied: string;
  enginesTgWsListening: string;
  enginesTgWsIdle: string;

  // Doctor
  doctorNote: string;
  doctorChecking: string;
  doctorPrivLabel: string;
  doctorPrivElevated: string;
  doctorPrivStandard: string;
  doctorPrivUnknown: string;
  doctorEmpty: string;

  // History / Backups
  historyNote: string;
  historySaveNowBtn: string;
  historyEmpty: string;
  historyVersionPrefix: string;
  historyIntegrityOk: string;
  historyIntegrityBad: string;
  historyRestoreBtn: string;

  // Explain / Test rule
  explainNote: string;
  explainSiteLabel: string;
  explainAppLabel: string;
  explainPortLabel: string;
  explainCheckBtn: string;
  explainResultPrefix: string;
  explainFallbackUsed: string;
  explainMatchedRule: string;

  // Advanced menu
  advancedNote: string;
  advDnsTitle: string;
  advDnsSub: string;
  advExplainTitle: string;
  advExplainSub: string;
  advStudioTitle: string;
  advStudioSub: string;
  advLabTitle: string;
  advLabSub: string;
  advMemoryTitle: string;
  advMemorySub: string;
  advRadarTitle: string;
  advRadarSub: string;
  advHybridTitle: string;
  advHybridSub: string;
  advPluginsTitle: string;
  advPluginsSub: string;

  // Hybrid Checker
  hybridNote: string;
  hybridZapretTitle: string;
  hybridZapretSub: string;
  hybridMihomoTitle: string;
  hybridMihomoSub: string;
  hybridTunTitle: string;
  hybridTunSub: string;
  hybridVmTitle: string;
  hybridVmSub: string;
  hybridPortLabel: string;
  hybridCheckBtn: string;
  hybridNoConflicts: string;
  hybridBlockedTitle: string;
  hybridConflictTag: string;

  // Gaming Guard
  gamingNote: string;
  gamingNativeNote: string;
  gamingOpenRulesBtn: string;
  gamingCidrLabel: string;
  gamingPortLabel: string;
  gamingExeLabel: string;
  gamingCheckBtn: string;
  gamingRuleTitle: string;
  gamingRuleSub: string;
  gamingAny: string;
  gamingExeUnsupportedTitle: string;
  gamingExeUnsupportedSub: string;

  // Strategy Studio
  studioNote: string;
  studioFirstLabel: string;
  studioSecondLabel: string;
  studioDiffBtn: string;
  studioArgsFiles: string;
  studioDownloadFirst: string;
  studioLuaLabel: string;
  studioLuaCheckBtn: string;
  studioLuaSafe: string;
  studioLuaBlocked: string;

  // Packet Lab
  labNote: string;
  labRunBtn: string;
  labMatched: string;
  labHashPrefix: string;
  labMismatch: string;

  // Network Memory
  memoryNote: string;
  memoryEmpty: string;
  memoryStats: string;
  memoryClearBtn: string;

  // Radar
  radarNote: string;
  radarToggleTitle: string;
  radarToggleSub: string;

  // Plugins
  pluginsNote: string;
  pluginsUntrustedTitle: string;
  pluginsUntrustedSub: string;
  pluginsAllowed: string;
  pluginsDenied: string;
  pluginsTrustedTitle: string;
  pluginsTrustedSub: string;
  pluginsQuotaTitle: string;
  pluginsQuotaSub: string;

  // Generator
  genTabSimple: string;
  genTabAdvanced: string;
  genSimpleNote: string;
  genSmartPackBusy: string;
  genSmartPackBtn: string;
  genReadyVariants: string;
  genOrGoal: string;
  genPresetBalanced: string;
  genPresetBalancedSub: string;
  genPresetVoice: string;
  genPresetVoiceSub: string;
  genPresetTspu: string;
  genPresetTspuSub: string;
  genPresetFakeTls: string;
  genPresetFakeTlsSub: string;
  genPresetSni: string;
  genPresetSniSub: string;
  genPresetTtl: string;
  genPresetTtlSub: string;
  genPresetAlt: string;
  genPresetAltSub: string;
  genPresetPing: string;
  genPresetPingSub: string;
  genWhatToOpen: string;
  genChipGeneral: string;
  genChipGamePorts: string;
  genCustomSitesLabel: string;
  genCreating: string;
  genCreateApplyBtn: string;
  genAdvNote: string;
  genNameLabel: string;
  genNamePlaceholder: string;
  genTlsLabel: string;
  genTlsMultisplit: string;
  genTlsFakeSeq: string;
  genTlsHostFake: string;
  genTlsFakeTls: string;
  genTlsMultidisorder: string;
  genQuicLabel: string;
  genQuicStandard: string;
  genQuicDual: string;
  genQuicDisabled: string;
  genYtWsLabel: string;
  genYtWsDisabled: string;
  genCustomDomainsAdvLabel: string;
  genDiscordSub: string;
  genGeneralTitle: string;
  genGameFilterTitle: string;
  genGameFilterSub: string;
  genPreviewFlags: string;
  genHide: string;
  genFlags: string;
  genRefreshBtn: string;
  genSaveApplyBtn: string;
}

const EN: SheetMessages = {
  selected: 'Selected',
  select: 'Select',
  active: 'Active',
  apply: 'Apply',
  save: 'Save',
  delete: 'Delete',
  clear: 'Clear',
  ok: 'OK',
  important: 'Note',
  missing: 'missing',
  verified: 'Verified',
  argsSuffix: 'args',
  byteUnits: ['B', 'KB', 'MB', 'GB'],

  modeChoiceNote: 'Choose how Nexus. manages bypass. Classic is best for most users.',
  modeClassicLongDesc: 'Runs your active strategy steadily',

  dnsNote: 'Used inside Nexus. only — never alters Windows DNS settings.',
  dnsSystemDesc: 'Default Windows DNS',
  dnsPlainDesc: 'Direct unencrypted DNS',
  dnsDohDesc: 'Encrypted DNS over HTTPS',
  dnsDotDesc: 'Encrypted DNS over TLS (:853)',

  profilesNote: 'Custom strategies and Flowseal 2.0.0 profiles for Zapret2.',
  profilesCreateCustom: '+ Create strategy',
  profilesUpdating: 'Downloading…',
  profilesUpdateFlowseal: 'Update Flowseal',
  profilesMySection: 'My strategies',
  profilesListSection: 'Flowseal profiles',
  profilesShaOk: 'SHA256 OK',
  profilesShaMismatch: 'Mismatch',
  profilesManualDirLabel: 'Local folder path',
  profilesImportFromDir: 'Import folder',
  profilesDeleteAria: 'Delete strategy',

  ruleEditorNote: 'Mihomo-style rule for NexusEngine (all 9 match types incl. .exe & GEOSITE/GEOIP).',
  ruleDomainLabel: 'Domain suffix (incl. subdomains, e.g. youtube.com)',
  ruleExactLabel: 'Exact domain (only this host, e.g. discord.com)',
  ruleKeywordLabel: 'Domain keyword (substring, e.g. roblox)',
  ruleIpLabel: 'IP subnet (CIDR, e.g. 198.51.100.0/24)',
  ruleAppLabel: 'Process (.exe, e.g. RobloxPlayerBeta.exe)',
  ruleGeositeLabel: 'Built-in site group (GEOSITE)',
  ruleGeoipLabel: 'Built-in IP group (GEOIP)',
  ruleNetworkLabel: 'Transport protocol (NETWORK)',
  ruleQuickSection: 'Quick games & templates',
  ruleAppEngineWarn: 'PROCESS-NAME requires NexusEngine (Zapret2 only matches domains/IP/ports).',
  ruleAppSwitchBtn: 'Use NexusEngine',
  rulePortRequired: 'Port (required, 1–65535)',
  rulePortOptional: 'Port (optional, e.g. 443)',
  ruleActionLabel: 'Rule action',
  ruleSaveBtn: 'Save rule',
  ruleNeedTarget: 'Fill in the match field',
  ruleBadPort: 'Port must be 1–65535',
  ruleSaved: 'Rule saved',
  ruleDeleted: 'Rule deleted',

  connSearchPlaceholder: 'Search domain, .exe, IP, port…',
  connFilterAll: 'All',
  connPause: 'Pause',
  connResume: 'Live',
  connEmpty: 'No matching connections yet.',
  connEmptyStopped: 'Start NexusEngine to monitor live connections.',
  connMakeRuleBtn: '+ Rule',
  connCountLabel: 'Showing {shown} of {total}',

  autoTuneNote: 'Measures real TLS 443 latency and finds the fastest working strategy for your ISP.',
  autoTunePingBtn: 'Test sites',
  autoTuneFindBestBtn: 'Find best strategy',
  autoTuneTesting: 'Testing…',
  autoTuneSitesSection: 'Site reachability (TLS 443)',
  autoTunePresetsSection: 'Strategy comparison',
  autoTuneWinnerTag: 'Best',
  autoTuneApplied: 'Selected:',
  autoTuneNeedRunning: 'Start NexusEngine first to benchmark strategies.',

  addonsNote: 'Install .nexus addons for custom visuals, widgets, and integrations.',
  addonsMarketplaceBtn: 'Marketplace',
  addonsFolderBtn: 'Folder',
  addonsRefreshBtn: 'Refresh',
  addonsInstalledSection: 'Installed addons',
  addonsEmpty: 'No .nexus addons in folder yet.',
  addonsCatVisual: 'Visual',
  addonsCatFunctional: 'Feature',
  addonsMarketNote: 'Fetches index.json from a GitHub repo and verifies .nexus files by SHA256.',
  addonsMarketRepoLabel: 'GitHub repo (owner/repo)',
  addonsMarketLoadBtn: 'Load catalog',
  addonsMarketLoading: 'Loading…',
  addonsMarketInstallBtn: 'Install',
  addonsMarketInstalledTag: 'Installed',
  addonsMarketEmpty: 'No addons found in this repository.',
  addonsBackBtn: '← Installed',

  serviceStatusLabel: 'Status:',
  serviceNotCheckedHint: 'Not checked yet. Tap below to run a real TLS 443 probe.',
  serviceCheckingBtn: 'Checking…',
  serviceCheckNowBtn: 'Check now',
  serviceTgWsRunningBtn: 'TG WS Proxy (:{port}) — settings',
  serviceTgWsEnableBtn: 'Enable TG WS Proxy',
  serviceOpenDoctorBtn: 'Open diagnostics',

  logNote: 'Live core & engine logs. File: {path}.',
  logFilterAll: 'All',
  logFilterCore: 'Core',
  logFilterErr: 'Errors',
  logCopyBtn: 'Copy logs',
  logEmpty: 'No entries for this filter.',

  enginesNote: 'Packet-level DPI bypass. NexusEngine runs natively in Rust; Zapret2 runs verified Flowseal binaries.',
  enginesEmptyNote: 'Zapret2 files not downloaded yet.',
  enginesDownloadBtn: 'Download Flowseal 2.0.0',
  enginesVersionUnknown: 'unknown',
  enginesShaChecked: 'SHA256 verified',
  enginesTgWsSection: 'Built-in Telegram proxy',
  enginesMaskTitle: 'Traffic mask (SNI)',
  enginesMaskSub: 'Whitelisted domain for TLS & voice decoys',
  enginesMaskPlaceholder: 'Custom domain, e.g. vk.com',
  enginesMaskApply: 'Apply',
  enginesMaskApplied: 'Mask:',
  enginesTgWsListening: 'Listening on {addr}',
  enginesTgWsIdle: 'Rust WSS bridge for Telegram',

  doctorNote: 'Read-only check: privileges, SHA256 integrity, and conflicts.',
  doctorChecking: 'Running diagnostics…',
  doctorPrivLabel: 'Privileges:',
  doctorPrivElevated: 'Admin (OK)',
  doctorPrivStandard: 'Standard user (Admin needed)',
  doctorPrivUnknown: 'Unknown',
  doctorEmpty: 'Tap to run diagnostics.',

  historyNote: 'Auto-versioned snapshots. Tap Restore to roll back.',
  historySaveNowBtn: 'Save snapshot',
  historyEmpty: 'No backups yet.',
  historyVersionPrefix: 'Rev',
  historyIntegrityOk: 'OK',
  historyIntegrityBad: 'Corrupted',
  historyRestoreBtn: 'Restore',

  explainNote: 'Check which rule matches a domain, app (.exe), or port.',
  explainSiteLabel: 'Domain (optional)',
  explainAppLabel: 'Process (.exe, optional)',
  explainPortLabel: 'Port (e.g. 443)',
  explainCheckBtn: 'Test route',
  explainResultPrefix: 'Action:',
  explainFallbackUsed: 'No custom rule matched — default action',
  explainMatchedRule: 'Matched: {id}',

  advancedNote: 'DNS, rule tester, strategy diff, offline lab, memory, and privacy.',
  advDnsTitle: 'DNS Settings',
  advDnsSub: 'System, Plain, DoH, or DoT (local only)',
  advExplainTitle: 'Test Site / Rule',
  advExplainSub: 'Check which rule matches a domain or .exe',
  advStudioTitle: 'Strategy Diff & Lua Check',
  advStudioSub: 'Compare profiles & statically scan Lua',
  advLabTitle: 'Packet Lab (Offline)',
  advLabSub: 'Test rules on 3 fixtures without live capture',
  advMemoryTitle: 'Network Memory',
  advMemorySub: 'Local per-network strategy history',
  advRadarTitle: 'Anonymous Radar',
  advRadarSub: 'Off by default (strict opt-in)',
  advHybridTitle: 'Hybrid Check',
  advHybridSub: 'Check Zapret2 + Mihomo conflicts',
  advPluginsTitle: 'Plugin Sandbox',
  advPluginsSub: 'Capability limits & unsigned block',

  hybridNote: 'Validate Zapret2 + Mihomo setup to avoid capture conflicts.',
  hybridZapretTitle: 'Zapret2 (80 & 443)',
  hybridZapretSub: 'DPI bypass layer',
  hybridMihomoTitle: 'Mihomo proxy',
  hybridMihomoSub: 'Secondary route for selected sites',
  hybridTunTitle: 'Mihomo global TUN',
  hybridTunSub: 'Conflicts with packet capture',
  hybridVmTitle: 'Verified on Windows VM',
  hybridVmSub: 'Safety confirmation',
  hybridPortLabel: 'Mihomo proxy port (e.g. 7890)',
  hybridCheckBtn: 'Check conflicts',
  hybridNoConflicts: 'OK:',
  hybridBlockedTitle: 'Blocked by safety guard',
  hybridConflictTag: 'Conflict',

  gamingNote: 'Direct routes for games (low ping, anti-cheat safe). Preview IP/port exclusions below.',
  gamingNativeNote: 'NexusEngine supports per-game .exe rules (Bypass for Roblox or Direct for anti-cheat) right in Custom Rules.',
  gamingOpenRulesBtn: '+ Add game rule (.exe)',
  gamingCidrLabel: 'Game subnet (IP/CIDR)',
  gamingPortLabel: 'Game UDP port',
  gamingExeLabel: 'Game process (.exe)',
  gamingCheckBtn: 'Preview rules',
  gamingRuleTitle: 'Rule ({id})',
  gamingRuleSub: 'CIDR {cidr} · UDP {port}',
  gamingAny: 'any',
  gamingExeUnsupportedTitle: '.exe filter unsupported in Zapret2',
  gamingExeUnsupportedSub: 'Switch to NexusEngine for PROCESS-NAME, or use subnet/port.',

  studioNote: 'Compare two Flowseal profiles and statically scan Lua without executing.',
  studioFirstLabel: 'Base profile',
  studioSecondLabel: 'Target profile',
  studioDiffBtn: 'Show diff',
  studioArgsFiles: 'Args: +{aa}/−{ra} · Files: +{af}/−{rf}',
  studioDownloadFirst: 'Download Flowseal 2.0.0 profiles first.',
  studioLuaLabel: 'Lua static check (try os.execute)',
  studioLuaCheckBtn: 'Validate offline',
  studioLuaSafe: 'Safe ({bytes} B):',
  studioLuaBlocked: 'Blocked:',

  labNote: 'Tests your rules on 3 offline fixtures without touching live traffic.',
  labRunBtn: 'Run offline test',
  labMatched: 'Matched {ok}/{total}',
  labHashPrefix: 'SHA256:',
  labMismatch: 'Mismatch',

  memoryNote: 'Remembers working strategies locally per network. Never leaves your PC.',
  memoryEmpty: 'No records yet.',
  memoryStats: 'OK: {ok} · Fail: {fail}',
  memoryClearBtn: 'Clear memory',

  radarNote: 'Optional anonymous metrics. Off by default; never collects IPs or domains.',
  radarToggleTitle: 'Allow Anonymous Radar',
  radarToggleSub: 'Min cohort {cohort} · Max {days}d · Upload off',

  pluginsNote: 'Unsigned plugins blocked; trusted plugins have zero disk/network/process access.',
  pluginsUntrustedTitle: 'Untrusted plugins',
  pluginsUntrustedSub: 'Unsigned modules',
  pluginsAllowed: 'Allowed',
  pluginsDenied: 'Denied',
  pluginsTrustedTitle: 'Trusted permissions',
  pluginsTrustedSub: 'Read-only health & anonymized events',
  pluginsQuotaTitle: 'Quotas',
  pluginsQuotaSub: 'RAM ≤ {mb} MB · Time ≤ {ms} ms',

  genTabSimple: 'Simple',
  genTabAdvanced: 'Advanced',
  genSimpleNote: 'Build a custom Zapret2 profile or generate 3 variants in 1 click.',
  genSmartPackBusy: 'Generating…',
  genSmartPackBtn: 'Generate 3 variants',
  genReadyVariants: 'Variants',
  genOrGoal: 'Or pick a goal',
  genPresetBalanced: 'Universal (AutoTTL)',
  genPresetBalancedSub: 'Disorder + AutoTTL + Voice sweep',
  genPresetVoice: 'BadSum Shield',
  genPresetVoiceSub: 'Hop-free badsum · TCP & Discord Voice',
  genPresetTspu: 'Heavy TSPU (BadSeq)',
  genPresetTspuSub: 'SEQ shift + DualBurst (no TTL/BadSum)',
  genPresetFakeTls: 'Fake TLS Auto',
  genPresetFakeTlsSub: 'Fake handshake + disorder',
  genPresetSni: 'SNI Shield',
  genPresetSniSub: 'HostFakeSplit SNI',
  genPresetTtl: 'Flowseal SeqOvl',
  genPresetTtlSub: '517B TLS SeqOvl + AutoTTL · YouTube & voice',
  genPresetAlt: 'ALT (BadSeq)',
  genPresetAltSub: 'Sequence-shift bypass',
  genPresetPing: 'Low Ping',
  genPresetPingSub: 'Lightweight for games',
  genWhatToOpen: 'Targets',
  genChipGeneral: 'General sites',
  genChipGamePorts: 'Game ports',
  genCustomSitesLabel: 'Extra domains (comma-separated)',
  genCreating: 'Creating…',
  genCreateApplyBtn: 'Create & apply',
  genAdvNote: 'Custom Zapret2 v1.0.7 flags with pre-launch validation.',
  genNameLabel: 'Strategy name',
  genNamePlaceholder: 'My strategy',
  genTlsLabel: 'TLS desync',
  genTlsMultisplit: 'Multisplit + SeqOvl',
  genTlsFakeSeq: 'Fake Seq + Multisplit',
  genTlsHostFake: 'HostFakeSplit',
  genTlsFakeTls: 'Fake TLS',
  genTlsMultidisorder: 'Multidisorder',
  genQuicLabel: 'QUIC (UDP 443)',
  genQuicStandard: 'Standard Fake QUIC',
  genQuicDual: 'Dual Fake + UDPLen',
  genQuicDisabled: 'Disabled',
  genYtWsLabel: 'YouTube WS',
  genYtWsDisabled: 'Disabled',
  genCustomDomainsAdvLabel: 'Custom domains (comma-separated)',
  genDiscordSub: 'UDP voice + TCP media',
  genGeneralTitle: 'General lists',
  genGameFilterTitle: 'Game filter',
  genGameFilterSub: 'Ports 1024–65535',
  genPreviewFlags: 'Preview: {count} flags',
  genHide: 'Hide',
  genFlags: 'Flags',
  genRefreshBtn: 'Refresh',
  genSaveApplyBtn: 'Save & apply',
};

const RU: SheetMessages = {
  selected: 'Выбран',
  select: 'Выбрать',
  active: 'Активен',
  apply: 'Применить',
  save: 'Сохранить',
  delete: 'Удалить',
  clear: 'Очистить',
  ok: 'ОК',
  important: 'Важно',
  missing: 'нет',
  verified: 'Проверен',
  argsSuffix: 'арг.',
  byteUnits: ['Б', 'КБ', 'МБ', 'ГБ'],

  modeChoiceNote: 'Выберите режим управления обходом. Классический подходит большинству.',
  modeClassicLongDesc: 'Стабильно работает выбранная стратегия',

  dnsNote: 'Работает только внутри Nexus. и не меняет системный DNS Windows.',
  dnsSystemDesc: 'Стандартный DNS Windows',
  dnsPlainDesc: 'Обычный DNS без шифрования',
  dnsDohDesc: 'Шифрованный DNS (HTTPS)',
  dnsDotDesc: 'Шифрованный DNS (TLS :853)',

  profilesNote: 'Свои стратегии и профили Flowseal 2.0.0 для движка Zapret2.',
  profilesCreateCustom: '+ Создать стратегию',
  profilesUpdating: 'Загрузка…',
  profilesUpdateFlowseal: 'Обновить Flowseal',
  profilesMySection: 'Мои стратегии',
  profilesListSection: 'Профили Flowseal',
  profilesShaOk: 'SHA256 OK',
  profilesShaMismatch: 'Не совпал',
  profilesManualDirLabel: 'Локальная папка',
  profilesImportFromDir: 'Импорт из папки',
  profilesDeleteAria: 'Удалить стратегию',

  ruleEditorNote: 'Правила как в Mihomo: все 9 типов (домены, .exe, GEOSITE/GEOIP, порты, сеть).',
  ruleDomainLabel: 'Домен и поддомены (напр. youtube.com)',
  ruleExactLabel: 'Точный домен (только этот хост, напр. discord.com)',
  ruleKeywordLabel: 'Ключевое слово в домене (напр. roblox)',
  ruleIpLabel: 'IP-подсеть (CIDR, напр. 198.51.100.0/24)',
  ruleAppLabel: 'Процесс (.exe, напр. RobloxPlayerBeta.exe)',
  ruleGeositeLabel: 'Встроенная группа сайтов (GEOSITE)',
  ruleGeoipLabel: 'Встроенная группа IP (GEOIP)',
  ruleNetworkLabel: 'Протокол (NETWORK)',
  ruleQuickSection: 'Быстрые шаблоны и игры',
  ruleAppEngineWarn: 'PROCESS-NAME работает в NexusEngine (Zapret2 видит только домены/IP/порты).',
  ruleAppSwitchBtn: 'Включить NexusEngine',
  rulePortRequired: 'Порт (обязательно, 1–65535)',
  rulePortOptional: 'Порт (необязательно, напр. 443)',
  ruleActionLabel: 'Действие',
  ruleSaveBtn: 'Сохранить правило',
  ruleNeedTarget: 'Заполните условие правила',
  ruleBadPort: 'Порт должен быть от 1 до 65535',
  ruleSaved: 'Правило сохранено',
  ruleDeleted: 'Правило удалено',

  connSearchPlaceholder: 'Поиск: домен, .exe, IP, порт…',
  connFilterAll: 'Все',
  connPause: 'Пауза',
  connResume: 'Живой',
  connEmpty: 'Подключений по фильтру пока нет.',
  connEmptyStopped: 'Запустите NexusEngine для просмотра подключений.',
  connMakeRuleBtn: '+ Правило',
  connCountLabel: 'Показано {shown} из {total}',

  autoTuneNote: 'Измеряет реальный TLS 443 пинг и сам находит лучшую стратегию под вашего провайдера.',
  autoTunePingBtn: 'Проверить сайты',
  autoTuneFindBestBtn: 'Найти лучшую стратегию',
  autoTuneTesting: 'Тестируем…',
  autoTuneSitesSection: 'Доступность сайтов (TLS 443)',
  autoTunePresetsSection: 'Сравнение стратегий',
  autoTuneWinnerTag: 'Лучшая',
  autoTuneApplied: 'Выбрана:',
  autoTuneNeedRunning: 'Сначала включите NexusEngine для автоподбора.',

  addonsNote: 'Дополнения .nexus меняют интерфейс, добавляют виджеты и функции.',
  addonsMarketplaceBtn: 'Маркетплейс',
  addonsFolderBtn: 'Папка',
  addonsRefreshBtn: 'Обновить',
  addonsInstalledSection: 'Установленные дополнения',
  addonsEmpty: 'В папке пока нет файлов .nexus.',
  addonsCatVisual: 'Визуал',
  addonsCatFunctional: 'Функции',
  addonsMarketNote: 'Загружает index.json из репозитория GitHub и проверяет .nexus по SHA256.',
  addonsMarketRepoLabel: 'Репозиторий GitHub (owner/repo)',
  addonsMarketLoadBtn: 'Загрузить каталог',
  addonsMarketLoading: 'Загрузка…',
  addonsMarketInstallBtn: 'Скачать',
  addonsMarketInstalledTag: 'Установлен',
  addonsMarketEmpty: 'В этом репозитории пока нет дополнений.',
  addonsBackBtn: '← Установленные',

  serviceStatusLabel: 'Статус:',
  serviceNotCheckedHint: 'Ещё не проверялось. Нажмите ниже для TLS 443 пробы.',
  serviceCheckingBtn: 'Проверяем…',
  serviceCheckNowBtn: 'Проверить сейчас',
  serviceTgWsRunningBtn: 'TG WS Proxy (:{port}) — настройки',
  serviceTgWsEnableBtn: 'Включить TG WS Proxy',
  serviceOpenDoctorBtn: 'Полная диагностика',

  logNote: 'Живые логи ядра и движков. Файл: {path}.',
  logFilterAll: 'Все',
  logFilterCore: 'Ядро',
  logFilterErr: 'Ошибки',
  logCopyBtn: 'Копировать',
  logEmpty: 'Записей пока нет.',

  enginesNote: 'Пакетный обход DPI. NexusEngine встроен в Rust; Zapret2 использует проверенные файлы Flowseal.',
  enginesEmptyNote: 'Файлы Zapret2 ещё не скачаны.',
  enginesDownloadBtn: 'Скачать Flowseal 2.0.0',
  enginesVersionUnknown: 'неизвестно',
  enginesShaChecked: 'SHA256 проверен',
  enginesTgWsSection: 'Встроенный прокси для Telegram',
  enginesMaskTitle: 'Маскировка под сайт (SNI)',
  enginesMaskSub: 'Белый домен для TLS и голоса Discord',
  enginesMaskPlaceholder: 'Свой сайт, напр. vk.com',
  enginesMaskApply: 'Применить',
  enginesMaskApplied: 'Маска:',
  enginesTgWsListening: 'Слушает {addr}',
  enginesTgWsIdle: 'Встроенный Rust-мост для Telegram',

  doctorNote: 'Безопасная проверка: права, SHA256 и конфликты.',
  doctorChecking: 'Проверяем систему…',
  doctorPrivLabel: 'Права:',
  doctorPrivElevated: 'Администратор (ОК)',
  doctorPrivStandard: 'Обычный (нужен Администратор)',
  doctorPrivUnknown: 'Не определено',
  doctorEmpty: 'Нажмите для диагностики.',

  historyNote: 'Авто-снимки изменений. Нажмите «Вернуть» для отката.',
  historySaveNowBtn: 'Сохранить снимок',
  historyEmpty: 'Копий пока нет.',
  historyVersionPrefix: 'Версия',
  historyIntegrityOk: 'ОК',
  historyIntegrityBad: 'Повреждён',
  historyRestoreBtn: 'Вернуть',

  explainNote: 'Проверьте, какое правило сработает для домена, процесса (.exe) или порта.',
  explainSiteLabel: 'Домен (необязательно)',
  explainAppLabel: 'Процесс (.exe, необязательно)',
  explainPortLabel: 'Порт (напр. 443)',
  explainCheckBtn: 'Проверить',
  explainResultPrefix: 'Действие:',
  explainFallbackUsed: 'Своих правил нет — действие по умолчанию',
  explainMatchedRule: 'Правило: {id}',

  advancedNote: 'DNS, тест правил, сравнение стратегий, офлайн-лаб, память и приватность.',
  advDnsTitle: 'Настройка DNS',
  advDnsSub: 'Системный, Plain, DoH или DoT',
  advExplainTitle: 'Тест правила',
  advExplainSub: 'Проверить, какое правило сработает',
  advStudioTitle: 'Сравнение стратегий и Lua',
  advStudioSub: 'Отличия профилей и проверка Lua',
  advLabTitle: 'Тест правил (офлайн)',
  advLabSub: 'Проверка на 3 примерах без захвата трафика',
  advMemoryTitle: 'Память сетей',
  advMemorySub: 'Локальная история стратегий по сетям',
  advRadarTitle: 'Анонимная статистика',
  advRadarSub: 'Выключена по умолчанию',
  advHybridTitle: 'Проверка Hybrid',
  advHybridSub: 'Конфликты Zapret2 + Mihomo',
  advPluginsTitle: 'Защита плагинов',
  advPluginsSub: 'Ограничения прав и запрет неподписанных',

  hybridNote: 'Проверка связки Zapret2 + Mihomo на конфликты перехвата.',
  hybridZapretTitle: 'Zapret2 (80 и 443)',
  hybridZapretSub: 'Уровень обхода DPI',
  hybridMihomoTitle: 'Прокси Mihomo',
  hybridMihomoSub: 'Маршрут для выбранных сайтов',
  hybridTunTitle: 'Глобальный TUN Mihomo',
  hybridTunSub: 'Конфликтует с перехватом пакетов',
  hybridVmTitle: 'Проверено на Windows VM',
  hybridVmSub: 'Подтверждение безопасности',
  hybridPortLabel: 'Порт прокси Mihomo (напр. 7890)',
  hybridCheckBtn: 'Проверить конфликты',
  hybridNoConflicts: 'ОК:',
  hybridBlockedTitle: 'Заблокировано защитой',
  hybridConflictTag: 'Конфликт',

  gamingNote: 'Прямой маршрут для игр (низкий пинг, безопасно для античита).',
  gamingNativeNote: 'В NexusEngine правила по .exe (Обход для Roblox или Напрямую для античита) добавляются в «Свои правила».',
  gamingOpenRulesBtn: '+ Добавить игру (.exe)',
  gamingCidrLabel: 'Подсеть игры (IP/CIDR)',
  gamingPortLabel: 'Игровой UDP-порт',
  gamingExeLabel: 'Процесс игры (.exe)',
  gamingCheckBtn: 'Проверить правила',
  gamingRuleTitle: 'Правило ({id})',
  gamingRuleSub: 'Подсеть {cidr} · UDP {port}',
  gamingAny: 'любая',
  gamingExeUnsupportedTitle: 'Фильтр .exe не работает в Zapret2',
  gamingExeUnsupportedSub: 'Переключитесь на NexusEngine или укажите подсеть/порт.',

  studioNote: 'Отличия двух профилей Flowseal и статическая проверка Lua без запуска.',
  studioFirstLabel: 'Базовый профиль',
  studioSecondLabel: 'Второй профиль',
  studioDiffBtn: 'Показать отличия',
  studioArgsFiles: 'Арг.: +{aa}/−{ra} · Файлы: +{af}/−{rf}',
  studioDownloadFirst: 'Сначала скачайте профили Flowseal 2.0.0.',
  studioLuaLabel: 'Проверка Lua (попробуйте os.execute)',
  studioLuaCheckBtn: 'Проверить офлайн',
  studioLuaSafe: 'Безопасно ({bytes} Б):',
  studioLuaBlocked: 'Заблокировано:',

  labNote: 'Тест правил на 3 офлайн-примерах без перехвата реального трафика.',
  labRunBtn: 'Запустить тест',
  labMatched: 'Совпало {ok}/{total}',
  labHashPrefix: 'Хеш:',
  labMismatch: 'Отличие',

  memoryNote: 'Запоминает удачные стратегии локально. Данные не покидают ПК.',
  memoryEmpty: 'Записей пока нет.',
  memoryStats: 'ОК: {ok} · Сбои: {fail}',
  memoryClearBtn: 'Очистить память',

  radarNote: 'Добровольные анонимные метрики. Выкл. по умолчанию; IP и сайты не собираются.',
  radarToggleTitle: 'Разрешить Radar',
  radarToggleSub: 'От {cohort} уч. · До {days} дн. · Отправка выкл.',

  pluginsNote: 'Неподписанные плагины запрещены; доверенные без доступа к диску и сети.',
  pluginsUntrustedTitle: 'Непроверенные плагины',
  pluginsUntrustedSub: 'Модули без подписи',
  pluginsAllowed: 'Разрешено',
  pluginsDenied: 'Запрещено',
  pluginsTrustedTitle: 'Права доверенных',
  pluginsTrustedSub: 'Только чтение статуса и событий',
  pluginsQuotaTitle: 'Квоты',
  pluginsQuotaSub: 'ОЗУ ≤ {mb} МБ · Время ≤ {ms} мс',

  genTabSimple: 'Простой',
  genTabAdvanced: 'Сложный',
  genSimpleNote: 'Соберите стратегию Zapret2 или 3 варианта в 1 клик.',
  genSmartPackBusy: 'Подбираем…',
  genSmartPackBtn: 'Подобрать 3 варианта',
  genReadyVariants: 'Готовые варианты',
  genOrGoal: 'Или выберите цель',
  genPresetBalanced: 'Универсальный (AutoTTL)',
  genPresetBalancedSub: 'Disorder + AutoTTL + голос на всех портах',
  genPresetVoice: 'BadSum Щит',
  genPresetVoiceSub: 'Без TTL · BadSum TCP и Discord Voice',
  genPresetTspu: 'Анти-ТСПУ (BadSeq)',
  genPresetTspuSub: 'Сдвиг SEQ + DualBurst (без TTL/BadSum)',
  genPresetFakeTls: 'Fake TLS Auto',
  genPresetFakeTlsSub: 'Фейк-рукопожатия + перестановка',
  genPresetSni: 'SNI-Щит',
  genPresetSniSub: 'Разрыв SNI-хоста',
  genPresetTtl: 'Flowseal SeqOvl',
  genPresetTtlSub: '517B TLS SeqOvl + AutoTTL · YouTube и голос',
  genPresetAlt: 'ALT (BadSeq)',
  genPresetAltSub: 'Сдвиг SEQ',
  genPresetPing: 'Мин. пинг',
  genPresetPingSub: 'Лёгкий режим для игр',
  genWhatToOpen: 'Что открывать',
  genChipGeneral: 'Общие сайты',
  genChipGamePorts: 'Игровые порты',
  genCustomSitesLabel: 'Свои сайты (через запятую)',
  genCreating: 'Создаём…',
  genCreateApplyBtn: 'Создать и применить',
  genAdvNote: 'Ручные флаги Zapret2 v1.0.7 с проверкой перед запуском.',
  genNameLabel: 'Название',
  genNamePlaceholder: 'Моя стратегия',
  genTlsLabel: 'Обход TLS',
  genTlsMultisplit: 'Multisplit + SeqOvl',
  genTlsFakeSeq: 'Fake Seq + Multisplit',
  genTlsHostFake: 'HostFakeSplit',
  genTlsFakeTls: 'Fake TLS',
  genTlsMultidisorder: 'Multidisorder',
  genQuicLabel: 'QUIC (UDP 443)',
  genQuicStandard: 'Стандартный Fake QUIC',
  genQuicDual: 'Двойной Fake + UDPLen',
  genQuicDisabled: 'Выкл.',
  genYtWsLabel: 'YouTube WS',
  genYtWsDisabled: 'Выкл.',
  genCustomDomainsAdvLabel: 'Свои домены (через запятую)',
  genDiscordSub: 'Голос UDP + медиа TCP',
  genGeneralTitle: 'Общие списки',
  genGameFilterTitle: 'Игровой фильтр',
  genGameFilterSub: 'Порты 1024–65535',
  genPreviewFlags: 'Флагов: {count}',
  genHide: 'Скрыть',
  genFlags: 'Флаги',
  genRefreshBtn: 'Обновить',
  genSaveApplyBtn: 'Сохранить и применить',
};

const UK: SheetMessages = {
  ...EN,
  selected: 'Обрано',
  select: 'Обрати',
  active: 'Активний',
  apply: 'Застосувати',
  save: 'Зберегти',
  delete: 'Видалити',
  clear: 'Очистити',
  ok: 'ОК',
  important: 'Важливо',
  missing: 'немає',
  verified: 'Перевірено',
  argsSuffix: 'арг.',
  byteUnits: ['Б', 'КБ', 'МБ', 'ГБ'],

  modeChoiceNote: 'Оберіть режим керування обходом. Класичний підходить більшості.',
  modeClassicLongDesc: 'Стабільно працює обрана стратегія',
  dnsNote: 'Працює лише в Nexus. і не змінює системний DNS Windows.',
  dnsSystemDesc: 'Стандартний DNS Windows',
  dnsPlainDesc: 'Звичайний DNS без шифрування',
  dnsDohDesc: 'Шифрований DNS (HTTPS)',
  dnsDotDesc: 'Шифрований DNS (TLS :853)',

  profilesNote: 'Власні стратегії та профілі Flowseal 2.0.0 для Zapret2.',
  profilesCreateCustom: '+ Створити стратегію',
  profilesUpdating: 'Завантаження…',
  profilesUpdateFlowseal: 'Оновити Flowseal',
  profilesMySection: 'Мої стратегії',
  profilesListSection: 'Профілі Flowseal',
  profilesShaMismatch: 'Не збігся',
  profilesManualDirLabel: 'Локальна тека',
  profilesImportFromDir: 'Імпорт із теки',
  profilesDeleteAria: 'Видалити стратегію',

  ruleEditorNote: 'Правила як у Mihomo: усі 9 типів (домени, .exe, GEOSITE/GEOIP, порти, мережа).',
  ruleDomainLabel: 'Домен і піддомени (напр. youtube.com)',
  ruleExactLabel: 'Точний домен (лише цей хост, напр. discord.com)',
  ruleKeywordLabel: 'Ключове слово в домені (напр. roblox)',
  ruleIpLabel: 'IP-підмережа (CIDR, напр. 198.51.100.0/24)',
  ruleAppLabel: 'Процес (.exe, напр. RobloxPlayerBeta.exe)',
  ruleGeositeLabel: 'Вбудована група сайтів (GEOSITE)',
  ruleGeoipLabel: 'Вбудована група IP (GEOIP)',
  ruleNetworkLabel: 'Протокол (NETWORK)',
  ruleQuickSection: 'Швидкі шаблони та ігри',
  ruleAppEngineWarn: 'PROCESS-NAME працює в NexusEngine (Zapret2 бачить лише домени/IP/порти).',
  ruleAppSwitchBtn: 'Увімкнути NexusEngine',
  rulePortRequired: 'Порт (обовʼязково, 1–65535)',
  rulePortOptional: 'Порт (необовʼязково, напр. 443)',
  ruleActionLabel: 'Дія',
  ruleSaveBtn: 'Зберегти правило',
  ruleNeedTarget: 'Заповніть умову правила',
  ruleBadPort: 'Порт має бути від 1 до 65535',
  ruleSaved: 'Правило збережено',
  ruleDeleted: 'Правило видалено',

  connSearchPlaceholder: 'Пошук: домен, .exe, IP, порт…',
  connFilterAll: 'Усі',
  connPause: 'Пауза',
  connResume: 'Живий',
  connEmpty: 'Зʼєднань за фільтром поки немає.',
  connEmptyStopped: 'Запустіть NexusEngine для перегляду зʼєднань.',
  connMakeRuleBtn: '+ Правило',
  connCountLabel: 'Показано {shown} із {total}',

  autoTuneNote: 'Вимірює реальний TLS 443 пінг і знаходить найкращу стратегію.',
  autoTunePingBtn: 'Перевірити сайти',
  autoTuneFindBestBtn: 'Знайти найкращу',
  autoTuneTesting: 'Тестуємо…',
  autoTuneSitesSection: 'Доступність сайтів (TLS 443)',
  autoTunePresetsSection: 'Порівняння стратегій',
  autoTuneWinnerTag: 'Найкраща',
  autoTuneApplied: 'Обрано:',
  autoTuneNeedRunning: 'Спочатку увімкніть NexusEngine.',

  addonsNote: 'Доповнення .nexus змінюють інтерфейс, додають віджети та функції.',
  addonsMarketplaceBtn: 'Маркетплейс',
  addonsFolderBtn: 'Тека',
  addonsRefreshBtn: 'Оновити',
  addonsInstalledSection: 'Встановлені доповнення',
  addonsEmpty: 'У теці поки немає файлів .nexus.',
  addonsCatVisual: 'Візуал',
  addonsCatFunctional: 'Функції',
  addonsMarketNote: 'Завантажує index.json з GitHub і перевіряє .nexus за SHA256.',
  addonsMarketRepoLabel: 'Репозиторій GitHub (owner/repo)',
  addonsMarketLoadBtn: 'Завантажити каталог',
  addonsMarketLoading: 'Завантаження…',
  addonsMarketInstallBtn: 'Встановити',
  addonsMarketInstalledTag: 'Встановлено',
  addonsMarketEmpty: 'У цьому репозиторії поки немає доповнень.',
  addonsBackBtn: '← Встановлені',

  serviceStatusLabel: 'Статус:',
  serviceNotCheckedHint: 'Ще не перевірялось. Натисніть нижче для TLS 443 проби.',
  serviceCheckingBtn: 'Перевірка…',
  serviceCheckNowBtn: 'Перевірити зараз',
  serviceTgWsRunningBtn: 'TG WS Proxy (:{port}) — налаштування',
  serviceTgWsEnableBtn: 'Увімкнути TG WS Proxy',
  serviceOpenDoctorBtn: 'Повна діагностика',

  logNote: 'Живі логи ядра та рушіїв. Файл: {path}.',
  logFilterAll: 'Усі',
  logFilterCore: 'Ядро',
  logFilterErr: 'Помилки',
  logCopyBtn: 'Копіювати',
  logEmpty: 'Записів поки немає.',

  enginesNote: 'Пакетний обхід DPI. NexusEngine вбудований у Rust; Zapret2 запускає перевірений Flowseal.',
  enginesEmptyNote: 'Файли Zapret2 ще не завантажені.',
  enginesDownloadBtn: 'Завантажити Flowseal 2.0.0',
  enginesVersionUnknown: 'невідомо',
  enginesShaChecked: 'SHA256 перевірено',
  enginesTgWsSection: 'Вбудований проксі для Telegram',
  enginesMaskTitle: 'Маскування під сайт (SNI)',
  enginesMaskSub: 'Білий домен для TLS і голосу Discord',
  enginesMaskPlaceholder: 'Свій сайт, напр. vk.com',
  enginesMaskApply: 'Застосувати',
  enginesMaskApplied: 'Маска:',
  enginesTgWsListening: 'Слухає {addr}',
  enginesTgWsIdle: 'Вбудований Rust-міст для Telegram',

  doctorNote: 'Безпечна перевірка: права, SHA256 і конфлікти.',
  doctorChecking: 'Перевірка системи…',
  doctorPrivLabel: 'Права:',
  doctorPrivElevated: 'Адміністратор (ОК)',
  doctorPrivStandard: 'Звичайний (потрібен Адміністратор)',
  doctorPrivUnknown: 'Невідомо',
  doctorEmpty: 'Натисніть для діагностики.',

  historyNote: 'Авто-знімки змін. Натисніть «Відновити» для відкату.',
  historySaveNowBtn: 'Зберегти знімок',
  historyEmpty: 'Копій поки немає.',
  historyVersionPrefix: 'Версія',
  historyIntegrityOk: 'ОК',
  historyIntegrityBad: 'Пошкоджено',
  historyRestoreBtn: 'Відновити',

  explainNote: 'Перевірте, яке правило спрацює для домену, процесу (.exe) або порту.',
  explainSiteLabel: 'Домен (необовʼязково)',
  explainAppLabel: 'Процес (.exe, необовʼязково)',
  explainPortLabel: 'Порт (напр. 443)',
  explainCheckBtn: 'Перевірити',
  explainResultPrefix: 'Дія:',
  explainFallbackUsed: 'Власного правила немає — дія за замовчуванням',
  explainMatchedRule: 'Правило: {id}',

  gamingNote: 'Прямий маршрут для ігор (низький пінг, безпечно для античита).',
  gamingNativeNote: 'У NexusEngine правила за .exe (Обхід для Roblox або Напряму для античита) додаються у «Власні правила».',
  gamingOpenRulesBtn: '+ Додати гру (.exe)',
  gamingExeUnsupportedTitle: 'Фільтр .exe не працює в Zapret2',
  gamingExeUnsupportedSub: 'Перемкніться на NexusEngine або вкажіть підмережу/порт.',

  advancedNote: 'DNS, тест правил, порівняння стратегій, офлайн-лаб і приватність.',
  advDnsTitle: 'Налаштування DNS',
  advDnsSub: 'Системний, Plain, DoH або DoT',
  advExplainTitle: 'Тест правила',
  advExplainSub: 'Перевірити, яке правило спрацює',
  advStudioTitle: 'Порівняння стратегій і Lua',
  advStudioSub: 'Відмінності профілів і перевірка Lua',
  advLabTitle: 'Тест правил (офлайн)',
  advLabSub: 'Перевірка на 3 прикладах без перехоплення',
  advMemoryTitle: 'Памʼять мереж',
  advMemorySub: 'Локальна історія стратегій',
  advRadarTitle: 'Анонімна статистика',
  advRadarSub: 'Вимкнено за замовчуванням',
  advHybridTitle: 'Перевірка Hybrid',
  advHybridSub: 'Конфлікти Zapret2 + Mihomo',
  advPluginsTitle: 'Захист плагінів',
  advPluginsSub: 'Обмеження прав і заборона непідписаних',

  genTabSimple: 'Простий',
  genTabAdvanced: 'Складний',
  genSmartPackBusy: 'Підбираємо…',
  genSmartPackBtn: 'Підібрати 3 варіанти',
  genReadyVariants: 'Готові варіанти',
  genOrGoal: 'Або оберіть мету',
  genPresetBalanced: 'Універсальний (AutoTTL)',
  genPresetBalancedSub: 'Disorder + AutoTTL + голос на всіх портах',
  genPresetVoice: 'BadSum Щит',
  genPresetVoiceSub: 'Без TTL · BadSum TCP і Discord Voice',
  genPresetTspu: 'Анти-DPI (BadSeq)',
  genPresetTspuSub: 'Зсув SEQ + DualBurst (без TTL/BadSum)',
  genPresetTtl: 'Flowseal SeqOvl',
  genPresetTtlSub: '517B TLS SeqOvl + AutoTTL · YouTube і голос',
  genWhatToOpen: 'Що відкривати',
  genChipGeneral: 'Загальні сайти',
  genChipGamePorts: 'Ігрові порти',
  genCreateApplyBtn: 'Створити й застосувати',
  genSaveApplyBtn: 'Зберегти й застосувати',
};

const ZH: SheetMessages = {
  ...EN,
  selected: '已选',
  select: '选择',
  active: '启用',
  apply: '应用',
  save: '保存',
  delete: '删除',
  clear: '清空',
  ok: '正常',
  important: '提示',
  missing: '缺失',
  verified: '已校验',
  argsSuffix: '项',

  modeChoiceNote: '选择绕过管理方式。大多数用户推荐使用经典模式。',
  modeClassicLongDesc: '稳定运行当前所选策略',
  dnsNote: '仅在 Nexus. 内部生效，不修改 Windows 系统 DNS。',
  dnsSystemDesc: 'Windows 默认 DNS',
  dnsPlainDesc: '未加密普通 DNS',
  dnsDohDesc: 'HTTPS 加密 DNS (DoH)',
  dnsDotDesc: 'TLS 加密 DNS (:853)',

  profilesNote: '适用于 Zapret2 的自定义策略与 Flowseal 2.0.0 配置。',
  profilesCreateCustom: '+ 创建策略',
  profilesUpdating: '正在下载…',
  profilesUpdateFlowseal: '更新 Flowseal',
  profilesMySection: '我的策略',
  profilesListSection: 'Flowseal 配置',
  profilesShaMismatch: '校验失败',
  profilesManualDirLabel: '本地目录路径',
  profilesImportFromDir: '从目录导入',

  ruleEditorNote: 'Mihomo 风格规则：支持全部 9 种匹配类型（含 .exe、GEOSITE/GEOIP、端口与协议）。',
  ruleDomainLabel: '域名后缀（含子域名，如 youtube.com）',
  ruleExactLabel: '精确域名（仅匹配该主机，如 discord.com）',
  ruleKeywordLabel: '域名关键词（子串匹配，如 roblox）',
  ruleIpLabel: 'IP 网段（CIDR，如 198.51.100.0/24）',
  ruleAppLabel: '进程名（.exe，如 RobloxPlayerBeta.exe）',
  ruleGeositeLabel: '内置站点分组 (GEOSITE)',
  ruleGeoipLabel: '内置 IP 分组 (GEOIP)',
  ruleNetworkLabel: '传输协议 (NETWORK)',
  ruleQuickSection: '快捷游戏与常用模板',
  ruleAppEngineWarn: 'PROCESS-NAME 需使用 NexusEngine（Zapret2 仅支持域名/IP/端口）。',
  ruleAppSwitchBtn: '切换至 NexusEngine',
  rulePortRequired: '端口（必填，1–65535）',
  rulePortOptional: '端口（可选，如 443）',
  ruleActionLabel: '规则动作',
  ruleSaveBtn: '保存规则',
  ruleNeedTarget: '请填写匹配条件',
  ruleBadPort: '端口范围需为 1–65535',
  ruleSaved: '规则已保存',
  ruleDeleted: '规则已删除',

  connSearchPlaceholder: '搜索域名、.exe、IP、端口…',
  connFilterAll: '全部',
  connPause: '暂停',
  connResume: '实时',
  connEmpty: '暂无匹配连接。',
  connEmptyStopped: '启动 NexusEngine 后可查看实时连接。',
  connMakeRuleBtn: '+ 规则',
  connCountLabel: '显示 {shown} / {total}',

  autoTuneNote: '实测 TLS 443 延迟，并自动选出最适合当前网络的最佳策略。',
  autoTunePingBtn: '测速站点',
  autoTuneFindBestBtn: '自动优选策略',
  autoTuneTesting: '测试中…',
  autoTuneSitesSection: '站点连通性 (TLS 443)',
  autoTunePresetsSection: '策略对比',
  autoTuneWinnerTag: '最佳',
  autoTuneApplied: '已应用：',
  autoTuneNeedRunning: '请先启动 NexusEngine。',

  addonsNote: '通过 .nexus 插件自定义外观、按钮、实时组件与功能集成。',
  addonsMarketplaceBtn: '插件市场',
  addonsFolderBtn: '目录',
  addonsRefreshBtn: '刷新',
  addonsInstalledSection: '已安装插件',
  addonsEmpty: '目录中暂无 .nexus 文件。',
  addonsCatVisual: '外观',
  addonsCatFunctional: '功能',
  addonsMarketNote: '从 GitHub 仓库拉取 index.json 并校验 .nexus 文件 SHA256。',
  addonsMarketRepoLabel: 'GitHub 仓库 (owner/repo)',
  addonsMarketLoadBtn: '加载目录',
  addonsMarketLoading: '加载中…',
  addonsMarketInstallBtn: '安装',
  addonsMarketInstalledTag: '已安装',
  addonsMarketEmpty: '该仓库中暂无插件。',
  addonsBackBtn: '← 已安装',

  serviceStatusLabel: '状态：',
  serviceNotCheckedHint: '尚未检测。点击下方按钮测试真实 TLS 443 连通性。',
  serviceCheckingBtn: '检测中…',
  serviceCheckNowBtn: '立即检测',
  serviceTgWsRunningBtn: 'TG WS Proxy (:{port}) — 设置',
  serviceTgWsEnableBtn: '启用 TG WS Proxy',
  serviceOpenDoctorBtn: '完整诊断',

  logNote: '实时核心与引擎日志。文件：{path}。',
  logFilterAll: '全部',
  logFilterCore: '内核',
  logFilterErr: '错误',
  logCopyBtn: '复制日志',
  logEmpty: '暂无日志。',

  enginesNote: '底层数据包 DPI 绕过。NexusEngine 为内置 Rust 引擎；Zapret2 运行经校验的 Flowseal。',
  enginesEmptyNote: '尚未下载 Zapret2 文件。',
  enginesDownloadBtn: '下载 Flowseal 2.0.0',
  enginesVersionUnknown: '未知',
  enginesShaChecked: 'SHA256 已校验',
  enginesTgWsSection: '内置 Telegram 代理',
  enginesMaskTitle: '流量伪装 (SNI)',
  enginesMaskSub: '用于 TLS 与 Discord 语音诱饵的白名单域名',
  enginesMaskPlaceholder: '自定义域名，如 vk.com',
  enginesMaskApply: '应用',
  enginesMaskApplied: '伪装：',
  enginesTgWsListening: '监听 {addr}',
  enginesTgWsIdle: '内置 Rust Telegram WSS 桥接',

  doctorNote: '只读检查：管理员权限、SHA256 与冲突。',
  doctorChecking: '正在诊断…',
  doctorPrivLabel: '权限：',
  doctorPrivElevated: '管理员 (正常)',
  doctorPrivStandard: '普通用户（需要管理员权限）',
  doctorPrivUnknown: '未知',
  doctorEmpty: '点击运行诊断。',

  historyNote: '修改自动快照，点击「恢复」即可回滚。',
  historySaveNowBtn: '保存快照',
  historyEmpty: '暂无备份。',
  historyVersionPrefix: '版本',
  historyIntegrityOk: '正常',
  historyIntegrityBad: '已损坏',
  historyRestoreBtn: '恢复',

  explainNote: '测试域名、进程 (.exe) 或端口实际命中的规则。',
  explainSiteLabel: '域名（可选）',
  explainAppLabel: '进程名（.exe，可选）',
  explainPortLabel: '端口（如 443）',
  explainCheckBtn: '测试',
  explainResultPrefix: '动作：',
  explainFallbackUsed: '未命中自定义规则 — 使用默认动作',
  explainMatchedRule: '命中：{id}',

  gamingNote: '游戏直连白名单（低延迟、防反作弊误判）。',
  gamingNativeNote: 'NexusEngine 支持在「自定义规则」中直接按 .exe 添加游戏绕过（如 Roblox）或直连。',
  gamingOpenRulesBtn: '+ 添加游戏规则 (.exe)',
  gamingExeUnsupportedTitle: 'Zapret2 不支持 .exe 过滤',
  gamingExeUnsupportedSub: '请切换至 NexusEngine，或改用 IP 网段/端口。',

  advancedNote: 'DNS、规则测试、策略对比、离线实验、记忆与隐私。',
  advDnsTitle: 'DNS 设置',
  advDnsSub: '系统、Plain、DoH 或 DoT',
  advExplainTitle: '测试规则',
  advExplainSub: '检查域名或 .exe 命中哪条规则',
  advStudioTitle: '策略对比与 Lua 检测',
  advStudioSub: '对比配置并静态检查 Lua 脚本',
  advLabTitle: '离线规则测试',
  advLabSub: '不拦截实时流量，测试 3 组样本',
  advMemoryTitle: '网络记忆',
  advMemorySub: '按网络本地记录最佳策略',
  advRadarTitle: '匿名统计',
  advRadarSub: '默认关闭',
  advHybridTitle: '混合模式检测',
  advHybridSub: '检查 Zapret2 + Mihomo 冲突',
  advPluginsTitle: '插件沙箱',
  advPluginsSub: '权限边界与未签名拦截',

  genTabSimple: '简易',
  genTabAdvanced: '高级',
  genSmartPackBusy: '生成中…',
  genSmartPackBtn: '生成 3 套方案',
  genReadyVariants: '已生成方案',
  genOrGoal: '或选择目标',
  genPresetBalanced: '通用模式 (AutoTTL)',
  genPresetBalancedSub: '乱序 + AutoTTL + 全端口语音',
  genPresetVoice: 'BadSum 护盾',
  genPresetVoiceSub: '免 TTL · BadSum TCP 与 Discord 语音',
  genPresetTspu: '强力抗干扰 (BadSeq)',
  genPresetTspuSub: 'SEQ 偏移 + DualBurst（不依赖 TTL/BadSum）',
  genPresetTtl: 'Flowseal SeqOvl',
  genPresetTtlSub: '517B TLS SeqOvl + AutoTTL · YouTube 与语音',
  genWhatToOpen: '适用服务',
  genChipGeneral: '常规网站',
  genChipGamePorts: '游戏端口',
  genCreateApplyBtn: '创建并应用',
  genSaveApplyBtn: '保存并应用',
};

const ES: SheetMessages = {
  ...EN,
  selected: 'Activo',
  select: 'Elegir',
  active: 'Activo',
  apply: 'Aplicar',
  save: 'Guardar',
  delete: 'Eliminar',
  clear: 'Limpiar',
  ok: 'OK',
  important: 'Aviso',
  missing: 'falta',
  verified: 'Verificado',
  argsSuffix: 'args',

  modeChoiceNote: 'Elige cómo Nexus. gestiona el bypass. Clásico es ideal para la mayoría.',
  modeClassicLongDesc: 'Ejecuta tu estrategia activa con estabilidad',
  dnsNote: 'Se usa solo dentro de Nexus. y no altera el DNS de Windows.',
  dnsSystemDesc: 'DNS predeterminado de Windows',
  dnsPlainDesc: 'DNS directo sin cifrar',
  dnsDohDesc: 'DNS cifrado sobre HTTPS',
  dnsDotDesc: 'DNS cifrado sobre TLS (:853)',

  profilesNote: 'Estrategias propias y perfiles Flowseal 2.0.0 para Zapret2.',
  profilesCreateCustom: '+ Crear estrategia',
  profilesUpdating: 'Descargando…',
  profilesUpdateFlowseal: 'Actualizar Flowseal',
  profilesMySection: 'Mis estrategias',
  profilesListSection: 'Perfiles Flowseal',
  profilesShaMismatch: 'No coincide',
  profilesManualDirLabel: 'Carpeta local',
  profilesImportFromDir: 'Importar carpeta',

  ruleEditorNote: 'Reglas estilo Mihomo: los 9 tipos (.exe, dominios, GEOSITE/GEOIP, puertos, red).',
  ruleDomainLabel: 'Sufijo de dominio (ej. youtube.com)',
  ruleExactLabel: 'Dominio exacto (ej. discord.com)',
  ruleKeywordLabel: 'Palabra clave (ej. roblox)',
  ruleIpLabel: 'Subred IP (CIDR, ej. 198.51.100.0/24)',
  ruleAppLabel: 'Proceso (.exe, ej. RobloxPlayerBeta.exe)',
  ruleGeositeLabel: 'Grupo de sitios (GEOSITE)',
  ruleGeoipLabel: 'Grupo de IP (GEOIP)',
  ruleNetworkLabel: 'Protocolo (NETWORK)',
  ruleQuickSection: 'Juegos y plantillas rápidas',
  ruleAppEngineWarn: 'PROCESS-NAME requiere NexusEngine (Zapret2 solo usa dominios/IP/puertos).',
  ruleAppSwitchBtn: 'Usar NexusEngine',
  rulePortRequired: 'Puerto (obligatorio, 1–65535)',
  rulePortOptional: 'Puerto (opcional, ej. 443)',
  ruleActionLabel: 'Acción',
  ruleSaveBtn: 'Guardar regla',
  ruleNeedTarget: 'Completa la condición de la regla',
  ruleBadPort: 'El puerto debe ser 1–65535',
  ruleSaved: 'Regla guardada',
  ruleDeleted: 'Regla eliminada',

  connSearchPlaceholder: 'Buscar dominio, .exe, IP, puerto…',
  connFilterAll: 'Todo',
  connPause: 'Pausa',
  connResume: 'Vivo',
  connEmpty: 'Sin conexiones coincidentes.',
  connEmptyStopped: 'Inicia NexusEngine para ver conexiones en vivo.',
  connMakeRuleBtn: '+ Regla',
  connCountLabel: 'Mostrando {shown} de {total}',

  autoTuneNote: 'Mide latencia TLS 443 real y elige la mejor estrategia para tu red.',
  autoTunePingBtn: 'Probar sitios',
  autoTuneFindBestBtn: 'Buscar mejor estrategia',
  autoTuneTesting: 'Probando…',
  autoTuneSitesSection: 'Acceso a sitios (TLS 443)',
  autoTunePresetsSection: 'Comparación',
  autoTuneWinnerTag: 'Mejor',
  autoTuneApplied: 'Elegida:',
  autoTuneNeedRunning: 'Inicia NexusEngine primero.',

  addonsNote: 'Complementos .nexus para personalizar interfaz, botones y funciones.',
  addonsMarketplaceBtn: 'Tienda',
  addonsFolderBtn: 'Carpeta',
  addonsRefreshBtn: 'Actualizar',
  addonsInstalledSection: 'Instalados',
  addonsEmpty: 'Aún no hay archivos .nexus en la carpeta.',
  addonsCatVisual: 'Visual',
  addonsCatFunctional: 'Función',
  addonsMarketNote: 'Carga index.json desde GitHub y verifica cada .nexus con SHA256.',
  addonsMarketRepoLabel: 'Repo GitHub (owner/repo)',
  addonsMarketLoadBtn: 'Cargar catálogo',
  addonsMarketLoading: 'Cargando…',
  addonsMarketInstallBtn: 'Instalar',
  addonsMarketInstalledTag: 'Instalado',
  addonsMarketEmpty: 'No hay complementos en este repositorio.',
  addonsBackBtn: '← Instalados',

  serviceStatusLabel: 'Estado:',
  serviceNotCheckedHint: 'Aún no probado. Pulsa abajo para prueba TLS 443.',
  serviceCheckingBtn: 'Probando…',
  serviceCheckNowBtn: 'Probar ahora',
  serviceTgWsRunningBtn: 'TG WS Proxy (:{port}) — ajustes',
  serviceTgWsEnableBtn: 'Activar TG WS Proxy',
  serviceOpenDoctorBtn: 'Diagnóstico completo',

  logNote: 'Registros en vivo. Archivo: {path}.',
  logFilterAll: 'Todo',
  logFilterCore: 'Núcleo',
  logFilterErr: 'Errores',
  logCopyBtn: 'Copiar',
  logEmpty: 'Sin entradas.',

  enginesNote: 'Bypass DPI a nivel de paquetes. NexusEngine es nativo en Rust; Zapret2 usa Flowseal verificado.',
  enginesEmptyNote: 'Archivos de Zapret2 no descargados.',
  enginesDownloadBtn: 'Descargar Flowseal 2.0.0',
  enginesVersionUnknown: 'desconocida',
  enginesShaChecked: 'SHA256 verificado',
  enginesTgWsSection: 'Proxy integrado para Telegram',
  enginesMaskTitle: 'Máscara de tráfico (SNI)',
  enginesMaskSub: 'Dominio usado en señuelos TLS y voz de Discord',
  enginesMaskPlaceholder: 'Dominio propio, ej. vk.com',
  enginesMaskApply: 'Aplicar',
  enginesMaskApplied: 'Máscara:',
  enginesTgWsListening: 'Escuchando en {addr}',
  enginesTgWsIdle: 'Puente Rust WSS para Telegram',

  doctorNote: 'Chequeo de solo lectura: privilegios, SHA256 y conflictos.',
  doctorChecking: 'Analizando…',
  doctorPrivLabel: 'Privilegios:',
  doctorPrivElevated: 'Admin (OK)',
  doctorPrivStandard: 'Estándar (requiere Admin)',
  doctorPrivUnknown: 'Desconocido',
  doctorEmpty: 'Pulsa para diagnosticar.',

  historyNote: 'Copias automáticas. Pulsa Restaurar para volver atrás.',
  historySaveNowBtn: 'Guardar copia',
  historyEmpty: 'Sin copias aún.',
  historyVersionPrefix: 'Rev',
  historyIntegrityOk: 'OK',
  historyIntegrityBad: 'Dañado',
  historyRestoreBtn: 'Restaurar',

  explainNote: 'Comprueba qué regla coincide con un dominio, proceso (.exe) o puerto.',
  explainSiteLabel: 'Dominio (opcional)',
  explainAppLabel: 'Proceso (.exe, opcional)',
  explainPortLabel: 'Puerto (ej. 443)',
  explainCheckBtn: 'Probar',
  explainResultPrefix: 'Acción:',
  explainFallbackUsed: 'Sin regla propia — acción por defecto',
  explainMatchedRule: 'Regla: {id}',

  advancedNote: 'DNS, prueba de reglas, diff, laboratorio offline, memoria y privacidad.',
  advDnsTitle: 'Ajustes DNS',
  advDnsSub: 'Sistema, Plain, DoH o DoT',
  advExplainTitle: 'Probar regla',
  advExplainSub: 'Comprobar qué regla coincide',

  gamingNote: 'Rutas directas para juegos (bajo ping, seguro con anti-cheat).',
  gamingNativeNote: 'NexusEngine soporta reglas .exe (Bypass para Roblox o Directo para anti-cheat) en Mis reglas.',
  gamingOpenRulesBtn: '+ Añadir juego (.exe)',
  gamingExeUnsupportedTitle: 'Filtro .exe no soportado en Zapret2',
  gamingExeUnsupportedSub: 'Cambia a NexusEngine o usa subred/puerto.',

  genTabSimple: 'Simple',
  genTabAdvanced: 'Avanzado',
  genSmartPackBusy: 'Generando…',
  genSmartPackBtn: 'Generar 3 variantes',
  genReadyVariants: 'Variantes',
  genOrGoal: 'O elige un objetivo',
  genPresetBalanced: 'Universal (AutoTTL)',
  genPresetBalancedSub: 'Disorder + AutoTTL + voz en todos los puertos',
  genPresetVoice: 'Escudo BadSum',
  genPresetVoiceSub: 'Sin TTL · BadSum TCP y voz de Discord',
  genPresetTspu: 'Anti-DPI (BadSeq)',
  genPresetTspuSub: 'Desplazamiento SEQ + DualBurst',
  genPresetTtl: 'Flowseal SeqOvl',
  genPresetTtlSub: '517B TLS SeqOvl + AutoTTL · YouTube y voz',
  genCreateApplyBtn: 'Crear y aplicar',
  genSaveApplyBtn: 'Guardar y aplicar',
};

const DE: SheetMessages = {
  ...EN,
  selected: 'Gewählt',
  select: 'Wählen',
  active: 'Aktiv',
  apply: 'Anwenden',
  save: 'Speichern',
  delete: 'Löschen',
  clear: 'Leeren',
  ok: 'OK',
  important: 'Hinweis',
  missing: 'fehlt',
  verified: 'Verifiziert',
  argsSuffix: 'Args',

  modeChoiceNote: 'Wähle, wie Nexus. den Bypass steuert. Klassisch passt fast immer.',
  modeClassicLongDesc: 'Aktive Strategie stabil ausführen',
  dnsNote: 'Gilt nur in Nexus. — ändert keine Windows-DNS-Einstellungen.',
  dnsSystemDesc: 'Standard-Windows-DNS',
  dnsPlainDesc: 'Unverschlüsseltes DNS',
  dnsDohDesc: 'Verschlüsseltes DNS (HTTPS)',
  dnsDotDesc: 'Verschlüsseltes DNS (TLS :853)',

  profilesNote: 'Eigene Strategien und Flowseal 2.0.0 Profile für Zapret2.',
  profilesCreateCustom: '+ Strategie erstellen',
  profilesUpdating: 'Lädt…',
  profilesUpdateFlowseal: 'Flowseal aktualisieren',
  profilesMySection: 'Meine Strategien',
  profilesListSection: 'Flowseal-Profile',
  profilesShaMismatch: 'Abweichung',
  profilesManualDirLabel: 'Lokaler Ordner',
  profilesImportFromDir: 'Ordner importieren',

  ruleEditorNote: 'Mihomo-Regeln: alle 9 Typen (Domains, .exe, GEOSITE/GEOIP, Ports, Netzwerk).',
  ruleDomainLabel: 'Domain-Suffix (z. B. youtube.com)',
  ruleExactLabel: 'Exakte Domain (z. B. discord.com)',
  ruleKeywordLabel: 'Stichwort (z. B. roblox)',
  ruleIpLabel: 'IP-Subnetz (CIDR, z. B. 198.51.100.0/24)',
  ruleAppLabel: 'Prozess (.exe, z. B. RobloxPlayerBeta.exe)',
  ruleGeositeLabel: 'Site-Gruppe (GEOSITE)',
  ruleGeoipLabel: 'IP-Gruppe (GEOIP)',
  ruleNetworkLabel: 'Protokoll (NETWORK)',
  ruleQuickSection: 'Spiele & Schnellvorlagen',
  ruleAppEngineWarn: 'PROCESS-NAME erfordert NexusEngine (Zapret2 nutzt nur Domains/IP/Ports).',
  ruleAppSwitchBtn: 'NexusEngine nutzen',
  rulePortRequired: 'Port (erforderlich, 1–65535)',
  rulePortOptional: 'Port (optional, z. B. 443)',
  ruleActionLabel: 'Aktion',
  ruleSaveBtn: 'Regel speichern',
  ruleNeedTarget: 'Bitte Bedingung ausfüllen',
  ruleBadPort: 'Port muss zwischen 1 und 65535 liegen',
  ruleSaved: 'Regel gespeichert',
  ruleDeleted: 'Regel gelöscht',

  connSearchPlaceholder: 'Domain, .exe, IP, Port suchen…',
  connFilterAll: 'Alle',
  connPause: 'Pause',
  connResume: 'Live',
  connEmpty: 'Keine passenden Verbindungen.',
  connEmptyStopped: 'NexusEngine starten für Live-Verbindungen.',
  connMakeRuleBtn: '+ Regel',
  connCountLabel: '{shown} von {total}',

  autoTuneNote: 'Misst echte TLS-443-Latenz und wählt die schnellste Strategie.',
  autoTunePingBtn: 'Sites testen',
  autoTuneFindBestBtn: 'Beste Strategie finden',
  autoTuneTesting: 'Teste…',
  autoTuneSitesSection: 'Erreichbarkeit (TLS 443)',
  autoTunePresetsSection: 'Strategie-Vergleich',
  autoTuneWinnerTag: 'Beste',
  autoTuneApplied: 'Gewählt:',
  autoTuneNeedRunning: 'Zuerst NexusEngine starten.',

  addonsNote: '.nexus-Addons erweitern Design, Buttons, Widgets und Funktionen.',
  addonsMarketplaceBtn: 'Marktplatz',
  addonsFolderBtn: 'Ordner',
  addonsRefreshBtn: 'Neu laden',
  addonsInstalledSection: 'Installierte Addons',
  addonsEmpty: 'Noch keine .nexus-Dateien im Ordner.',
  addonsCatVisual: 'Optik',
  addonsCatFunctional: 'Funktion',
  addonsMarketNote: 'Lädt index.json von GitHub und prüft jede .nexus-Datei per SHA256.',
  addonsMarketRepoLabel: 'GitHub-Repo (owner/repo)',
  addonsMarketLoadBtn: 'Katalog laden',
  addonsMarketLoading: 'Lädt…',
  addonsMarketInstallBtn: 'Installieren',
  addonsMarketInstalledTag: 'Installiert',
  addonsMarketEmpty: 'Keine Addons in diesem Repository.',
  addonsBackBtn: '← Installiert',

  serviceStatusLabel: 'Status:',
  serviceNotCheckedHint: 'Noch ungeprüft. Unten für echten TLS-443-Test klicken.',
  serviceCheckingBtn: 'Prüfe…',
  serviceCheckNowBtn: 'Jetzt prüfen',
  serviceTgWsRunningBtn: 'TG WS Proxy (:{port}) — Optionen',
  serviceTgWsEnableBtn: 'TG WS Proxy aktivieren',
  serviceOpenDoctorBtn: 'Vollständige Diagnose',

  logNote: 'Live-Logs von Kern & Engines. Datei: {path}.',
  logFilterAll: 'Alle',
  logFilterCore: 'Kern',
  logFilterErr: 'Fehler',
  logCopyBtn: 'Kopieren',
  logEmpty: 'Keine Einträge.',

  enginesNote: 'Paket-Bypass. NexusEngine läuft nativ in Rust; Zapret2 nutzt geprüfte Flowseal-Dateien.',
  enginesEmptyNote: 'Zapret2-Dateien noch nicht geladen.',
  enginesDownloadBtn: 'Flowseal 2.0.0 laden',
  enginesVersionUnknown: 'unbekannt',
  enginesShaChecked: 'SHA256 geprüft',
  enginesTgWsSection: 'Integrierter Telegram-Proxy',
  enginesMaskTitle: 'Traffic-Tarnung (SNI)',
  enginesMaskSub: 'Whitelist-Domain für TLS & Discord Voice',
  enginesMaskPlaceholder: 'Eigene Domain, z. B. vk.com',
  enginesMaskApply: 'Anwenden',
  enginesMaskApplied: 'Tarnung:',
  enginesTgWsListening: 'Lauscht auf {addr}',
  enginesTgWsIdle: 'Native Rust-WSS-Brücke für Telegram',

  doctorNote: 'Nur-Lese-Prüfung: Rechte, SHA256 und Konflikte.',
  doctorChecking: 'Prüfe System…',
  doctorPrivLabel: 'Rechte:',
  doctorPrivElevated: 'Admin (OK)',
  doctorPrivStandard: 'Standard (Admin nötig)',
  doctorPrivUnknown: 'Unbekannt',
  doctorEmpty: 'Für Diagnose klicken.',

  historyNote: 'Automatische Backups. Mit Wiederherstellen zurücksetzen.',
  historySaveNowBtn: 'Stand sichern',
  historyEmpty: 'Keine Backups.',
  historyVersionPrefix: 'Rev',
  historyIntegrityOk: 'OK',
  historyIntegrityBad: 'Beschädigt',
  historyRestoreBtn: 'Wiederherstellen',

  explainNote: 'Prüfe, welche Regel für Domain, Prozess (.exe) oder Port greift.',
  explainSiteLabel: 'Domain (optional)',
  explainAppLabel: 'Prozess (.exe, optional)',
  explainPortLabel: 'Port (z. B. 443)',
  explainCheckBtn: 'Testen',
  explainResultPrefix: 'Aktion:',
  explainFallbackUsed: 'Keine eigene Regel — Standardaktion',
  explainMatchedRule: 'Regel: {id}',

  advancedNote: 'DNS, Regeltest, Diff, Offline-Lab, Speicher und Datenschutz.',
  advDnsTitle: 'DNS-Einstellungen',
  advDnsSub: 'System, Plain, DoH oder DoT',
  advExplainTitle: 'Regeltest',
  advExplainSub: 'Prüfen, welche Regel greift',

  gamingNote: 'Direktrouten für Spiele (niedriger Ping, Anti-Cheat-sicher).',
  gamingNativeNote: 'NexusEngine unterstützt .exe-Regeln (Bypass z. B. Roblox oder Direkt) direkt in Eigene Regeln.',
  gamingOpenRulesBtn: '+ Spiel hinzufügen (.exe)',
  gamingExeUnsupportedTitle: '.exe-Filter in Zapret2 nicht unterstützt',
  gamingExeUnsupportedSub: 'Wechsle zu NexusEngine oder nutze Subnetz/Port.',

  genTabSimple: 'Einfach',
  genTabAdvanced: 'Erweitert',
  genSmartPackBusy: 'Erstelle…',
  genSmartPackBtn: '3 Varianten erzeugen',
  genReadyVariants: 'Varianten',
  genOrGoal: 'Oder Ziel wählen',
  genPresetBalanced: 'Universal (AutoTTL)',
  genPresetBalancedSub: 'Disorder + AutoTTL + Sprache auf allen Ports',
  genPresetVoice: 'BadSum-Schutz',
  genPresetVoiceSub: 'Ohne TTL · BadSum TCP & Discord-Sprache',
  genPresetTspu: 'Max Anti-DPI (BadSeq)',
  genPresetTspuSub: 'SEQ-Versatz + DualBurst',
  genPresetTtl: 'Flowseal SeqOvl',
  genPresetTtlSub: '517B TLS SeqOvl + AutoTTL · YouTube & Sprache',
  genCreateApplyBtn: 'Erstellen & anwenden',
  genSaveApplyBtn: 'Speichern & anwenden',
};

export const SHEET_TRANSLATIONS: Record<Locale, SheetMessages> = {
  en: EN,
  ru: RU,
  uk: UK,
  zh: ZH,
  es: ES,
  de: DE,
};
