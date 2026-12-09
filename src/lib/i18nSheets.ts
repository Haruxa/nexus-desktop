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
  ruleIpLabel: string;
  rulePortRequired: string;
  rulePortOptional: string;
  ruleActionLabel: string;
  ruleSaveBtn: string;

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

  // Explain / Test site
  explainNote: string;
  explainSiteLabel: string;
  explainPortLabel: string;
  explainCheckBtn: string;
  explainResultPrefix: string;
  explainFallbackUsed: string;
  explainMatchedRule: string;

  // Advanced menu
  advancedNote: string;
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

  modeChoiceNote:
    'Choose how Nexus. manages DPI bypass. For most users, Classic mode is the best default.',
  modeClassicLongDesc: 'Runs one selected Flowseal 2.0.0 profile — stable and predictable',

  dnsNote:
    'DNS resolves domain names (e.g. youtube.com) to IP addresses. The selected mode is used inside Nexus. and never alters Windows system DNS settings.',
  dnsSystemDesc: 'Use the default Windows DNS resolver',
  dnsPlainDesc: 'Direct unencrypted DNS queries (faster, visible to ISP)',
  dnsDohDesc: 'Encrypted DNS over HTTPS — prevents DNS spoofing',
  dnsDotDesc: 'Encrypted DNS over TLS (port 853) — prevents DNS spoofing',

  profilesNote:
    'Your custom strategies and official Flowseal 2.0.0 profiles live here. If a site fails to open, pick another profile or build your own in the generator.',
  profilesCreateCustom: '+ Create custom strategy',
  profilesUpdating: 'Downloading…',
  profilesUpdateFlowseal: 'Update Flowseal',
  profilesMySection: 'My strategies',
  profilesListSection: 'Flowseal strategies',
  profilesShaOk: 'SHA256 OK',
  profilesShaMismatch: 'Mismatch',
  profilesManualDirLabel: 'Or specify a local folder manually',
  profilesImportFromDir: 'Import from folder',
  profilesDeleteAria: 'Delete strategy',

  ruleEditorNote:
    'Declarative Clash/Mihomo-style rule applied directly on top of Zapret2 (no separate proxy engine required).',
  ruleDomainLabel: 'Domain (matches subdomains too, e.g. youtube.com)',
  ruleIpLabel: 'IP subnet (CIDR, e.g. 198.51.100.0/24)',
  rulePortRequired: 'Port (required, 1–65535)',
  rulePortOptional: 'Port (optional, e.g. 443)',
  ruleActionLabel: 'Action for this rule',
  ruleSaveBtn: 'Save rule',

  serviceStatusLabel: 'Current status:',
  serviceNotCheckedHint:
    'Not checked yet. Click the button below to measure real TCP 443 reachability.',
  serviceCheckingBtn: 'Checking reachability…',
  serviceCheckNowBtn: 'Check reachability now',
  serviceTgWsRunningBtn: 'TG WS Proxy running (:{port}) — settings',
  serviceTgWsEnableBtn: 'Enable built-in TG WS Proxy',
  serviceOpenDoctorBtn: 'Open full diagnostics',

  logNote:
    'Live NexusCore & engine logs (auto-refreshing). Also saved to file: {path}.',
  logFilterAll: 'All',
  logFilterCore: 'Core',
  logFilterErr: 'Errors',
  logCopyBtn: 'Copy logs',
  logEmpty: 'No log entries match this filter yet.',

  enginesNote:
    'The engine performs packet-level DPI bypass. Nexus. launches only SHA256-verified files from official Zapret2 v1.0.7 releases and requests elevation when needed.',
  enginesEmptyNote:
    'Engine files are not downloaded yet. Click below to download and SHA256-verify Flowseal 2.0.0 from GitHub.',
  enginesDownloadBtn: 'Download & verify Flowseal 2.0.0',
  enginesVersionUnknown: 'version unknown',
  enginesShaChecked: 'files verified by SHA256',
  enginesTgWsSection: 'Built-in Telegram proxy',
  enginesMaskTitle: 'Traffic mask (SNI)',
  enginesMaskSub: 'Whitelisted domain used in TCP TLS & Discord Voice decoys',
  enginesMaskPlaceholder: 'Custom domain, e.g. vk.com',
  enginesMaskApply: 'Apply',
  enginesMaskApplied: 'Masked as',
  enginesTgWsListening: 'Listening on {addr} · no admin rights required',
  enginesTgWsIdle: 'Native Rust bridge over wss://kws*.web.telegram.org/apiws',

  doctorNote:
    'Fast read-only check (changes nothing in Windows): verifies privileges, engine SHA256 integrity, and potential conflicts.',
  doctorChecking: 'Running system diagnostics…',
  doctorPrivLabel: 'Launch privileges:',
  doctorPrivElevated: 'Administrator (OK)',
  doctorPrivStandard: 'Standard user (Administrator required for WinDivert)',
  doctorPrivUnknown: 'Unknown',
  doctorEmpty: 'Click to run diagnostics.',

  historyNote:
    'Every rule or mode change is automatically versioned here. If a change breaks access, click Restore on any previous snapshot.',
  historySaveNowBtn: 'Save current snapshot',
  historyEmpty: 'No saved backups yet.',
  historyVersionPrefix: 'Revision',
  historyIntegrityOk: 'Integrity OK',
  historyIntegrityBad: 'Corrupted',
  historyRestoreBtn: 'Restore',

  explainNote:
    'Enter any domain and port to see exactly which rule matches it (bypass, direct, or block).',
  explainSiteLabel: 'Site domain',
  explainPortLabel: 'Port (usually 443 for HTTPS)',
  explainCheckBtn: 'Test route',
  explainResultPrefix: 'Result:',
  explainFallbackUsed: 'No custom rule matched — default action applied',
  explainMatchedRule: 'Matched rule: {id}',

  advancedNote:
    'Power tools for inspecting strategies, offline rule testing, local memory, and privacy policies.',
  advStudioTitle: 'Strategy Diff & Lua Validator',
  advStudioSub: 'Compare two Flowseal profiles and statically check Lua scripts',
  advLabTitle: 'Packet Lab (Offline)',
  advLabSub: 'Test your rules against 3 built-in fixtures without capturing traffic',
  advMemoryTitle: 'Network Memory',
  advMemorySub: 'Local per-network strategy history (can be cleared anytime)',
  advRadarTitle: 'Anonymous Radar',
  advRadarSub: 'Disabled by default (strict opt-in)',
  advHybridTitle: 'Hybrid Compatibility Check',
  advHybridSub: 'Only when combining Zapret2 with an external Mihomo proxy',
  advPluginsTitle: 'Plugin Sandbox',
  advPluginsSub: 'Strict capability boundaries and untrusted plugin blocking',

  hybridNote:
    'Hybrid mode combines Zapret2 and Mihomo proxy. Validate your setup here to prevent packet interception conflicts and routing loops.',
  hybridZapretTitle: 'Zapret2 (ports 80 & 443)',
  hybridZapretSub: 'Primary DPI bypass engine',
  hybridMihomoTitle: 'Mihomo (proxy engine)',
  hybridMihomoSub: 'Secondary route for selected sites',
  hybridTunTitle: 'Global TUN in Mihomo',
  hybridTunSub: 'Cannot be enabled together with Zapret2 — causes capture conflict',
  hybridVmTitle: 'Verified on test Windows VM',
  hybridVmSub: 'Safety confirmation before enabling hybrid mode',
  hybridPortLabel: 'Mihomo local proxy port (e.g. 7890; port 443 conflicts)',
  hybridCheckBtn: 'Check compatibility',
  hybridNoConflicts: 'No conflicts:',
  hybridBlockedTitle: 'Blocked by safety guard',
  hybridConflictTag: 'Conflict',

  gamingNote:
    'Routes gaming traffic directly to avoid extra latency or anti-cheat issues. Specify a game subnet or UDP port. Per-.exe filtering is unsupported by Zapret2 and reported honestly below.',
  gamingCidrLabel: 'Game subnet (IP/CIDR)',
  gamingPortLabel: 'Game UDP port',
  gamingExeLabel: 'Game executable (.exe — tests engine capability check)',
  gamingCheckBtn: 'Preview gaming rules',
  gamingRuleTitle: 'Gaming rule ({id})',
  gamingRuleSub: 'Subnet {cidr} · UDP {port}',
  gamingAny: 'any',
  gamingExeUnsupportedTitle: 'Per-.exe filtering is unsupported',
  gamingExeUnsupportedSub:
    'Zapret2 operates at the packet level and cannot match process names — use subnet or UDP port instead.',

  studioNote:
    'Compare any two Flowseal strategies (added/removed flags and files) and statically scan Lua scripts for unsafe OS calls without executing them.',
  studioFirstLabel: 'Base strategy',
  studioSecondLabel: 'Target strategy',
  studioDiffBtn: 'Show differences',
  studioArgsFiles: 'Args: +{aa} / −{ra} · Files: +{af} / −{rf}',
  studioDownloadFirst: 'Download Flowseal 2.0.0 strategies in the Rules tab first.',
  studioLuaLabel: 'Static Lua safety check (try typing os.execute)',
  studioLuaCheckBtn: 'Validate script offline',
  studioLuaSafe: 'Safe ({bytes} B):',
  studioLuaBlocked: 'Blocked:',

  labNote:
    'Evaluates your current rules against 3 built-in offline fixtures (YouTube, Discord, and a regular site) without touching live traffic.',
  labRunBtn: 'Run offline rule check',
  labMatched: 'Matched {ok} of {total}',
  labHashPrefix: 'Scenario SHA256:',
  labMismatch: 'Mismatch',

  memoryNote:
    'Nexus. can remember locally which strategy worked best on this network. Data never leaves your PC and expires automatically.',
  memoryEmpty: 'No saved records yet.',
  memoryStats: 'Success: {ok} · Failures: {fail}',
  memoryClearBtn: 'Clear network memory',

  radarNote:
    'Optional anonymous strategy success metrics. Disabled by default. No IPs, visited domains, or device IDs are ever collected.',
  radarToggleTitle: 'Allow anonymous Radar',
  radarToggleSub: 'Min cohort {cohort} · Max retention {days} days · No upload active',

  pluginsNote:
    'Security policy for extensions. Untrusted plugins are blocked by default; trusted plugins have zero filesystem, network, or process spawn access.',
  pluginsUntrustedTitle: 'Untrusted plugins',
  pluginsUntrustedSub: 'Unsigned third-party modules',
  pluginsAllowed: 'Allowed',
  pluginsDenied: 'Denied',
  pluginsTrustedTitle: 'Trusted plugin permissions',
  pluginsTrustedSub: 'Read-only health status and anonymized events only',
  pluginsQuotaTitle: 'Resource quotas',
  pluginsQuotaSub: 'Memory up to {mb} MB · Execution up to {ms} ms',

  genTabSimple: 'Simple',
  genTabAdvanced: 'Advanced',
  genSimpleNote:
    'Pick a ready-made preset for your network or generate 3 distinct smart variants in one click.',
  genSmartPackBusy: 'Generating variants…',
  genSmartPackBtn: 'Generate 3 smart variants',
  genReadyVariants: 'Ready variants (pick any)',
  genOrGoal: 'Or choose a goal',
  genPresetBalanced: 'Universal',
  genPresetBalancedSub: 'YouTube, Discord, voice & screen · TTL 5',
  genPresetVoice: 'VK Play Shield',
  genPresetVoiceSub: 'Deep vkplay.ru mask · TTL 6 + SeqOvl 128',
  genPresetTspu: 'Heavy TSPU',
  genPresetTspuSub: 'BadSeq bypass (if ISP ignores Low-TTL)',
  genPresetFakeTls: 'Fake TLS Auto',
  genPresetFakeTlsSub: 'Fake handshakes + packet disorder',
  genPresetSni: 'SNI Shield',
  genPresetSniSub: 'Splits SNI + bad-checksum voice',
  genPresetTtl: 'TTL Bypass',
  genPresetTtlSub: 'TTL 5 + split pos 1 · boosted voice',
  genPresetAlt: 'ALT (BadSeq)',
  genPresetAltSub: 'Alternative sequence-shift bypass',
  genPresetPing: 'Low Ping',
  genPresetPingSub: 'Lightweight mode for games & calls',
  genWhatToOpen: 'Services to cover',
  genChipGeneral: 'General sites',
  genChipGamePorts: 'Game ports',
  genCustomSitesLabel: 'Custom domains (optional, comma-separated)',
  genCreating: 'Creating…',
  genCreateApplyBtn: 'Create & apply',
  genAdvNote:
    'Full control over Zapret2 v1.0.7 flags (lua-desync, split_pos, seqovl, QUIC, YouTube WS, custom domains) with pre-launch validation.',
  genNameLabel: 'Strategy name',
  genNamePlaceholder: 'My strategy',
  genTlsLabel: 'TLS desync method (lua-desync)',
  genTlsMultisplit: 'Multisplit + SeqOvl (versatile)',
  genTlsFakeSeq: 'Fake Seq + Multisplit (strict DPI)',
  genTlsHostFake: 'HostFakeSplit (SNI hostname split)',
  genTlsFakeTls: 'Fake TLS (ClientHello decoy)',
  genTlsMultidisorder: 'Multidisorder (packet reorder)',
  genQuicLabel: 'QUIC bypass (UDP 443)',
  genQuicStandard: 'Standard Fake QUIC',
  genQuicDual: 'Dual Fake + UDPLen (stronger)',
  genQuicDisabled: 'Disable QUIC block',
  genYtWsLabel: 'YouTube WS (googlevideo.com)',
  genYtWsDisabled: 'Disable WS block',
  genCustomDomainsAdvLabel: 'Custom domains (--hostlist-domains, comma-separated)',
  genDiscordSub: 'UDP voice + TCP media',
  genGeneralTitle: 'General lists',
  genGameFilterTitle: 'Game filter',
  genGameFilterSub: 'TCP/UDP ports 1024–65535',
  genPreviewFlags: 'Preview: {count} flags',
  genHide: 'Hide',
  genFlags: 'Flags',
  genRefreshBtn: 'Refresh preview',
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
  missing: 'отсутствует',
  verified: 'Проверен',
  argsSuffix: 'арг.',
  byteUnits: ['Б', 'КБ', 'МБ', 'ГБ'],

  modeChoiceNote:
    'Выберите, как Nexus. должен управлять обходом блокировок. Для большинства пользователей достаточно Классического режима.',
  modeClassicLongDesc: 'Работает один выбранный профиль Flowseal 2.0.0 — стабильно и предсказуемо',

  dnsNote:
    'DNS переводит имена сайтов (например, youtube.com) в IP-адреса. Выбранный вариант используется внутри Nexus. и не ломает системные настройки Windows.',
  dnsSystemDesc: 'Использовать стандартный DNS вашей Windows',
  dnsPlainDesc: 'Прямой DNS-запрос без шифрования (быстрее, но виден провайдеру)',
  dnsDohDesc: 'Зашифрованный DNS поверх HTTPS — защищает от подмены адресов',
  dnsDotDesc: 'Зашифрованный DNS поверх TLS (порт 853) — защищает от подмены',

  profilesNote:
    'Здесь собраны ваши собственные стратегии и официальные профили Flowseal 2.0.0. Если сайт не открывается — выберите другой профиль или создайте свой в генераторе.',
  profilesCreateCustom: '+ Создать свою стратегию',
  profilesUpdating: 'Загрузка…',
  profilesUpdateFlowseal: 'Обновить Flowseal',
  profilesMySection: 'Мои стратегии',
  profilesListSection: 'Стратегии Flowseal',
  profilesShaOk: 'SHA256 OK',
  profilesShaMismatch: 'Не совпал',
  profilesManualDirLabel: 'Или указать локальную папку вручную',
  profilesImportFromDir: 'Импортировать из папки',
  profilesDeleteAria: 'Удалить стратегию',

  ruleEditorNote:
    'Декларативное правило в стиле Clash/Mihomo, которое работает прямо поверх Zapret2 (отдельный прокси-движок не нужен).',
  ruleDomainLabel: 'Домен (сработает и для поддоменов, например youtube.com)',
  ruleIpLabel: 'IP-подсеть (CIDR, например 198.51.100.0/24)',
  rulePortRequired: 'Порт (обязательно, 1–65535)',
  rulePortOptional: 'Порт (необязательно, например 443)',
  ruleActionLabel: 'Действие для этого правила',
  ruleSaveBtn: 'Сохранить правило',

  serviceStatusLabel: 'Текущий статус:',
  serviceNotCheckedHint:
    'Проверка ещё не запускалась. Нажмите кнопку ниже, чтобы измерить реальное время отклика по TCP 443.',
  serviceCheckingBtn: 'Проверяем доступность…',
  serviceCheckNowBtn: 'Проверить доступность сейчас',
  serviceTgWsRunningBtn: 'TG WS Proxy работает (:{port}) — настройки',
  serviceTgWsEnableBtn: 'Включить встроенный TG WS Proxy',
  serviceOpenDoctorBtn: 'Открыть полную диагностику',

  logNote:
    'Живые логи ядра и процесса winws2.exe (обновляются автоматически). Также сохраняются в файл: {path}.',
  logFilterAll: 'Все',
  logFilterCore: 'Ядро',
  logFilterErr: 'Ошибки',
  logCopyBtn: 'Копировать логи',
  logEmpty: 'По выбранному фильтру записей пока нет.',

  enginesNote:
    'Движок отвечает за саму работу обхода. Nexus. запускает только проверенные по SHA256 файлы официального релиза Zapret2 v1.0.7 и запрашивает права администратора при старте.',
  enginesEmptyNote:
    'Файлы движка ещё не скачаны. Нажмите кнопку ниже — приложение загрузит Flowseal 2.0.0 с GitHub и проверит подлинность файлов.',
  enginesDownloadBtn: 'Скачать и проверить Flowseal 2.0.0',
  enginesVersionUnknown: 'версия не определена',
  enginesShaChecked: 'файлы проверены по SHA256',
  enginesTgWsSection: 'Встроенный прокси для Telegram',
  enginesMaskTitle: 'Маскировка под сайт (SNI)',
  enginesMaskSub: 'Белый домен для TCP TLS и голоса Discord',
  enginesMaskPlaceholder: 'Свой сайт, напр. vk.com',
  enginesMaskApply: 'Применить',
  enginesMaskApplied: 'Маскировка:',
  enginesTgWsListening: 'Слушает {addr} · без прав администратора',
  enginesTgWsIdle: 'Встроенный Rust-мост через wss://kws*.web.telegram.org/apiws',

  doctorNote:
    'Быстрая безопасная проверка (ничего не меняет в Windows): проверяет права администратора, целостность движка и отсутствие конфликтов.',
  doctorChecking: 'Проверяем систему…',
  doctorPrivLabel: 'Права запуска:',
  doctorPrivElevated: 'Администратор (ОК)',
  doctorPrivStandard: 'Обычный пользователь (нужен запуск от имени Администратора)',
  doctorPrivUnknown: 'Не определено',
  doctorEmpty: 'Нажмите для запуска диагностики.',

  historyNote:
    'Каждое изменение правил или режима автоматически сохраняется здесь. Если новые настройки перестали работать — нажмите «Вернуть» напротив прошлой версии.',
  historySaveNowBtn: 'Сохранить текущие настройки',
  historyEmpty: 'Сохранённых копий пока нет.',
  historyVersionPrefix: 'Версия',
  historyIntegrityOk: 'Целостность ОК',
  historyIntegrityBad: 'Повреждён',
  historyRestoreBtn: 'Вернуть',

  explainNote:
    'Введите любой адрес сайта и порт, чтобы точно узнать, какое правило сработает для него (обход, напрямую или блокировка).',
  explainSiteLabel: 'Адрес сайта',
  explainPortLabel: 'Порт (обычно 443 для HTTPS)',
  explainCheckBtn: 'Проверить маршрут',
  explainResultPrefix: 'Результат:',
  explainFallbackUsed: 'Своих правил для этого сайта нет — сработало действие по умолчанию',
  explainMatchedRule: 'Сработало ваше правило: {id}',

  advancedNote:
    'Дополнительные инструменты для проверки стратегий, офлайн-теста правил, памяти сетей и приватности.',
  advStudioTitle: 'Сравнение стратегий и проверка Lua',
  advStudioSub: 'Чем отличаются два профиля Flowseal и безопасен ли скрипт',
  advLabTitle: 'Тест правил (офлайн)',
  advLabSub: 'Проверка ваших правил на 3 тестовых сайтах без захвата трафика',
  advMemoryTitle: 'Память сетей',
  advMemorySub: 'Какие стратегии лучше работали на этом ПК (можно очистить)',
  advRadarTitle: 'Анонимная статистика (Radar)',
  advRadarSub: 'По умолчанию полностью выключена',
  advHybridTitle: 'Проверка совместимости (Hybrid)',
  advHybridSub: 'Только если подключаете сторонний прокси-движок рядом с Zapret2',
  advPluginsTitle: 'Защита плагинов',
  advPluginsSub: 'Ограничения прав и запрет непроверенных расширений',

  hybridNote:
    'Гибридный режим позволяет запускать Zapret2 и прокси Mihomo вместе. Проверьте связку здесь, чтобы избежать конфликта перехвата и петли трафика.',
  hybridZapretTitle: 'Zapret2 (обход на портах 80 и 443)',
  hybridZapretSub: 'Основной движок обхода блокировок',
  hybridMihomoTitle: 'Mihomo (прокси-движок)',
  hybridMihomoSub: 'Дополнительный маршрут для отдельных сайтов',
  hybridTunTitle: 'Глобальный TUN в Mihomo',
  hybridTunSub: 'Нельзя включать вместе с Zapret2 — будет конфликт перехвата',
  hybridVmTitle: 'Проверено на тестовой Windows VM',
  hybridVmSub: 'Подтверждение безопасности связки перед включением',
  hybridPortLabel: 'Локальный порт прокси Mihomo (например, 7890; порт 443 вызовет конфликт)',
  hybridCheckBtn: 'Проверить совместимость',
  hybridNoConflicts: 'Конфликтов нет:',
  hybridBlockedTitle: 'Связка заблокирована защитой',
  hybridConflictTag: 'Конфликт',

  gamingNote:
    'Пускает игровой трафик напрямую, чтобы не рос пинг и не срабатывал античит. Укажите подсеть или UDP-порт игры. Фильтр по имени .exe в Zapret2 не поддерживается.',
  gamingCidrLabel: 'Игровая подсеть (IP/маска)',
  gamingPortLabel: 'Игровой UDP-порт',
  gamingExeLabel: 'Файл игры (.exe — для проверки ограничений движка)',
  gamingCheckBtn: 'Проверить игровые правила',
  gamingRuleTitle: 'Игровое правило ({id})',
  gamingRuleSub: 'Подсеть {cidr} · UDP {port}',
  gamingAny: 'любая',
  gamingExeUnsupportedTitle: 'Фильтр по .exe не поддерживается',
  gamingExeUnsupportedSub:
    'Zapret2 работает на сетевом уровне и не видит имя программы — используйте подсеть или порт.',

  studioNote:
    'Сравнивает две стратегии Flowseal между собой (отличия в флагах и файлах) и безопасно проверяет Lua-код на системные команды без запуска.',
  studioFirstLabel: 'Первая стратегия',
  studioSecondLabel: 'Вторая стратегия',
  studioDiffBtn: 'Показать отличия',
  studioArgsFiles: 'Аргументы: +{aa} / −{ra} · Файлы: +{af} / −{rf}',
  studioDownloadFirst: 'Сначала скачайте стратегии Flowseal 2.0.0 во вкладке «Правила».',
  studioLuaLabel: 'Проверка Lua-скрипта на безопасность (попробуйте вписать os.execute)',
  studioLuaCheckBtn: 'Проверить скрипт без запуска',
  studioLuaSafe: 'Безопасно ({bytes} Б):',
  studioLuaBlocked: 'Заблокировано:',

  labNote:
    'Проверяет ваши текущие правила на 3 встроенных примерах (YouTube, Discord и обычный сайт) полностью офлайн — реальный трафик не перехватывается.',
  labRunBtn: 'Запустить проверку правил',
  labMatched: 'Совпало {ok} из {total}',
  labHashPrefix: 'Хеш теста:',
  labMismatch: 'Отличие от эталона',

  memoryNote:
    'Nexus. может запоминать локально, какая стратегия лучше работала в текущей сети. Данные никуда не отправляются и автоматически устаревают.',
  memoryEmpty: 'Сохранённых записей пока нет.',
  memoryStats: 'Успешно: {ok} · Ошибок: {fail}',
  memoryClearBtn: 'Очистить память сетей',

  radarNote:
    'Добровольная анонимная статистика успешности стратегий. По умолчанию выключена. IP-адреса, посещённые сайты и ID ПК никогда не собираются.',
  radarToggleTitle: 'Разрешить статистику (Radar)',
  radarToggleSub: 'Минимум {cohort} участников · Хранение до {days} дней · Отправка выключена',

  pluginsNote:
    'Правила безопасности для расширений. Непроверенные плагины заблокированы по умолчанию, а у доверенных нет доступа к файлам, сети и запуску программ.',
  pluginsUntrustedTitle: 'Непроверенные плагины',
  pluginsUntrustedSub: 'Запуск сторонних модулей без подписи',
  pluginsAllowed: 'Разрешено',
  pluginsDenied: 'Запрещено',
  pluginsTrustedTitle: 'Что разрешено доверенным плагинам',
  pluginsTrustedSub: 'Только чтение статуса доступности и обезличенных событий',
  pluginsQuotaTitle: 'Ограничения ресурсов',
  pluginsQuotaSub: 'Память до {mb} МБ · Время до {ms} мс',

  genTabSimple: 'Упрощённый',
  genTabAdvanced: 'Сложный',
  genSimpleNote:
    'Выберите готовый сценарий под ваши задачи или соберите сразу 3 разных умных варианта в один клик.',
  genSmartPackBusy: 'Подбираем варианты…',
  genSmartPackBtn: 'Подобрать 3 умных варианта',
  genReadyVariants: 'Готовые варианты (выберите любой)',
  genOrGoal: 'Или выберите цель',
  genPresetBalanced: 'Универсальный',
  genPresetBalancedSub: 'YouTube, Discord, голос и демка · TTL 5',
  genPresetVoice: 'VK Play Щит',
  genPresetVoiceSub: 'Глубокая маска vkplay.ru · TTL 6 + SeqOvl',
  genPresetTspu: 'Анти-ТСПУ (BadSeq)',
  genPresetTspuSub: 'Сдвиг SEQ (если провайдер режет TTL)',
  genPresetFakeTls: 'Fake TLS Auto',
  genPresetFakeTlsSub: 'Фейк-рукопожатия + перестановка',
  genPresetSni: 'SNI-Щит',
  genPresetSniSub: 'Разрыв SNI + обход голоса (BadSum)',
  genPresetTtl: 'TTL-обход',
  genPresetTtlSub: 'TTL 5 + разрез с 1 байта · голос и YouTube',
  genPresetAlt: 'ALT (BadSeq)',
  genPresetAltSub: 'Альтернативный сдвиг SEQ + голос',
  genPresetPing: 'Мин. пинг',
  genPresetPingSub: 'Лёгкий режим для игр и звонков',
  genWhatToOpen: 'Что нужно открывать',
  genChipGeneral: 'Общие сайты',
  genChipGamePorts: 'Игровые порты',
  genCustomSitesLabel: 'Свои сайты (необязательно, через запятую)',
  genCreating: 'Создаём…',
  genCreateApplyBtn: 'Создать и применить',
  genAdvNote:
    'Полный контроль над флагами Zapret2 v1.0.7 (lua-desync, split_pos, seqovl, QUIC, YouTube WS и свои домены) с проверкой перед запуском.',
  genNameLabel: 'Название стратегии',
  genNamePlaceholder: 'Моя стратегия',
  genTlsLabel: 'Метод обхода TLS (lua-desync)',
  genTlsMultisplit: 'Multisplit + SeqOvl (универсальный)',
  genTlsFakeSeq: 'Fake Seq + Multisplit (против жёсткого ТСПУ)',
  genTlsHostFake: 'HostFakeSplit (разрыв SNI-хоста)',
  genTlsFakeTls: 'Fake TLS (подмена ClientHello)',
  genTlsMultidisorder: 'Multidisorder (перестановка пакетов)',
  genQuicLabel: 'Обход QUIC (UDP 443)',
  genQuicStandard: 'Стандартный Fake QUIC',
  genQuicDual: 'Двойной Fake + UDPLen (усиленный)',
  genQuicDisabled: 'Отключить QUIC-блок',
  genYtWsLabel: 'YouTube WS (googlevideo.com)',
  genYtWsDisabled: 'Отключить WS-блок',
  genCustomDomainsAdvLabel: 'Свои домены (--hostlist-domains, через запятую)',
  genDiscordSub: 'Голос UDP + медиа TCP',
  genGeneralTitle: 'Общие списки',
  genGameFilterTitle: 'Игровой фильтр',
  genGameFilterSub: 'TCP/UDP порты 1024–65535',
  genPreviewFlags: 'Предпросмотр: {count} флагов',
  genHide: 'Скрыть',
  genFlags: 'Флаги',
  genRefreshBtn: 'Обновить состав',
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
  missing: 'відсутній',
  verified: 'Перевірено',
  argsSuffix: 'арг.',
  byteUnits: ['Б', 'КБ', 'МБ', 'ГБ'],

  modeChoiceNote:
    'Оберіть, як Nexus. керує обходом блокувань. Для більшості користувачів найкраще підійде Класичний режим.',
  modeClassicLongDesc: 'Працює один обраний профіль Flowseal 2.0.0 — стабільно й передбачувано',
  dnsNote:
    'DNS перетворює домени (наприклад, youtube.com) в IP-адреси. Обраний режим працює лише в Nexus. і не змінює налаштування Windows.',
  dnsSystemDesc: 'Використовувати стандартний DNS Windows',
  dnsPlainDesc: 'Звичайні DNS-запити без шифрування',
  dnsDohDesc: 'Зашифрований DNS поверх HTTPS (захист від підміни)',
  dnsDotDesc: 'Зашифрований DNS поверх TLS (порт 853)',

  profilesNote:
    'Тут зібрані ваші власні стратегії та офіційні профілі Flowseal 2.0.0. Якщо сайт не відкривається — оберіть інший профіль або створіть власний.',
  profilesCreateCustom: '+ Створити свою стратегію',
  profilesUpdating: 'Завантаження…',
  profilesUpdateFlowseal: 'Оновити Flowseal',
  profilesMySection: 'Мої стратегії',
  profilesListSection: 'Стратегії Flowseal',
  profilesShaMismatch: 'Не збігся',
  profilesManualDirLabel: 'Або вказати локальну теку вручну',
  profilesImportFromDir: 'Імпортувати з теки',
  profilesDeleteAria: 'Видалити стратегію',

  ruleEditorNote:
    'Декларативне правило у стилі Clash/Mihomo, яке працює безпосередньо поверх Zapret2.',
  ruleDomainLabel: 'Домен (включаючи піддомени, наприклад youtube.com)',
  ruleIpLabel: 'IP-підмережа (CIDR, наприклад 198.51.100.0/24)',
  rulePortRequired: 'Порт (обовʼязково, 1–65535)',
  rulePortOptional: 'Порт (необовʼязково, наприклад 443)',
  ruleActionLabel: 'Дія для цього правила',
  ruleSaveBtn: 'Зберегти правило',

  serviceStatusLabel: 'Поточний статус:',
  serviceNotCheckedHint: 'Ще не перевірялось. Натисніть кнопку нижче для реальної TCP 443 проби.',
  serviceCheckingBtn: 'Перевірка…',
  serviceCheckNowBtn: 'Перевірити доступність',
  serviceTgWsRunningBtn: 'TG WS Proxy працює (:{port}) — налаштування',
  serviceTgWsEnableBtn: 'Увімкнути вбудований TG WS Proxy',
  serviceOpenDoctorBtn: 'Відкрити повну діагностику',

  logNote: 'Живі логи ядра та winws2.exe (автооновлення). Файл журналу: {path}.',
  logFilterAll: 'Усі',
  logFilterCore: 'Ядро',
  logFilterErr: 'Помилки',
  logCopyBtn: 'Копіювати логи',
  logEmpty: 'За цим фільтром записів поки немає.',

  enginesNote:
    'Рушій виконує обхід DPI на рівні пакетів. Nexus. запускає лише перевірені за SHA256 файли офіційного релізу Zapret2 v1.0.7.',
  enginesEmptyNote: 'Файли рушія ще не завантажені. Натисніть нижче, щоб завантажити Flowseal 2.0.0.',
  enginesDownloadBtn: 'Завантажити та перевірити Flowseal 2.0.0',
  enginesVersionUnknown: 'версію не визначено',
  enginesShaChecked: 'файли перевірено за SHA256',
  enginesTgWsSection: 'Вбудований проксі для Telegram',
  enginesMaskTitle: 'Маскування під сайт (SNI)',
  enginesMaskSub: 'Білий домен для TCP TLS і голосу Discord',
  enginesMaskPlaceholder: 'Свій сайт, напр. vk.com',
  enginesMaskApply: 'Застосувати',
  enginesMaskApplied: 'Маскування:',
  enginesTgWsListening: 'Слухає {addr} · без прав адміністратора',
  enginesTgWsIdle: 'Вбудований Rust-міст через wss://kws*.web.telegram.org/apiws',

  doctorNote:
    'Швидка перевірка без змін у Windows: права адміністратора, цілісність рушія та відсутність конфліктів.',
  doctorChecking: 'Перевірка системи…',
  doctorPrivLabel: 'Права запуску:',
  doctorPrivElevated: 'Адміністратор (ОК)',
  doctorPrivStandard: 'Звичайний користувач (потрібні права Адміністратора)',
  doctorPrivUnknown: 'Невідомо',
  doctorEmpty: 'Натисніть для запуску діагностики.',

  historyNote:
    'Кожна зміна правил автоматично зберігається тут. Якщо щось зламалось — натисніть «Відновити».',
  historySaveNowBtn: 'Зберегти поточну копію',
  historyEmpty: 'Збережених копій поки немає.',
  historyVersionPrefix: 'Версія',
  historyIntegrityOk: 'Цілісність ОК',
  historyIntegrityBad: 'Пошкоджено',
  historyRestoreBtn: 'Відновити',

  explainNote: 'Введіть домен і порт, щоб дізнатись, яке правило спрацює для нього.',
  explainSiteLabel: 'Адреса сайту',
  explainPortLabel: 'Порт (зазвичай 443 для HTTPS)',
  explainCheckBtn: 'Перевірити маршрут',
  explainResultPrefix: 'Результат:',
  explainFallbackUsed: 'Власного правила немає — застосовано дію за замовчуванням',
  explainMatchedRule: 'Спрацювало правило: {id}',

  advancedNote: 'Інструменти для порівняння стратегій, офлайн-тесту правил, памʼяті мереж і приватності.',
  advStudioTitle: 'Порівняння стратегій і перевірка Lua',
  advStudioSub: 'Порівняння двох профілів Flowseal та статична перевірка Lua',
  advLabTitle: 'Тест правил (офлайн)',
  advLabSub: 'Перевірка правил на 3 тестових сайтах без перехоплення трафіку',
  advMemoryTitle: 'Памʼять мереж',
  advMemorySub: 'Які стратегії краще працювали в цій мережі',
  advRadarTitle: 'Анонімна статистика (Radar)',
  advRadarSub: 'Вимкнено за замовчуванням',
  advHybridTitle: 'Перевірка сумісності (Hybrid)',
  advHybridSub: 'При спільному запуску Zapret2 та Mihomo',
  advPluginsTitle: 'Захист плагінів',
  advPluginsSub: 'Обмеження прав і блокування неперевірених модулів',

  genTabSimple: 'Простий',
  genTabAdvanced: 'Складний',
  genSmartPackBusy: 'Підбираємо варіанти…',
  genSmartPackBtn: 'Згенерувати 3 розумні варіанти',
  genReadyVariants: 'Готові варіанти',
  genOrGoal: 'Або оберіть мету',
  genPresetBalanced: 'Універсальний',
  genPresetBalancedSub: 'YouTube, Discord і голос · маска VK Play',
  genPresetVoice: 'VK Play Щит',
  genPresetVoiceSub: 'Підміна SNI vkplay.ru + BadSum голос',
  genPresetTspu: 'Анти-DPI Макс',
  genPresetTspuSub: 'BadSeq + перестановка для суворого DPI',
  genPresetFakeTls: 'Fake TLS Auto',
  genPresetFakeTlsSub: 'Фейк-рукостискання + перестановка',
  genPresetSni: 'SNI-Щит',
  genPresetSniSub: 'Розрив SNI + обхід голосу',
  genPresetTtl: 'TTL-обхід',
  genPresetTtlSub: 'Низький TTL (якщо провайдер ріже BadSum)',
  genPresetAlt: 'ALT (BadSeq)',
  genPresetAltSub: 'Альтернативний зсув SEQ',
  genPresetPing: 'Мін. пінг',
  genPresetPingSub: 'Легкий режим для ігор і дзвінків',
  genWhatToOpen: 'Що потрібно відкривати',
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
  argsSuffix: '项参数',

  modeChoiceNote: '选择 Nexus. 管理绕过策略的方式。大多数用户推荐使用经典模式。',
  modeClassicLongDesc: '运行一个选定的 Flowseal 2.0.0 配置 — 稳定且可预测',
  dnsNote: 'DNS 将域名解析为 IP 地址。所选模式仅在 Nexus. 内部生效，不会修改 Windows 系统 DNS。',
  dnsSystemDesc: '使用 Windows 默认系统 DNS',
  dnsPlainDesc: '普通未加密 DNS 查询',
  dnsDohDesc: 'HTTPS 加密 DNS (DoH)，防止 DNS 污染',
  dnsDotDesc: 'TLS 加密 DNS (DoT 853 端口)，防止 DNS 污染',

  profilesNote: '此处包含您的自定义策略和官方 Flowseal 2.0.0 配置。如网站无法访问，可切换配置或使用生成器创建。',
  profilesCreateCustom: '+ 创建自定义策略',
  profilesUpdating: '正在下载…',
  profilesUpdateFlowseal: '更新 Flowseal',
  profilesMySection: '我的策略',
  profilesListSection: 'Flowseal 策略',
  profilesShaMismatch: '校验失败',
  profilesManualDirLabel: '或手动指定本地文件夹',
  profilesImportFromDir: '从文件夹导入',

  ruleEditorNote: '直接在 Zapret2 之上生效的 Clash/Mihomo 风格声明式规则（无需额外代理核心）。',
  ruleDomainLabel: '域名（自动匹配子域名，例如 youtube.com）',
  ruleIpLabel: 'IP 网段（CIDR，例如 198.51.100.0/24）',
  rulePortRequired: '端口（必填，1–65535）',
  rulePortOptional: '端口（可选，例如 443）',
  ruleActionLabel: '规则动作',
  ruleSaveBtn: '保存规则',

  serviceStatusLabel: '当前状态：',
  serviceNotCheckedHint: '尚未检测。点击下方按钮测试真实 TCP 443 连通性。',
  serviceCheckingBtn: '检测中…',
  serviceCheckNowBtn: '立即检测连通性',
  serviceTgWsRunningBtn: 'TG WS Proxy 运行中 (:{port}) — 设置',
  serviceTgWsEnableBtn: '启用内置 TG WS Proxy',
  serviceOpenDoctorBtn: '打开完整诊断',

  logNote: '实时内核与 winws2.exe 日志（自动刷新）。同时写入文件：{path}。',
  logFilterAll: '全部',
  logFilterCore: '内核',
  logFilterErr: '错误',
  logCopyBtn: '复制日志',
  logEmpty: '当前筛选条件下暂无日志。',

  enginesNote: '引擎负责底层数据包绕过。Nexus. 仅启动通过 SHA256 校验的官方 Zapret2 v1.0.7 文件。',
  enginesEmptyNote: '尚未下载引擎文件。点击下方按钮从 GitHub 下载并校验 Flowseal 2.0.0。',
  enginesDownloadBtn: '下载并校验 Flowseal 2.0.0',
  enginesVersionUnknown: '未知版本',
  enginesShaChecked: '已通过 SHA256 校验',
  enginesTgWsSection: '内置 Telegram 代理',
  enginesMaskTitle: '流量伪装域名 (SNI)',
  enginesMaskSub: '用于 TCP TLS 与 Discord 语音诱饵的白名单域名',
  enginesMaskPlaceholder: '自定义域名，如 vk.com',
  enginesMaskApply: '应用',
  enginesMaskApplied: '已伪装为',
  enginesTgWsListening: '监听 {addr} · 无需管理员权限',
  enginesTgWsIdle: '内置 Rust TLS WebSocket 桥接 (wss://kws*.web.telegram.org/apiws)',

  doctorNote: '快速只读检查（不修改 Windows 设置）：检查管理员权限、引擎 SHA256 与潜在冲突。',
  doctorChecking: '正在诊断系统…',
  doctorPrivLabel: '运行权限：',
  doctorPrivElevated: '管理员 (正常)',
  doctorPrivStandard: '普通用户（WinDivert 需要管理员权限）',
  doctorPrivUnknown: '未知',
  doctorEmpty: '点击运行系统诊断。',

  historyNote: '每次修改规则或模式都会自动创建快照。如新配置异常，可一键回滚。',
  historySaveNowBtn: '立即保存快照',
  historyEmpty: '暂无备份记录。',
  historyVersionPrefix: '版本',
  historyIntegrityOk: '完整性正常',
  historyIntegrityBad: '已损坏',
  historyRestoreBtn: '恢复',

  explainNote: '输入任意域名和端口，查看实际命中的分流规则。',
  explainSiteLabel: '网站域名',
  explainPortLabel: '端口（HTTPS 通常为 443）',
  explainCheckBtn: '测试路由',
  explainResultPrefix: '匹配结果：',
  explainFallbackUsed: '未命中自定义规则 — 使用默认动作',
  explainMatchedRule: '命中规则：{id}',

  advancedNote: '用于策略对比、离线规则测试、本地网络记忆与隐私策略的高级工具。',
  advStudioTitle: '策略对比与 Lua 静态检测',
  advStudioSub: '对比两个 Flowseal 配置并检测 Lua 脚本安全性',
  advLabTitle: '离线规则实验室',
  advLabSub: '在不拦截真实流量的情况下测试规则',
  advMemoryTitle: '网络记忆',
  advMemorySub: '记录本机网络下表现最佳的策略（可随时清除）',
  advRadarTitle: '匿名统计 (Radar)',
  advRadarSub: '默认完全关闭',
  advHybridTitle: '混合模式冲突检测',
  advHybridSub: '同时使用 Zapret2 与 Mihomo 代理时检查冲突',
  advPluginsTitle: '插件沙箱',
  advPluginsSub: '严格权限边界，默认拒绝未签名插件',

  genTabSimple: '简易模式',
  genTabAdvanced: '高级模式',
  genSmartPackBusy: '正在生成…',
  genSmartPackBtn: '一键生成 3 套智能方案',
  genReadyVariants: '已生成方案',
  genOrGoal: '或选择目标',
  genPresetBalanced: '通用模式',
  genPresetBalancedSub: 'YouTube、Discord 与语音 · VK Play 伪装',
  genPresetVoice: 'VK Play 护盾',
  genPresetVoiceSub: 'vkplay.ru SNI 伪装 + BadSum 语音',
  genPresetTspu: '强力抗干扰',
  genPresetTspuSub: 'BadSeq 乱序 + 双重诱饵（严格封锁）',
  genPresetFakeTls: 'Fake TLS Auto',
  genPresetFakeTlsSub: '伪造握手 + 乱序分片',
  genPresetSni: 'SNI 隐藏',
  genPresetSniSub: '拆分 SNI + 异常校验语音绕过',
  genPresetTtl: 'TTL 绕过',
  genPresetTtlSub: '低 TTL 诱饵（适用于拦截校验异常的运营商）',
  genPresetAlt: 'ALT (BadSeq)',
  genPresetAltSub: '备选序列号偏移方案',
  genPresetPing: '低延迟',
  genPresetPingSub: '轻量模式，适合游戏与通话',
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

  modeChoiceNote:
    'Elige cómo Nexus. gestiona el bypass. Para la mayoría de usuarios, el modo Clásico es la mejor opción.',
  modeClassicLongDesc: 'Ejecuta un perfil seleccionado de Flowseal 2.0.0 — estable y predecible',
  dnsNote:
    'DNS traduce dominios a direcciones IP. El modo elegido se usa dentro de Nexus. sin modificar la configuración de Windows.',
  dnsSystemDesc: 'Usar el DNS predeterminado de Windows',
  dnsPlainDesc: 'Consultas DNS directas sin cifrado',
  dnsDohDesc: 'DNS cifrado sobre HTTPS (DoH)',
  dnsDotDesc: 'DNS cifrado sobre TLS (puerto 853)',

  profilesNote:
    'Aquí están tus estrategias personalizadas y los perfiles oficiales de Flowseal 2.0.0.',
  profilesCreateCustom: '+ Crear estrategia propia',
  profilesUpdating: 'Descargando…',
  profilesUpdateFlowseal: 'Actualizar Flowseal',
  profilesMySection: 'Mis estrategias',
  profilesListSection: 'Estrategias Flowseal',
  profilesShaMismatch: 'No coincide',
  profilesManualDirLabel: 'O indicar carpeta local manualmente',
  profilesImportFromDir: 'Importar desde carpeta',

  ruleEditorNote: 'Regla declarativa estilo Clash/Mihomo aplicada directamente sobre Zapret2.',
  ruleDomainLabel: 'Dominio (incluye subdominios, ej. youtube.com)',
  ruleIpLabel: 'Subred IP (CIDR, ej. 198.51.100.0/24)',
  rulePortRequired: 'Puerto (obligatorio, 1–65535)',
  rulePortOptional: 'Puerto (opcional, ej. 443)',
  ruleActionLabel: 'Acción para esta regla',
  ruleSaveBtn: 'Guardar regla',

  serviceStatusLabel: 'Estado actual:',
  serviceNotCheckedHint: 'Aún no comprobado. Pulsa abajo para medir conectividad TCP 443 real.',
  serviceCheckingBtn: 'Comprobando…',
  serviceCheckNowBtn: 'Comprobar ahora',
  serviceTgWsRunningBtn: 'TG WS Proxy activo (:{port}) — ajustes',
  serviceTgWsEnableBtn: 'Activar TG WS Proxy integrado',
  serviceOpenDoctorBtn: 'Abrir diagnóstico completo',

  logNote: 'Registros en vivo de NexusCore y el motor. Archivo: {path}.',
  logFilterAll: 'Todo',
  logFilterCore: 'Núcleo',
  logFilterErr: 'Errores',
  logCopyBtn: 'Copiar registros',
  logEmpty: 'No hay entradas para este filtro.',

  enginesNote:
    'El motor realiza bypass DPI a nivel de paquetes. Nexus. solo ejecuta archivos verificados por SHA256 de Zapret2 v1.0.7.',
  enginesEmptyNote: 'Aún no se descargó el motor. Pulsa abajo para descargar y verificar Flowseal 2.0.0.',
  enginesDownloadBtn: 'Descargar y verificar Flowseal 2.0.0',
  enginesVersionUnknown: 'versión desconocida',
  enginesShaChecked: 'verificado con SHA256',
  enginesTgWsSection: 'Proxy integrado para Telegram',
  enginesMaskTitle: 'Máscara de tráfico (SNI)',
  enginesMaskSub: 'Dominio usado en señuelos TLS y voz de Discord',
  enginesMaskPlaceholder: 'Dominio propio, ej. vk.com',
  enginesMaskApply: 'Aplicar',
  enginesMaskApplied: 'Máscara:',
  enginesTgWsListening: 'Escuchando en {addr} · sin permisos de administrador',
  enginesTgWsIdle: 'Puente nativo Rust vía wss://kws*.web.telegram.org/apiws',

  doctorNote:
    'Comprobación rápida de solo lectura (no modifica Windows): privilegios, integridad SHA256 y conflictos.',
  doctorChecking: 'Analizando el sistema…',
  doctorPrivLabel: 'Privilegios:',
  doctorPrivElevated: 'Administrador (OK)',
  doctorPrivStandard: 'Usuario estándar (se requiere Administrador para WinDivert)',
  doctorPrivUnknown: 'Desconocido',
  doctorEmpty: 'Pulsa para iniciar diagnóstico.',

  historyNote: 'Cada cambio se guarda automáticamente aquí. Pulsa Restaurar para volver atrás.',
  historySaveNowBtn: 'Guardar copia actual',
  historyEmpty: 'Aún no hay copias de seguridad.',
  historyVersionPrefix: 'Versión',
  historyIntegrityOk: 'Integridad OK',
  historyIntegrityBad: 'Dañado',
  historyRestoreBtn: 'Restaurar',

  explainNote: 'Introduce un dominio y puerto para ver qué regla se aplicará.',
  explainSiteLabel: 'Dominio del sitio',
  explainPortLabel: 'Puerto (normalmente 443)',
  explainCheckBtn: 'Probar ruta',
  explainResultPrefix: 'Resultado:',
  explainFallbackUsed: 'Sin regla propia — se aplica la acción por defecto',
  explainMatchedRule: 'Regla aplicada: {id}',

  genTabSimple: 'Simple',
  genTabAdvanced: 'Avanzado',
  genSmartPackBusy: 'Generando…',
  genSmartPackBtn: 'Generar 3 variantes inteligentes',
  genReadyVariants: 'Variantes listas',
  genOrGoal: 'O elige un objetivo',
  genPresetBalanced: 'Universal',
  genPresetBalancedSub: 'YouTube, Discord y voz · máscara VK Play',
  genPresetVoice: 'Escudo VK Play',
  genPresetVoiceSub: 'SNI vkplay.ru + voz BadSum',
  genPresetTspu: 'Anti-DPI Máx',
  genPresetTspuSub: 'Desorden BadSeq + doble ráfaga',
  genPresetFakeTls: 'Fake TLS Auto',
  genPresetFakeTlsSub: 'Handshakes falsos + desorden',
  genPresetSni: 'Escudo SNI',
  genPresetSniSub: 'Divide SNI + voz BadSum',
  genPresetTtl: 'Bypass TTL',
  genPresetTtlSub: 'Señuelos TTL bajo (si BadSum falla)',
  genPresetAlt: 'ALT (BadSeq)',
  genPresetAltSub: 'Desplazamiento SEQ alternativo',
  genPresetPing: 'Bajo ping',
  genPresetPingSub: 'Modo ligero para juegos y voz',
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

  modeChoiceNote:
    'Wähle, wie Nexus. den DPI-Bypass steuert. Für die meisten Nutzer ist der Klassisch-Modus ideal.',
  modeClassicLongDesc: 'Nutzt ein gewähltes Flowseal 2.0.0 Profil — stabil und vorhersehbar',
  dnsNote:
    'DNS löst Domains in IP-Adressen auf. Der gewählte Modus gilt nur innerhalb von Nexus. und verändert Windows nicht.',
  dnsSystemDesc: 'Standard-Windows-DNS verwenden',
  dnsPlainDesc: 'Direkte unverschlüsselte DNS-Abfragen',
  dnsDohDesc: 'Verschlüsseltes DNS über HTTPS (DoH)',
  dnsDotDesc: 'Verschlüsseltes DNS über TLS (Port 853)',

  profilesNote: 'Hier findest du eigene Strategien sowie offizielle Flowseal 2.0.0 Profile.',
  profilesCreateCustom: '+ Eigene Strategie erstellen',
  profilesUpdating: 'Lädt…',
  profilesUpdateFlowseal: 'Flowseal aktualisieren',
  profilesMySection: 'Meine Strategien',
  profilesListSection: 'Flowseal-Strategien',
  profilesShaMismatch: 'Abweichung',
  profilesManualDirLabel: 'Oder lokalen Ordner manuell angeben',
  profilesImportFromDir: 'Aus Ordner importieren',

  ruleEditorNote: 'Deklarative Clash/Mihomo-Regel direkt über Zapret2 (kein separater Proxy nötig).',
  ruleDomainLabel: 'Domain (inkl. Subdomains, z. B. youtube.com)',
  ruleIpLabel: 'IP-Subnetz (CIDR, z. B. 198.51.100.0/24)',
  rulePortRequired: 'Port (erforderlich, 1–65535)',
  rulePortOptional: 'Port (optional, z. B. 443)',
  ruleActionLabel: 'Aktion für diese Regel',
  ruleSaveBtn: 'Regel speichern',

  serviceStatusLabel: 'Aktueller Status:',
  serviceNotCheckedHint: 'Noch nicht geprüft. Unten klicken für echten TCP-443-Test.',
  serviceCheckingBtn: 'Prüfe Erreichbarkeit…',
  serviceCheckNowBtn: 'Jetzt prüfen',
  serviceTgWsRunningBtn: 'TG WS Proxy aktiv (:{port}) — Einstellungen',
  serviceTgWsEnableBtn: 'Integrierten TG WS Proxy aktivieren',
  serviceOpenDoctorBtn: 'Vollständige Diagnose öffnen',

  logNote: 'Live-Protokolle von NexusCore & Engine. Datei: {path}.',
  logFilterAll: 'Alle',
  logFilterCore: 'Kern',
  logFilterErr: 'Fehler',
  logCopyBtn: 'Logs kopieren',
  logEmpty: 'Keine Einträge für diesen Filter.',

  enginesNote:
    'Die Engine übernimmt den Paket-Bypass. Nexus. startet nur SHA256-verifizierte Zapret2 v1.0.7 Dateien.',
  enginesEmptyNote: 'Engine noch nicht geladen. Unten klicken, um Flowseal 2.0.0 zu laden und zu prüfen.',
  enginesDownloadBtn: 'Flowseal 2.0.0 laden & prüfen',
  enginesVersionUnknown: 'Version unbekannt',
  enginesShaChecked: 'per SHA256 geprüft',
  enginesTgWsSection: 'Integrierter Telegram-Proxy',
  enginesMaskTitle: 'Traffic-Tarnung (SNI)',
  enginesMaskSub: 'Whitelist-Domain für TLS- & Discord-Voice-Köder',
  enginesMaskPlaceholder: 'Eigene Domain, z. B. vk.com',
  enginesMaskApply: 'Anwenden',
  enginesMaskApplied: 'Getarnt als',
  enginesTgWsListening: 'Lauscht auf {addr} · ohne Adminrechte',
  enginesTgWsIdle: 'Native Rust-Brücke über wss://kws*.web.telegram.org/apiws',

  doctorNote:
    'Schnelle schreibgeschützte Prüfung (ändert nichts an Windows): Rechte, SHA256-Integrität und Konflikte.',
  doctorChecking: 'Systemdiagnose läuft…',
  doctorPrivLabel: 'Startrechte:',
  doctorPrivElevated: 'Administrator (OK)',
  doctorPrivStandard: 'Standardbenutzer (Administrator für WinDivert erforderlich)',
  doctorPrivUnknown: 'Unbekannt',
  doctorEmpty: 'Klicken zum Starten der Diagnose.',

  historyNote: 'Jede Änderung wird automatisch gesichert. Bei Problemen einfach Wiederherstellen klicken.',
  historySaveNowBtn: 'Aktuellen Stand sichern',
  historyEmpty: 'Noch keine Backups vorhanden.',
  historyVersionPrefix: 'Version',
  historyIntegrityOk: 'Integrität OK',
  historyIntegrityBad: 'Beschädigt',
  historyRestoreBtn: 'Wiederherstellen',

  explainNote: 'Gib eine Domain und einen Port ein, um die passende Regel zu prüfen.',
  explainSiteLabel: 'Website-Domain',
  explainPortLabel: 'Port (meist 443 für HTTPS)',
  explainCheckBtn: 'Route testen',
  explainResultPrefix: 'Ergebnis:',
  explainFallbackUsed: 'Keine eigene Regel — Standardaktion greift',
  explainMatchedRule: 'Passende Regel: {id}',

  genTabSimple: 'Einfach',
  genTabAdvanced: 'Erweitert',
  genSmartPackBusy: 'Erstelle Varianten…',
  genSmartPackBtn: '3 smarte Varianten erzeugen',
  genReadyVariants: 'Fertige Varianten',
  genOrGoal: 'Oder Ziel wählen',
  genPresetBalanced: 'Universal',
  genPresetBalancedSub: 'YouTube, Discord & Sprache · VK Play-Tarnung',
  genPresetVoice: 'VK Play-Schutz',
  genPresetVoiceSub: 'vkplay.ru SNI-Tarnung + BadSum-Sprache',
  genPresetTspu: 'Max Anti-DPI',
  genPresetTspuSub: 'BadSeq-Unordnung + Dual-Burst',
  genPresetFakeTls: 'Fake TLS Auto',
  genPresetFakeTlsSub: 'Fake-Handshakes + Paket-Unordnung',
  genPresetSni: 'SNI-Schutz',
  genPresetSniSub: 'SNI-Split + BadSum für Sprache',
  genPresetTtl: 'TTL-Bypass',
  genPresetTtlSub: 'Niedrige TTL (falls BadSum blockiert wird)',
  genPresetAlt: 'ALT (BadSeq)',
  genPresetAltSub: 'Alternativer SEQ-Versatz',
  genPresetPing: 'Niedriger Ping',
  genPresetPingSub: 'Leichtmodus für Spiele & Anrufe',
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
