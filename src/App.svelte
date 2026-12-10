<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import {
    DEFAULT_API_BASE,
    NexusApiClient,
    NexusApiError,
    type ActiveConnectionDto,
    type AppLogEntryDto,
    type AutoSelectCandidateDto,
    type BackendStatusDto,
    type BenchmarkSiteDto,
    type BinaryHashCheckDto,
    type ClashImportReportDto,
    type CompiledGamingGuardDto,
    type ConfigSnapshotDto,
    type CoreMode,
    type CoreState,
    type DnsMode,
    type DoctorReportDto,
    type GeneratedStrategyDto,
    type GeneratorPreset,
    type HybridValidationResultDto,
    type ImportedFlowsealProfileDto,
    type LuaValidationDto,
    type NativeEngineStatusDto,
    type NetworkMemoryRecordDto,
    type PluginPolicyDto,
    type QuicDesyncMethod,
    type RadarConsentDto,
    type ReplayReportDto,
    type RuleAction,
    type RuleEntryDto,
    type RuleExplanationDto,
    type ServiceHealthDto,
    type SnapshotSummaryDto,
    type StrategyDiffDto,
    type StrategyGeneratorSpecDto,
    type TgWsStatusDto,
    type TlsDesyncMethod,
    type YoutubeWsMode,
  } from './lib/api';
  import {
    LANGUAGES,
    LANG_STORAGE_KEY,
    TRANSLATIONS,
    detectInitialLocale,
    languageLabel,
    type Locale,
  } from './lib/i18n';
  import { SHEET_TRANSLATIONS } from './lib/i18nSheets';
  import {
    formatCoreStateSub,
    formatCoreStateTitle,
    formatServiceState,
  } from './lib/presentation';
  import { TOUR_STORAGE_KEY, clampTourStep, getTourSteps } from './lib/tour';
  import ExpressiveScrollbar from './lib/ExpressiveScrollbar.svelte';
  import {
    AddonRuntime,
    type AddonHostState,
    type AddonsSnapshotDto,
    type InstalledAddonDto,
    type MarketplaceAddonEntryDto,
    type MarketplaceCatalogDto,
  } from './lib/addonRuntime';

  type TabId = 'home' | 'routing' | 'settings';
  type AccentId = 'sakura' | 'ocean' | 'emerald' | 'amber' | 'violet' | 'mono';
  type SheetId =
    | null
    | 'theme'
    | 'connections'
    | 'addons'
    | 'marketplace'
    | 'autoTune'
    | 'modeChoice'
    | 'engines'
    | 'doctor'
    | 'about'
    | 'apiConfig'
    | 'history'
    | 'explain'
    | 'advanced'
    | 'dns'
    | 'profiles'
    | 'ruleEditor'
    | 'serviceDetail'
    | 'log'
    | 'tour'
    | 'hybridChecker'
    | 'gamingGuard'
    | 'studio'
    | 'packetLab'
    | 'memory'
    | 'radar'
    | 'plugins'
    | 'generator'
    | 'tgws'
    | 'clashImport'
    | 'coreUpdate'
    | 'language';

  const THEME_MODE_STORAGE_KEY = 'nexus.theme.mode.v1';
  const THEME_ACCENT_STORAGE_KEY = 'nexus.theme.accent.v1';
  const REDUCED_MOTION_STORAGE_KEY = 'nexus.motion.reduced.v1';
  const VALID_ACCENTS: readonly AccentId[] = ['sakura', 'ocean', 'emerald', 'amber', 'violet', 'mono'];

  function detectInitialThemeLight(): boolean {
    try {
      return localStorage.getItem(THEME_MODE_STORAGE_KEY) === 'light';
    } catch {
      return false;
    }
  }

  function detectInitialAccent(): AccentId {
    try {
      const saved = localStorage.getItem(THEME_ACCENT_STORAGE_KEY) as AccentId | null;
      if (saved && VALID_ACCENTS.includes(saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return 'sakura';
  }

  function detectInitialReducedMotion(): boolean {
    try {
      return localStorage.getItem(REDUCED_MOTION_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  interface LogItem {
    time: string;
    level: 'INFO' | 'WARN' | 'ERR';
    text: string;
  }

  let activeTab = $state<TabId>('home');
  let prevTabIndex = $state(0);
  let slideDir = $state<'14px' | '-14px'>('14px');
  let activeSheet = $state<SheetId>(null);
  let mainScrollEl = $state<HTMLElement | null>(null);
  let sheetScrollEl = $state<HTMLDivElement | null>(null);
  let sheetScrolled = $state(false);
  let themeLight = $state(detectInitialThemeLight());
  let themeAccent = $state<AccentId>(detectInitialAccent());
  let reducedMotion = $state(detectInitialReducedMotion());
  let lang = $state<Locale>(detectInitialLocale());
  const t = $derived(TRANSLATIONS[lang]);
  const s = $derived(SHEET_TRANSLATIONS[lang]);
  const tourSteps = $derived(getTourSteps(lang));

  const accentPalettes = $derived<
    Array<{ id: AccentId; label: string; darkPrimary: string; darkSurface: string; lightPrimary: string; lightSurface: string }>
  >([
    { id: 'sakura', label: t.accentSakura, darkPrimary: '#ffb0cf', darkSurface: '#2f282d', lightPrimary: '#9c3b68', lightSurface: '#ffd9e6' },
    { id: 'ocean', label: t.accentOcean, darkPrimary: '#99cbff', darkSurface: '#272d35', lightPrimary: '#00629e', lightSurface: '#cfe5ff' },
    { id: 'emerald', label: t.accentEmerald, darkPrimary: '#84d9ad', darkSurface: '#272f2a', lightPrimary: '#146c43', lightSurface: '#a5f6ca' },
    { id: 'amber', label: t.accentAmber, darkPrimary: '#f6be70', darkSurface: '#312a23', lightPrimary: '#8c5000', lightSurface: '#ffddb2' },
    { id: 'violet', label: t.accentViolet, darkPrimary: '#cbbdff', darkSurface: '#2d2936', lightPrimary: '#6049a6', lightSurface: '#e8deff' },
    { id: 'mono', label: t.accentMono, darkPrimary: '#d8d8e0', darkSurface: '#2b2b30', lightPrimary: '#3b3c42', lightSurface: '#e2e2ea' },
  ]);

  function accentLabel(id: AccentId): string {
    return accentPalettes.find((p) => p.id === id)?.label ?? t.accentSakura;
  }

  function setLanguage(next: Locale) {
    lang = next;
    try {
      document.documentElement.lang = next;
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    notify(`${TRANSLATIONS[next].languageTitle}: ${languageLabel(next)}`);
    if (activeSheet === 'language') activeSheet = null;
  }

  // Local API state (auto-bootstrapped inside Tauri 2)
  let apiBase = $state(DEFAULT_API_BASE);
  let apiToken = $state('');
  let connected = $state(false);
  let coreState = $state<CoreState | 'disconnected'>('disconnected');
  let lastError = $state<string | null>(null);
  let pendingOp = $state(false);
  let backends = $state<BackendStatusDto[]>([]);
  let configSnap = $state<ConfigSnapshotDto | null>(null);
  let services = $state<ServiceHealthDto[]>([
    { service_id: 'YouTube', state: 'unknown', observed_at_unix_ms: null, evidence: null },
    { service_id: 'Discord', state: 'unknown', observed_at_unix_ms: null, evidence: null },
    { service_id: 'Telegram', state: 'unknown', observed_at_unix_ms: null, evidence: null },
  ]);
  let selectedService = $state<ServiceHealthDto | null>(null);
  let doctorReport = $state<DoctorReportDto | null>(null);
  let doctorLoading = $state(false);
  let snapshots = $state<SnapshotSummaryDto[]>([]);
  let logs = $state<LogItem[]>([]);
  let backendAppLogs = $state<AppLogEntryDto[]>([]);
  let backendStdout = $state<string[]>([]);
  let backendStderr = $state<string[]>([]);
  let logFilePath = $state<string | null>(null);
  let logFilter = $state<'all' | 'core' | 'zapret2' | 'tgws' | 'err'>('all');

  // Native Rust packet engine selection & live status
  const ENGINE_STORAGE_KEY = 'nexus.engine.v1';
  const PRESET_STORAGE_KEY = 'nexus.engine.preset.v1';
  const MASK_SNI_STORAGE_KEY = 'nexus.engine.fakeSni.v1';
  const MASK_SNI_CHIPS = [
    'vkplay.ru',
    'rutube.ru',
    'max.ru',
    '4pda.to',
    '5ka.ru',
    'steamcommunity.com',
  ];
  let customMaskSniInput = $state('');
  let enginePrefsRestored = false;
  function detectInitialEngine(): 'nexus_engine' | 'zapret2' {
    try {
      const saved = localStorage.getItem(ENGINE_STORAGE_KEY);
      if (saved === 'zapret2' || saved === 'nexus_engine') return saved;
    } catch {
      // ignore storage errors
    }
    return 'nexus_engine';
  }
  let selectedEngine = $state<'nexus_engine' | 'zapret2'>(detectInitialEngine());
  let nativeEngineStatus = $state<NativeEngineStatusDto | null>(null);
  let nativeEngineBusy = $state(false);

  function chooseEngine(next: 'nexus_engine' | 'zapret2') {
    selectedEngine = next;
    try {
      localStorage.setItem(ENGINE_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    notify(next === 'nexus_engine' ? 'NexusEngine (Rust)' : 'Zapret2 (v1.0.7)');
  }

  const nativePresets = $derived([
    { id: 'balanced', title: s.genPresetBalanced, sub: s.genPresetBalancedSub },
    { id: 'vkplay_mask', title: s.genPresetVoice, sub: s.genPresetVoiceSub },
    { id: 'ttl_bypass', title: s.genPresetTtl, sub: s.genPresetTtlSub },
    { id: 'aggressive_tspu', title: s.genPresetTspu, sub: s.genPresetTspuSub },
  ]);

  function nativePresetTitle(presetId: string | undefined): string {
    const found = nativePresets.find((p) => p.id === (presetId ?? 'balanced'));
    return found ? found.title : (nativeEngineStatus?.strategy.name ?? s.genPresetBalanced);
  }

  async function applyNativePreset(preset: string) {
    if (!connected || nativeEngineBusy) return;
    nativeEngineBusy = true;
    try {
      nativeEngineStatus = await makeClient().setEngineStrategy(preset);
      const activeId = nativeEngineStatus.strategy.preset_id ?? preset;
      try {
        localStorage.setItem(PRESET_STORAGE_KEY, activeId);
      } catch {
        // ignore storage errors
      }
      notify(nativePresetTitle(activeId));
      if (coreState === 'running' && !probingHealth) {
        void runHealthProbe();
      }
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      nativeEngineBusy = false;
    }
  }

  async function applyNativeMask(rawSni: string) {
    if (!connected || nativeEngineBusy) return;
    const cleaned = rawSni.trim();
    if (!cleaned) return;
    nativeEngineBusy = true;
    try {
      nativeEngineStatus = await makeClient().setEngineStrategy(undefined, cleaned);
      const appliedSni = nativeEngineStatus.strategy.fake_sni;
      customMaskSniInput = appliedSni;
      try {
        localStorage.setItem(MASK_SNI_STORAGE_KEY, appliedSni);
      } catch {
        // ignore storage errors
      }
      notify(`${s.enginesMaskApplied} ${appliedSni}`);
      if (coreState === 'running' && !probingHealth) {
        void runHealthProbe();
      }
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      nativeEngineBusy = false;
    }
  }

  async function syncNativeWinDivert(silent = false) {
    if (!connected || nativeEngineBusy) return;
    nativeEngineBusy = true;
    if (!silent) notify(t.enginesDownloadingDriver);
    try {
      const resp = await makeClient().syncNativeDriver();
      nativeEngineStatus = resp.engine;
      await refreshStatus();
      if (!silent) notify(`WinDivert ${resp.sync.version} (${s.profilesShaOk})`);
    } catch (err) {
      if (!silent) notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      nativeEngineBusy = false;
    }
  }

  // Native Telegram MTProto-over-WebSocket proxy state
  const TGWS_AUTO_WITH_CORE_KEY = 'nexus.tgws.autoWithCore.v1';
  let tgwsStatus = $state<TgWsStatusDto | null>(null);
  let tgwsBusy = $state(false);
  let tgwsPortInput = $state('1443');
  let tgwsTcpFallback = $state(true);
  let tgwsCfProxy = $state(true);
  let tgwsCfDomainsInput = $state('');
  let tgwsAutoWithCore = $state(
    typeof window === 'undefined'
      ? true
      : window.localStorage.getItem(TGWS_AUTO_WITH_CORE_KEY) !== '0',
  );
  let tgwsConfigSynced = $state(false);
  let tgwsAdvancedOpen = $state(false);

  const doctorSummary = $derived.by(() => {
    const items = doctorReport?.items ?? [];
    const total = items.length;
    const okCount = items.filter((i) => i.severity === 'ok').length;
    const errCount = items.filter((i) => i.severity === 'error').length;
    const warnCount = items.filter((i) => i.severity === 'warning').length;
    const overall: 'ok' | 'warning' | 'error' =
      errCount > 0 ? 'error' : warnCount > 0 ? 'warning' : 'ok';
    return { total, okCount, warnCount, errCount, overall };
  });

  const nativeBackendMeta = $derived(backends.find((b) => b.id === 'nexus_engine') ?? null);
  const zapretBackendMeta = $derived(backends.find((b) => b.id === 'zapret2') ?? null);

  function toggleTgWsAutoWithCore() {
    tgwsAutoWithCore = !tgwsAutoWithCore;
    try {
      window.localStorage.setItem(TGWS_AUTO_WITH_CORE_KEY, tgwsAutoWithCore ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }

  // Clash Party / Mihomo .yaml rule converter state
  let clashYamlText = $state('');
  let clashFileName = $state<string | null>(null);
  let clashProxyAction = $state<'zapret2' | 'mihomo'>('zapret2');
  let clashImportMode = $state<'replace' | 'merge'>('replace');
  let clashApplyDns = $state(true);
  let clashDragOver = $state(false);
  let clashBusy = $state(false);
  let clashReport = $state<ClashImportReportDto | null>(null);

  // Decoupled nexus-core sidecar download & update state
  let coreInstalled = $state(false);
  let coreBinaryPath = $state<string | null>(null);
  let coreRepoInput = $state('Haruxa/nexus-core');
  let coreTagInput = $state('latest');
  let coreInstalledTag = $state<string | null>(null);
  let coreInstalledSha256 = $state<string | null>(null);
  let coreDownloading = $state(false);
  let tauriAvailable = $state(false);

  // Flowseal static profile import & auto-sync state
  let flowsealDir = $state('');
  let importedProfiles = $state<ImportedFlowsealProfileDto[]>([]);
  let binaryChecks = $state<BinaryHashCheckDto[]>([]);
  let activeProfileName = $state<string | null>(null);
  let importingProfiles = $state(false);
  let autoSyncedOnce = $state(false);

  // Rule editor & Explain state (Full Mihomo/Clash 9-type rules for NexusEngine & Zapret2)
  type RuleMatchType =
    | 'domain'
    | 'domain_exact'
    | 'domain_keyword'
    | 'app'
    | 'ip_cidr'
    | 'port'
    | 'protocol'
    | 'geosite'
    | 'geoip';
  const GEOSITE_OPTIONS = [
    'youtube',
    'discord',
    'telegram',
    'roblox',
    'openai',
    'github',
    'steam',
    'twitch',
    'ru',
    'ads',
  ] as const;
  const GEOIP_OPTIONS = ['lan', 'telegram', 'discord', 'cloudflare'] as const;

  let editingRuleIndex = $state<number | null>(null);
  let ruleMatchType = $state<RuleMatchType>('domain');
  let ruleDomain = $state('');
  let ruleDomainExact = $state('');
  let ruleDomainKeyword = $state('');
  let ruleIpCidr = $state('');
  let ruleApp = $state('');
  let rulePort = $state('');
  let ruleProtocol = $state<'tcp' | 'udp'>('udp');
  let ruleGeosite = $state<string>('youtube');
  let ruleGeoip = $state<string>('lan');
  let ruleAction = $state<RuleAction>('zapret2');
  let explainDomain = $state('youtube.com');
  let explainApp = $state('');
  let explainPort = $state(443);
  let explainResult = $state<RuleExplanationDto | null>(null);

  // Live Connections Monitor state
  let liveConnections = $state<ActiveConnectionDto[]>([]);
  let liveConnectionsTotal = $state(0);
  let connSearch = $state('');
  let connFilter = $state<'all' | 'zapret2' | 'direct' | 'block' | 'udp' | 'tcp'>('all');
  let connPaused = $state(false);
  let connLoading = $state(false);

  const filteredConnections = $derived.by(() => {
    const q = connSearch.trim().toLowerCase();
    return liveConnections.filter((c) => {
      if (connFilter === 'zapret2' && c.action !== 'zapret2') return false;
      if (connFilter === 'direct' && c.action !== 'direct') return false;
      if (connFilter === 'block' && c.action !== 'block') return false;
      if (connFilter === 'udp' && c.proto !== 'udp') return false;
      if (connFilter === 'tcp' && c.proto !== 'tcp') return false;
      if (!q) return true;
      return (
        (c.host?.toLowerCase().includes(q) ?? false) ||
        (c.process?.toLowerCase().includes(q) ?? false) ||
        c.dst_ip.toLowerCase().includes(q) ||
        String(c.dst_port).includes(q) ||
        (c.matched_rule_id?.toLowerCase().includes(q) ?? false)
      );
    });
  });

  // Auto-Tune & Latency Benchmark state
  let benchmarkResults = $state<BenchmarkSiteDto[]>([]);
  let benchmarkBusy = $state(false);
  let autoSelectBusy = $state(false);
  let autoSelectCandidates = $state<AutoSelectCandidateDto[]>([]);
  let autoSelectWinner = $state<string | null>(null);

  // .nexus Addons & Marketplace state
  let installedAddons = $state<InstalledAddonDto[]>([]);
  let addonsDir = $state('');
  let addonsWarnings = $state<string[]>([]);
  let addonsBusy = $state(false);
  let marketplaceRepoInput = $state('Haruxa/nexus-addons');
  let marketplaceItems = $state<MarketplaceAddonEntryDto[]>([]);
  let marketplaceLoading = $state(false);
  let marketplaceError = $state<string | null>(null);
  let addonUiTick = $state(0);

  function buildAddonHostState(): AddonHostState {
    return {
      connected,
      coreState,
      selectedEngine,
      presetId: nativeEngineStatus?.strategy.preset_id ?? 'balanced',
      fakeSni: nativeEngineStatus?.strategy.fake_sni ?? 'vkplay.ru',
      mode: currentMode,
      rulesCount: currentRules.length,
      activeFlows: nativeEngineStatus?.stats.active_flows ?? 0,
      services,
      stats: nativeEngineStatus?.stats ?? null,
      themeLight,
      themeAccent,
      lang,
    };
  }

  const addonRuntime = new AddonRuntime({
    getState: () => buildAddonHostState(),
    toast: (msg) => notify(msg),
    setTheme: ({ light, accent }) => {
      if (typeof light === 'boolean') setThemeMode(light);
      if (accent && VALID_ACCENTS.includes(accent as AccentId)) {
        setThemeAccent(accent as AccentId);
      }
    },
    togglePower: async () => {
      await togglePower();
    },
    setStrategy: async (presetId) => {
      await applyNativePreset(presetId);
    },
    setMaskSni: async (domain) => {
      await applyNativeMask(domain);
    },
    probeHealth: async () => {
      await runHealthProbe();
    },
    runBenchmark: async () => {
      if (!connected) return [];
      const resp = await makeClient().runHealthBenchmark();
      benchmarkResults = resp.results;
      return resp.results;
    },
    getConnections: async () => {
      if (!connected) return [];
      const resp = await makeClient().getEngineConnections();
      return resp.connections;
    },
    addRule: async (rule) => {
      return commitConfigChange((cfg) => {
        if (!cfg.rules.entries.some((r) => r.id === rule.id)) {
          cfg.rules.entries.push(rule);
        }
      }, `addon rule ${rule.id}`);
    },
    onUiChange: () => {
      addonUiTick += 1;
    },
  });

  const enabledAddonsCount = $derived(installedAddons.filter((a) => a.enabled).length);
  const topbarAddonButtons = $derived.by(() => {
    void addonUiTick;
    return addonRuntime.getButtons('topbar');
  });
  const homeAddonButtons = $derived.by(() => {
    void addonUiTick;
    return addonRuntime.getButtons('home');
  });
  const homeAddonWidgets = $derived.by(() => {
    void addonUiTick;
    return addonRuntime.getWidgets('home');
  });
  const rulesAddonButtons = $derived.by(() => {
    void addonUiTick;
    return addonRuntime.getButtons('rules');
  });
  const rulesAddonWidgets = $derived.by(() => {
    void addonUiTick;
    return addonRuntime.getWidgets('rules');
  });

  $effect(() => {
    const snap = buildAddonHostState();
    addonRuntime.notifyState(snap);
  });

  function applyAddonsSnapshot(snap: AddonsSnapshotDto) {
    installedAddons = snap.addons;
    addonsDir = snap.addons_dir;
    addonsWarnings = snap.warnings ?? [];
    if (snap.marketplace_repo) {
      marketplaceRepoInput = snap.marketplace_repo;
    }
    addonRuntime.syncAddons(snap.addons);
  }

  async function loadInstalledAddons() {
    const invoke = getTauriInvoke();
    if (!invoke) return;
    try {
      const snap = await invoke<AddonsSnapshotDto>('list_addons');
      applyAddonsSnapshot(snap);
    } catch (err) {
      pushLog('WARN', `Addons load: ${String(err)}`);
    }
  }

  async function toggleAddonEnabled(addon: InstalledAddonDto) {
    const invoke = getTauriInvoke();
    if (!invoke || addonsBusy) return;
    addonsBusy = true;
    try {
      const snap = await invoke<AddonsSnapshotDto>('set_addon_enabled', {
        id: addon.id,
        enabled: !addon.enabled,
      });
      applyAddonsSnapshot(snap);
    } catch (err) {
      notify(String(err));
    } finally {
      addonsBusy = false;
    }
  }

  async function removeInstalledAddon(id: string) {
    const invoke = getTauriInvoke();
    if (!invoke || addonsBusy) return;
    addonsBusy = true;
    try {
      const snap = await invoke<AddonsSnapshotDto>('delete_addon', { id });
      applyAddonsSnapshot(snap);
    } catch (err) {
      notify(String(err));
    } finally {
      addonsBusy = false;
    }
  }

  async function openAddonsFolder() {
    const invoke = getTauriInvoke();
    if (!invoke) {
      notify(addonsDir || '%LOCALAPPDATA%\\NexusCore\\addons');
      return;
    }
    try {
      await invoke<string>('open_addons_folder');
    } catch (err) {
      notify(String(err));
    }
  }

  async function loadMarketplaceCatalog() {
    const invoke = getTauriInvoke();
    if (!invoke) return;
    marketplaceLoading = true;
    marketplaceError = null;
    try {
      const cat = await invoke<MarketplaceCatalogDto>('fetch_addon_marketplace', {
        repo: marketplaceRepoInput.trim() || null,
      });
      marketplaceRepoInput = cat.repo;
      marketplaceItems = cat.items;
    } catch (err) {
      marketplaceError = String(err);
      marketplaceItems = [];
    } finally {
      marketplaceLoading = false;
    }
  }

  async function installFromMarketplace(item: MarketplaceAddonEntryDto) {
    const invoke = getTauriInvoke();
    if (!invoke || addonsBusy) return;
    addonsBusy = true;
    try {
      const snap = await invoke<AddonsSnapshotDto>('install_marketplace_addon', {
        repo: marketplaceRepoInput.trim() || null,
        file: item.file,
        sha256: item.sha256 ?? null,
      });
      applyAddonsSnapshot(snap);
      notify(`${item.name} (${s.addonsMarketInstalledTag})`);
    } catch (err) {
      notify(String(err));
    } finally {
      addonsBusy = false;
    }
  }

  // Live Health probe state
  let probingHealth = $state(false);

  // Hybrid Conflict Checker (F04-02)
  let hybridZapret2 = $state(true);
  let hybridMihomo = $state(true);
  let hybridMihomoTun = $state(false);
  let hybridProxyPort = $state(7890);
  let hybridVmVerified = $state(false);
  let hybridResult = $state<HybridValidationResultDto | null>(null);
  let hybridError = $state<string | null>(null);

  // Gaming Guard (F10-01)
  let gamingEnabled = $state(true);
  let gamingCidr = $state('198.51.100.0/24');
  let gamingPort = $state(27015);
  let gamingApp = $state('cs2.exe');
  let gamingPreview = $state<CompiledGamingGuardDto | null>(null);

  // Strategy Studio (F13-01)
  let studioBase = $state('general');
  let studioTarget = $state('general (ALT)');
  let studioDiffResult = $state<StrategyDiffDto | null>(null);
  let studioLuaSource = $state('function desync(ctx)\n  return VERDICT_PASS\nend');
  let studioLuaResult = $state<LuaValidationDto | null>(null);
  let studioLuaError = $state<string | null>(null);

  // Packet Lab (F14-01)
  let labReport = $state<ReplayReportDto | null>(null);

  // Local Network Memory (F03-01)
  let memoryRecords = $state<NetworkMemoryRecordDto[]>([]);

  // Radar Consent (F15-01)
  let radarConsent = $state<RadarConsentDto | null>(null);

  // Plugin Sandbox Policy (F16-01)
  let pluginPolicy = $state<PluginPolicyDto | null>(null);

  // Smart Strategy Generator state
  let customStrategies = $state<GeneratedStrategyDto[]>([]);
  let smartPack = $state<GeneratedStrategyDto[]>([]);
  let genMode = $state<'simple' | 'advanced'>('simple');
  let genShowRawArgs = $state(false);
  let genName = $state('Моя стратегия');
  let genPreset = $state<GeneratorPreset>('balanced');
  let genTls = $state<TlsDesyncMethod>('multisplit');
  let genQuic = $state<QuicDesyncMethod>('standard_fake');
  let genYoutubeWs = $state<YoutubeWsMode>('ws-disorder');
  let genYoutube = $state(true);
  let genDiscord = $state(true);
  let genGeneral = $state(true);
  let genGameFilter = $state(false);
  let genRepeats = $state(6);
  let genSplitPos = $state(1);
  let genSeqovl = $state(681);
  let genDomainsText = $state('');
  let genPreview = $state<GeneratedStrategyDto | null>(null);
  let genBusy = $state(false);

  let tourStep = $state(0);
  let toastMessage = $state('');
  let toastVisible = $state(false);

  let toastTimer: ReturnType<typeof setTimeout> | undefined;
  let pollTimer: ReturnType<typeof setInterval> | undefined;

  const navIndex = $derived(activeTab === 'home' ? 0 : activeTab === 'routing' ? 1 : 2);
  const isRunning = $derived(coreState === 'running' || coreState === 'degraded');
  const isTransitioning = $derived(
    pendingOp || coreState === 'starting' || coreState === 'stopping',
  );
  const currentMode = $derived<CoreMode>(configSnap?.config.mode ?? 'classic');
  const currentDns = $derived<DnsMode>(configSnap?.config.dns.mode ?? 'system');
  const currentRules = $derived<RuleEntryDto[]>(configSnap?.config.rules.entries ?? []);
  const defaultAction = $derived<RuleAction>(configSnap?.config.rules.default ?? 'direct');

  function pushLog(level: 'INFO' | 'WARN' | 'ERR', text: string) {
    const time = new Date().toLocaleTimeString('ru-RU', { hour12: false });
    logs = [{ time, level, text }, ...logs].slice(0, 60);
  }

  function notify(message: string) {
    toastMessage = message;
    toastVisible = true;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastVisible = false;
    }, 3200);
  }

  function makeClient(): NexusApiClient {
    return new NexusApiClient(apiBase, apiToken);
  }

  function modeTitle(mode: CoreMode): string {
    switch (mode) {
      case 'classic':
        return t.modeClassicTitle;
      case 'smart':
        return t.modeSmartTitle;
      case 'hybrid':
        return t.modeHybridTitle;
      case 'expert':
        return t.modeExpertTitle;
    }
  }

  function modeDesc(mode: CoreMode): string {
    switch (mode) {
      case 'classic':
        return t.modeClassicDesc;
      case 'smart':
        return t.modeSmartDesc;
      case 'hybrid':
        return t.modeHybridDesc;
      case 'expert':
        return t.modeExpertDesc;
    }
  }

  function dnsLabel(mode: DnsMode): string {
    switch (mode) {
      case 'system':
        return t.dnsSystem;
      case 'plain':
        return t.dnsPlain;
      case 'doh':
        return t.dnsDoh;
      case 'dot':
        return t.dnsDot;
    }
  }

  function dnsDesc(mode: DnsMode): string {
    switch (mode) {
      case 'system':
        return s.dnsSystemDesc;
      case 'plain':
        return s.dnsPlainDesc;
      case 'doh':
        return s.dnsDohDesc;
      case 'dot':
        return s.dnsDotDesc;
    }
  }

  function actionLabel(action: RuleAction): string {
    switch (action) {
      case 'zapret2':
        return t.actionZapret2;
      case 'mihomo':
        return t.actionMihomo;
      case 'direct':
        return t.actionDirect;
      case 'block':
        return t.actionBlock;
    }
  }

  function actionExplain(action: RuleAction): string {
    switch (action) {
      case 'zapret2':
        return t.actionZapret2Desc;
      case 'mihomo':
        return t.actionMihomoDesc;
      case 'direct':
        return t.actionDirectDesc;
      case 'block':
        return t.actionBlockDesc;
    }
  }

  async function refreshStatus() {
    if (!apiToken.trim()) {
      connected = false;
      coreState = 'disconnected';
      lastError = null;
      return;
    }
    try {
      const client = makeClient();
      const [status, cfg, tgws, eng] = await Promise.all([
        client.getStatus(),
        client.getConfig(),
        client.getTgWsStatus().catch(() => null),
        client.getEngineStatus().catch(() => null),
      ]);
      const wasDisconnected = !connected;
      connected = true;
      coreState = status.state;
      lastError = status.last_error;
      backends = status.backends;
      configSnap = cfg;
      if (eng) {
        nativeEngineStatus = eng;
        if (!customMaskSniInput && eng.strategy?.fake_sni) {
          customMaskSniInput = eng.strategy.fake_sni;
        }
        if (!enginePrefsRestored) {
          enginePrefsRestored = true;
          try {
            const savedPreset = localStorage.getItem(PRESET_STORAGE_KEY) ?? undefined;
            const savedMask = localStorage.getItem(MASK_SNI_STORAGE_KEY) ?? undefined;
            const needPreset = savedPreset && savedPreset !== (eng.strategy.preset_id ?? 'balanced');
            const needMask = savedMask && savedMask !== eng.strategy.fake_sni;
            if (needPreset || needMask) {
              const restored = await client.setEngineStrategy(
                needPreset ? savedPreset : undefined,
                needMask ? savedMask : undefined,
              );
              nativeEngineStatus = restored;
              customMaskSniInput = restored.strategy.fake_sni;
            }
          } catch {
            // ignore restore errors; keep core defaults
          }
        }
      }
      if (tgws) {
        tgwsStatus = tgws;
        if (!tgwsConfigSynced) {
          tgwsPortInput = String(tgws.port);
          tgwsTcpFallback = tgws.tcp_fallback;
          tgwsCfProxy = tgws.cf_proxy_enabled;
          tgwsCfDomainsInput = (tgws.cf_proxy_domains ?? []).join(', ');
          tgwsConfigSynced = true;
        }
      }
      if (status.active_profile) {
        activeProfileName = status.active_profile;
      }
      if (status.services.length > 0) {
        services = status.services;
        if (selectedService) {
          const updatedSvc = status.services.find(
            (s) => s.service_id === selectedService?.service_id,
          );
          if (updatedSvc) selectedService = updatedSvc;
        }
      }
      if (wasDisconnected) {
        pushLog('INFO', `Подключено к ядру (${apiBase}), ревизия #${cfg.revision}`);
        if (!autoSyncedOnce) {
          autoSyncedOnce = true;
          void loadOrAutoSyncFlowseal();
          void loadCustomStrategies();
        }
      }
    } catch (err) {
      connected = false;
      coreState = 'disconnected';
      lastError = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
    }
  }

  async function commitConfigChange(
    mutator: (draft: ConfigSnapshotDto['config']) => void,
    note: string,
  ) {
    if (!connected || !configSnap) {
      notify('Нет связи с локальным ядром');
      return false;
    }
    try {
      const draft = structuredClone($state.snapshot(configSnap.config));
      mutator(draft);
      const updated = await makeClient().putConfig(configSnap.revision, draft, note);
      configSnap = updated;
      pushLog('INFO', `Конфигурация сохранена (рев. #${updated.revision}): ${note}`);
      return true;
    } catch (err) {
      const msg = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
      pushLog('ERR', `Ошибка сохранения: ${msg}`);
      notify(msg);
      await refreshStatus();
      return false;
    }
  }

  async function loadConnections() {
    if (!connected) return;
    connLoading = true;
    try {
      const resp = await makeClient().getEngineConnections();
      liveConnections = resp.connections;
      liveConnectionsTotal = resp.total_flows;
    } catch {
      // ignore transient polling errors
    } finally {
      connLoading = false;
    }
  }

  async function clearConnectionsList() {
    if (!connected) return;
    try {
      await makeClient().clearEngineConnections();
      liveConnections = [];
      liveConnectionsTotal = 0;
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    }
  }

  async function runSiteBenchmark() {
    if (!connected || benchmarkBusy) return;
    benchmarkBusy = true;
    try {
      const resp = await makeClient().runHealthBenchmark();
      benchmarkResults = resp.results;
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      benchmarkBusy = false;
    }
  }

  async function runAutoSelectStrategy(forceAll = true) {
    if (!connected || autoSelectBusy) return;
    if (coreState !== 'running' || selectedEngine !== 'nexus_engine') {
      notify(s.autoTuneNeedRunning);
      return;
    }
    autoSelectBusy = true;
    try {
      const resp = await makeClient().autoSelectStrategy(forceAll);
      nativeEngineStatus = resp.engine;
      autoSelectCandidates = resp.candidates;
      autoSelectWinner = resp.selected_preset;
      try {
        localStorage.setItem(PRESET_STORAGE_KEY, resp.selected_preset);
      } catch {
        // ignore storage errors
      }
      notify(`${s.autoTuneApplied} ${nativePresetTitle(resp.selected_preset)}`);
      void runHealthProbe();
      if (activeSheet === 'autoTune') {
        void runSiteBenchmark();
      }
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      autoSelectBusy = false;
    }
  }

  async function selectMode(mode: CoreMode) {
    if (mode === 'hybrid') {
      hybridResult = null;
      hybridError = null;
      activeSheet = 'hybridChecker';
      void runHybridValidation();
      return;
    }
    const ok = await commitConfigChange(
      (cfg) => {
        cfg.mode = mode;
        cfg.adaptive.enabled = mode === 'smart';
      },
      `mode -> ${mode}`,
    );
    if (ok) {
      notify(modeTitle(mode));
      if (activeSheet === 'modeChoice') activeSheet = null;
      if (mode === 'smart' && coreState === 'running' && selectedEngine === 'nexus_engine') {
        void runAutoSelectStrategy(false);
      }
    }
  }

  async function runHealthProbe() {
    if (!connected) {
      notify('Нет связи с локальным API');
      return;
    }
    probingHealth = true;
    try {
      const resp = await makeClient().probeHealth();
      services = resp.services;
      if (selectedService) {
        const updated = resp.services.find((s) => s.service_id === selectedService?.service_id);
        if (updated) selectedService = updated;
      }
      const okCount = resp.services.filter((s) => s.state === 'healthy').length;
      pushLog('INFO', `TCP-проба доступности: ${okCount}/${resp.services.length} ответили`);
      notify(`Проба завершена: ${okCount}/${resp.services.length} доступны`);
    } catch (err) {
      const msg = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
      notify(msg);
    } finally {
      probingHealth = false;
    }
  }

  async function selectFlowsealProfile(name: string) {
    if (!connected) {
      notify('Нет связи с локальным API');
      return;
    }
    try {
      const resp = await makeClient().selectProfile(name);
      activeProfileName = resp.selected_profile;
      pushLog(
        'INFO',
        `Активирован профиль Flowseal '${resp.selected_profile}' (${resp.backend_status.trust})`,
      );
      notify(`Профиль '${resp.selected_profile}' привязан к Zapret2`);
      await refreshStatus();
      activeSheet = null;
    } catch (err) {
      const msg = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
      pushLog('ERR', `Ошибка выбора профиля: ${msg}`);
      notify(msg);
    }
  }

  async function runHybridValidation() {
    if (!connected) return;
    hybridResult = null;
    hybridError = null;
    try {
      hybridResult = await makeClient().validateHybrid({
        zapret2: {
          enabled: hybridZapret2,
          windivert_tcp_ports: [80, 443],
          windivert_udp_ports: [443],
        },
        mihomo: {
          enabled: hybridMihomo,
          tun_enabled: hybridMihomoTun,
          local_proxy_port: Number(hybridProxyPort) || null,
        },
        vm_verified: hybridVmVerified,
      });
    } catch (err) {
      hybridError = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
    }
  }

  async function runGamingGuardPreview() {
    if (!connected) return;
    try {
      const exclusions = [];
      if (gamingCidr.trim() || gamingPort) {
        exclusions.push({
          id: 'game-net',
          domain: null,
          ip_cidr: gamingCidr.trim() || null,
          port: Number(gamingPort) || null,
          protocol: 'udp',
          app: null,
        });
      }
      if (gamingApp.trim()) {
        exclusions.push({
          id: 'game-exe',
          domain: null,
          ip_cidr: null,
          port: null,
          protocol: null,
          app: gamingApp.trim(),
        });
      }
      gamingPreview = await makeClient().previewGamingGuard({
        enabled: gamingEnabled,
        exclusions,
      });
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function runStudioDiff() {
    if (!connected) return;
    try {
      studioDiffResult = await makeClient().studioDiff(studioBase, studioTarget);
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function runStudioLuaCheck() {
    if (!connected) return;
    studioLuaResult = null;
    studioLuaError = null;
    try {
      studioLuaResult = await makeClient().validateLua(studioLuaSource);
    } catch (err) {
      studioLuaError = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
    }
  }

  async function runPacketLabReplay() {
    if (!connected) return;
    try {
      labReport = await makeClient().runLabReplay();
      pushLog(
        'INFO',
        `Packet Lab replay '${labReport.scenario_name}': ${labReport.matched_expected}/${labReport.total_fixtures}`,
      );
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function loadNetworkMemory() {
    if (!connected) return;
    try {
      const resp = await makeClient().getNetworkMemory();
      memoryRecords = resp.records;
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function clearAllMemory() {
    if (!connected) return;
    try {
      const resp = await makeClient().clearNetworkMemory();
      memoryRecords = [];
      pushLog('INFO', `Локальная память сетей очищена (удалено: ${resp.deleted})`);
      notify(`Память сетей очищена (${resp.deleted})`);
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function loadRadarConsent() {
    if (!connected) return;
    try {
      radarConsent = await makeClient().getRadarConsent();
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function toggleRadarConsent() {
    if (!connected) return;
    const next = !(radarConsent?.opted_in ?? false);
    try {
      radarConsent = await makeClient().setRadarConsent(next);
      pushLog('INFO', next ? 'Radar consent: opt-in включён (локально)' : 'Radar consent: отозван');
      notify(next ? 'Согласие Radar сохранено (без отправки)' : 'Согласие Radar отозвано');
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function loadPluginPolicy() {
    if (!connected) return;
    try {
      pluginPolicy = await makeClient().getPluginPolicy();
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  function parseGenDomains(): string[] {
    return genDomainsText
      .split(/[,\s;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }

  function buildGeneratorSpec(): StrategyGeneratorSpecDto {
    return {
      name: genName.trim() || 'Моя стратегия',
      preset: genPreset,
      tls_method: genTls,
      quic_method: genQuic,
      youtube_ws: genYoutubeWs,
      include_youtube: genYoutube,
      include_discord: genDiscord,
      include_general: genGeneral,
      include_game_filter: genGameFilter,
      fake_repeats: Number(genRepeats) || 6,
      split_pos: Number(genSplitPos) || 1,
      seqovl: Number(genSeqovl) || 0,
      custom_domains: parseGenDomains(),
    };
  }

  function applyGeneratorPreset(preset: GeneratorPreset) {
    genPreset = preset;
    if (preset === 'balanced') {
      genName = 'Моя: Баланс';
      genTls = 'multisplit';
      genQuic = 'standard_fake';
      genYoutubeWs = 'ws-disorder';
      genRepeats = 6;
      genSplitPos = 1;
      genSeqovl = 681;
    } else if (preset === 'aggressive_tspu') {
      genName = 'Моя: Анти-ТСПУ';
      genTls = 'fake_seq_multisplit';
      genQuic = 'dual_fake_udplen';
      genYoutubeWs = 'ws-disorder2';
      genRepeats = 8;
      genSplitPos = 2;
      genSeqovl = 568;
    } else if (preset === 'sni_shield') {
      genName = 'Моя: SNI-Щит';
      genTls = 'host_fake_split';
      genQuic = 'standard_fake';
      genYoutubeWs = 'ws-fake';
      genRepeats = 6;
      genSplitPos = 1;
      genSeqovl = 681;
    } else if (preset === 'low_latency') {
      genName = 'Моя: Мин. пинг';
      genTls = 'multidisorder';
      genQuic = 'disabled';
      genYoutubeWs = 'ws-disorder';
      genRepeats = 4;
      genSplitPos = 1;
      genSeqovl = 0;
    }
    void previewGeneratedStrategy();
  }

  async function loadCustomStrategies() {
    if (!connected) return;
    try {
      const resp = await makeClient().getCustomStrategies();
      customStrategies = resp.strategies;
    } catch {
      // ignore if empty
    }
  }

  async function previewGeneratedStrategy() {
    if (!connected) return;
    try {
      genPreview = await makeClient().generateStrategy(buildGeneratorSpec());
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function runSmartPackGenerator() {
    if (!connected) return;
    genBusy = true;
    try {
      const resp = await makeClient().generateSmartPack(parseGenDomains(), genGameFilter);
      smartPack = resp.strategies;
      notify(`Сгенерировано ${resp.strategies.length} умных варианта`);
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    } finally {
      genBusy = false;
    }
  }

  async function saveAndApplyStrategy(spec: StrategyGeneratorSpecDto) {
    if (!connected) {
      notify('Нет связи с локальным API');
      return;
    }
    genBusy = true;
    try {
      const resp = await makeClient().saveCustomStrategy(spec, true);
      await loadCustomStrategies();
      if (resp.activated) {
        activeProfileName = resp.strategy.profile.name;
        notify(`Стратегия «${resp.strategy.profile.name}» сохранена и выбрана!`);
        await refreshStatus();
        activeSheet = null;
      } else {
        notify(
          resp.activation_note
            ? `Сохранено, но не активировано: ${resp.activation_note}`
            : `Стратегия «${resp.strategy.profile.name}» сохранена`,
        );
      }
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    } finally {
      genBusy = false;
    }
  }

  async function selectCustomStrategy(name: string) {
    if (!connected) return;
    try {
      const resp = await makeClient().activateCustomStrategy(name);
      activeProfileName = resp.selected_profile;
      notify(`Выбрана своя стратегия: ${resp.selected_profile}`);
      await refreshStatus();
      activeSheet = null;
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function removeCustomStrategy(name: string) {
    if (!connected) return;
    try {
      await makeClient().deleteCustomStrategy(name);
      await loadCustomStrategies();
      notify(`Стратегия «${name}» удалена`);
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function selectDns(mode: DnsMode) {
    const ok = await commitConfigChange(
      (cfg) => {
        cfg.dns.mode = mode;
        cfg.dns.modify_os_settings = false;
      },
      `dns -> ${mode}`,
    );
    if (ok) {
      notify(`DNS: ${dnsLabel(mode)}`);
      activeSheet = null;
    }
  }

  async function toggleAutoStart() {
    if (!configSnap) return;
    const next = !configSnap.config.startup.auto_start;
    const ok = await commitConfigChange(
      (cfg) => {
        cfg.startup.auto_start = next;
      },
      `auto_start -> ${next}`,
    );
    if (ok) {
      notify(next ? 'Автозапуск включён в конфиге' : 'Автозапуск отключён');
    }
  }

  function openNewRuleSheet(initialType: RuleMatchType = 'domain') {
    editingRuleIndex = null;
    ruleMatchType = initialType;
    ruleDomain = '';
    ruleDomainExact = '';
    ruleDomainKeyword = '';
    ruleIpCidr = '';
    ruleApp = '';
    rulePort = '';
    ruleProtocol = 'udp';
    ruleGeosite = 'youtube';
    ruleGeoip = 'lan';
    ruleAction = 'zapret2';
    activeSheet = 'ruleEditor';
  }

  async function cycleDefaultRuleAction() {
    const order: RuleAction[] = ['direct', 'zapret2', 'block'];
    const idx = order.indexOf(defaultAction);
    const next = order[(idx + 1) % order.length];
    const ok = await commitConfigChange(
      (cfg) => {
        cfg.rules.default = next;
      },
      `rules.default -> ${next}`,
    );
    if (ok) {
      notify(`MATCH: ${actionLabel(next)}`);
    }
  }

  async function copyCurrentRulesAsYaml() {
    const mapAction = (a: RuleAction) =>
      a === 'direct' ? 'DIRECT' : a === 'block' ? 'REJECT' : 'PROXY';
    const lines = ['rules:'];
    for (const r of currentRules) {
      const kind = ruleKindTag(r);
      const val =
        r.app ??
        r.domain_exact ??
        r.domain_keyword ??
        r.geosite ??
        r.geoip ??
        r.domain ??
        r.ip_cidr ??
        r.protocol?.toUpperCase() ??
        (r.port ? String(r.port) : '');
      if (val) {
        lines.push(`  - ${kind},${val},${mapAction(r.action)}`);
      }
    }
    lines.push(`  - MATCH,${mapAction(defaultAction)}`);
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      notify(t.clashExportCopied);
    } catch {
      clashYamlText = lines.join('\n');
    }
  }

  function openRuleFromConnection(conn: ActiveConnectionDto) {
    editingRuleIndex = null;
    ruleDomain = '';
    ruleDomainExact = '';
    ruleDomainKeyword = '';
    ruleIpCidr = '';
    ruleApp = '';
    rulePort = '';
    ruleProtocol = conn.proto === 'udp' ? 'udp' : 'tcp';
    ruleGeosite = 'youtube';
    ruleGeoip = 'lan';
    if (conn.host) {
      ruleMatchType = 'domain';
      ruleDomain = conn.host;
    } else if (conn.process) {
      ruleMatchType = 'app';
      ruleApp = conn.process;
    } else {
      ruleMatchType = 'ip_cidr';
      ruleIpCidr = conn.dst_ip.includes(':') ? `${conn.dst_ip}/128` : `${conn.dst_ip}/32`;
      rulePort = String(conn.dst_port);
    }
    ruleAction = conn.action === 'zapret2' ? 'direct' : 'zapret2';
    activeSheet = 'ruleEditor';
  }

  function openEditRuleSheet(index: number) {
    const rule = currentRules[index];
    if (!rule) return;
    editingRuleIndex = index;
    ruleDomain = rule.domain ?? '';
    ruleDomainExact = rule.domain_exact ?? '';
    ruleDomainKeyword = rule.domain_keyword ?? '';
    ruleIpCidr = rule.ip_cidr ?? '';
    ruleApp = rule.app ?? '';
    rulePort = rule.port ? String(rule.port) : '';
    ruleProtocol = rule.protocol === 'tcp' ? 'tcp' : 'udp';
    ruleGeosite = rule.geosite ?? 'youtube';
    ruleGeoip = rule.geoip ?? 'lan';
    ruleMatchType = rule.app
      ? 'app'
      : rule.domain_exact
        ? 'domain_exact'
        : rule.domain_keyword
          ? 'domain_keyword'
          : rule.geosite
            ? 'geosite'
            : rule.geoip
              ? 'geoip'
              : rule.ip_cidr
                ? 'ip_cidr'
                : rule.domain
                  ? 'domain'
                  : rule.protocol
                    ? 'protocol'
                    : 'port';
    ruleAction = rule.action === 'mihomo' ? 'zapret2' : rule.action;
    activeSheet = 'ruleEditor';
  }

  async function saveRule() {
    const dom = ruleMatchType === 'domain' ? ruleDomain.trim() : '';
    const domExact = ruleMatchType === 'domain_exact' ? ruleDomainExact.trim() : '';
    const domKw = ruleMatchType === 'domain_keyword' ? ruleDomainKeyword.trim() : '';
    const cidr = ruleMatchType === 'ip_cidr' ? ruleIpCidr.trim() : '';
    const appName = ruleMatchType === 'app' ? ruleApp.trim() : '';
    const geositeVal = ruleMatchType === 'geosite' ? ruleGeosite.trim() : '';
    const geoipVal = ruleMatchType === 'geoip' ? ruleGeoip.trim() : '';
    const protoVal = ruleMatchType === 'protocol' ? ruleProtocol : null;
    const portNum = rulePort.trim() ? Number(rulePort.trim()) : null;
    if (!dom && !domExact && !domKw && !cidr && !appName && !geositeVal && !geoipVal && !protoVal && !portNum) {
      notify(s.ruleNeedTarget);
      return;
    }
    if (portNum !== null && (!Number.isInteger(portNum) || portNum < 1 || portNum > 65535)) {
      notify(s.ruleBadPort);
      return;
    }

    const entry: RuleEntryDto = {
      id:
        editingRuleIndex !== null && currentRules[editingRuleIndex]
          ? currentRules[editingRuleIndex].id
          : `rule-${Date.now().toString(36)}`,
      action: ruleAction,
      domain: dom || null,
      domain_exact: domExact || null,
      domain_keyword: domKw || null,
      ip_cidr: cidr || null,
      port: portNum,
      protocol: protoVal,
      app: appName || null,
      geosite: geositeVal || null,
      geoip: geoipVal || null,
    };

    const ok = await commitConfigChange(
      (cfg) => {
        if (editingRuleIndex === null) {
          cfg.rules.entries.push(entry);
        } else {
          cfg.rules.entries[editingRuleIndex] = entry;
        }
      },
      editingRuleIndex === null
        ? `add rule ${appName || dom || domExact || domKw || geositeVal || geoipVal || cidr || protoVal || portNum}`
        : `edit rule ${entry.id}`,
    );
    if (ok) {
      notify(s.ruleSaved);
      activeSheet = null;
    }
  }

  function ruleKindTag(rule: RuleEntryDto): string {
    if (rule.app) return 'PROCESS-NAME';
    if (rule.domain_exact) return 'DOMAIN';
    if (rule.domain_keyword) return 'DOMAIN-KEYWORD';
    if (rule.geosite) return 'GEOSITE';
    if (rule.geoip) return 'GEOIP';
    if (rule.domain) return 'DOMAIN-SUFFIX';
    if (rule.ip_cidr) return 'IP-CIDR';
    if (rule.protocol) return 'NETWORK';
    if (rule.port) return 'DST-PORT';
    return 'RULE';
  }

  function ruleTargetText(rule: RuleEntryDto): string {
    return (
      rule.app ??
      rule.domain_exact ??
      rule.domain_keyword ??
      rule.geosite ??
      rule.geoip ??
      rule.domain ??
      rule.ip_cidr ??
      rule.protocol?.toUpperCase() ??
      (rule.port ? `:${rule.port}` : rule.id)
    );
  }

  async function deleteRule() {
    if (editingRuleIndex === null) return;
    const idx = editingRuleIndex;
    const ok = await commitConfigChange(
      (cfg) => {
        cfg.rules.entries.splice(idx, 1);
      },
      `delete rule #${idx}`,
    );
    if (ok) {
      notify(s.ruleDeleted);
      activeSheet = null;
    }
  }

  async function loadOrAutoSyncFlowseal() {
    if (!connected) return;
    // Independent Nexus. Native Engine: ensure official WinDivert 2.2.2 driver is present (zero Flowseal needed).
    if (nativeEngineStatus && !nativeEngineStatus.available) {
      await syncNativeWinDivert(true);
    }
    // Load optional Flowseal 2.0.0 profiles ONLY if already staged on disk (never force-download).
    try {
      const existing = await makeClient().getProfiles();
      flowsealDir = existing.root_dir;
      if (existing.synced && existing.profiles.length > 0) {
        importedProfiles = existing.profiles;
        binaryChecks = existing.binary_checks;
        if (!activeProfileName) {
          activeProfileName = existing.profiles[0].name;
        }
      }
    } catch {
      // Optional Flowseal not installed — Nexus. Native Engine runs independently
    }
  }

  async function syncFlowsealFromGithub(silent = false) {
    if (!connected) {
      if (!silent) notify('Нет связи с ядром');
      return;
    }
    importingProfiles = true;
    if (!silent) notify('Скачивание Flowseal 2.0.0 с GitHub и проверка SHA256…');
    pushLog('INFO', 'Скачивание официального архива Flowseal 2.0.0 с GitHub (SHA256-проверка)…');
    try {
      const resp = await makeClient().syncFlowseal();
      flowsealDir = resp.root_dir;
      importedProfiles = resp.profiles;
      binaryChecks = resp.binary_checks;
      if (resp.profiles.length > 0) {
        activeProfileName = resp.profiles[0].name;
      }
      const verifiedBins = resp.binary_checks.filter((b) => b.matched).length;
      pushLog(
        'INFO',
        `Flowseal ${resp.release_tag} синхронизирован: ${resp.imported_count} стратегий, SHA256 бинарников ${verifiedBins}/${resp.binary_checks.length}`,
      );
      notify(`Готово! Загружено стратегий Flowseal 2.0.0: ${resp.imported_count}`);
      await refreshStatus();
    } catch (err) {
      const msg = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
      pushLog('ERR', `Ошибка загрузки Flowseal 2.0.0: ${msg}`);
      if (!silent) notify(msg);
    } finally {
      importingProfiles = false;
    }
  }

  async function importFlowsealProfiles() {
    if (!connected) {
      notify('Нет связи с ядром');
      return;
    }
    importingProfiles = true;
    try {
      const resp = await makeClient().importProfiles(flowsealDir);
      importedProfiles = resp.profiles;
      if (resp.profiles.length > 0 && !activeProfileName) {
        activeProfileName = resp.profiles[0].name;
      }
      pushLog(
        'INFO',
        `Статический импорт Flowseal: найдено ${resp.imported_count}, отклонено ${resp.rejected.length}`,
      );
      notify(`Импортировано профилей: ${resp.imported_count}`);
    } catch (err) {
      const msg = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
      pushLog('ERR', `Ошибка импорта Flowseal: ${msg}`);
      notify(msg);
    } finally {
      importingProfiles = false;
    }
  }

  async function togglePower() {
    if (isTransitioning) return;
    if (!connected) {
      notify('Нет связи с локальным API ядра');
      return;
    }
    pendingOp = true;
    try {
      const client = makeClient();
      if (isRunning) {
        coreState = 'stopping';
        await client.stopCore();
        pushLog('INFO', 'Ядро остановлено');
        if (tgwsAutoWithCore && tgwsStatus?.running) {
          try {
            tgwsStatus = await client.stopTgWs();
            pushLog('INFO', 'TG WS Proxy остановлен');
          } catch {
            // ignore secondary stop error
          }
        }
      } else {
        coreState = 'starting';
        await client.startCore(selectedEngine);
        pushLog('INFO', `Engine started: ${selectedEngine}`);
        if (tgwsAutoWithCore && !tgwsStatus?.running) {
          try {
            tgwsStatus = await client.startTgWs({});
            pushLog('INFO', `TG WS Proxy запущен на ${tgwsStatus.listen_addr}`);
          } catch (tgErr) {
            const tgMsg = tgErr instanceof NexusApiError ? tgErr.message : String(tgErr);
            pushLog('WARN', `TG WS Proxy не запустился автоматически: ${tgMsg}`);
          }
        }
      }
      await refreshStatus();
    } catch (err) {
      const msg = err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err);
      lastError = msg;
      pushLog('WARN', msg);
      notify(msg);
      await refreshStatus();
    } finally {
      pendingOp = false;
    }
  }

  async function executeDoctor() {
    if (!connected) {
      notify('Диагностика недоступна: нет связи с API');
      return;
    }
    doctorLoading = true;
    try {
      doctorReport = await makeClient().runDoctor();
      pushLog('INFO', `Doctor выполнен: проверок ${doctorReport.items.length}`);
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    } finally {
      doctorLoading = false;
    }
  }

  async function loadSnapshots() {
    if (!connected) return;
    try {
      const resp = await makeClient().getSnapshots();
      snapshots = resp.snapshots;
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function createManualSnapshot() {
    if (!connected) return;
    try {
      const created = await makeClient().createSnapshot('Ручной снимок');
      configSnap = created;
      pushLog('INFO', `Создан снимок Time Machine (рев. #${created.revision})`);
      notify(`Снимок #${created.revision} создан`);
      await loadSnapshots();
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function restoreSnapshotById(id: number) {
    if (!connected) return;
    try {
      const res = await makeClient().restoreSnapshot(id);
      pushLog('INFO', `Откат Time Machine -> ревизия #${res.revision}`);
      notify(`Восстановлена ревизия #${res.revision}`);
      await loadSnapshots();
      await refreshStatus();
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function runRuleExplain() {
    if (!connected) {
      notify('Нет связи с локальным API');
      return;
    }
    try {
      explainResult = await makeClient().explainRule({
        domain: explainDomain.trim() || undefined,
        app: explainApp.trim() || undefined,
        port: Number(explainPort) || undefined,
        protocol: 'tcp',
      });
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function loadBackendLogs() {
    if (!connected) return;
    try {
      const resp = await makeClient().getLogs();
      backendAppLogs = resp.app_logs;
      backendStdout = resp.backend_stdout;
      backendStderr = resp.backend_stderr;
      logFilePath = resp.log_file_path;
    } catch {
      // ignore transient poll errors
    }
  }

  async function clearAllLogs() {
    logs = [];
    if (!connected) return;
    try {
      await makeClient().clearLogs();
      await loadBackendLogs();
      notify('Логи очищены');
    } catch (err) {
      notify(err instanceof NexusApiError ? `${err.code}: ${err.message}` : String(err));
    }
  }

  async function copyLogsToClipboard() {
    const lines: string[] = [];
    lines.push('=== Nexus Core App Logs ===');
    for (const item of backendAppLogs) {
      const t = new Date(item.timestamp_unix_ms).toLocaleTimeString('ru-RU', { hour12: false });
      lines.push(`[${t}] [${item.level}] [${item.source}] ${item.message}`);
    }
    if (backendStdout.length > 0) {
      lines.push('', '=== Zapret2 (winws2.exe) stdout ===', ...backendStdout);
    }
    if (backendStderr.length > 0) {
      lines.push('', '=== Zapret2 (winws2.exe) stderr ===', ...backendStderr);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      notify('Логи скопированы в буфер обмена');
    } catch {
      notify('Не удалось скопировать в буфер');
    }
  }

  const combinedLogs = $derived.by(() => {
    type UnifiedLog = { key: string; time: string; level: string; source: string; text: string };
    const out: UnifiedLog[] = [];

    for (const entry of [...backendAppLogs].reverse()) {
      const t = new Date(entry.timestamp_unix_ms).toLocaleTimeString('ru-RU', { hour12: false });
      out.push({
        key: `api-${entry.id}`,
        time: t,
        level: entry.level,
        source: entry.source,
        text: entry.message,
      });
    }
    backendStderr.forEach((line, i) => {
      out.unshift({
        key: `stderr-${i}`,
        time: 'winws2',
        level: 'ERR',
        source: 'zapret2',
        text: line,
      });
    });
    backendStdout.forEach((line, i) => {
      out.unshift({
        key: `stdout-${i}`,
        time: 'winws2',
        level: 'INFO',
        source: 'zapret2',
        text: line,
      });
    });

    if (out.length === 0) {
      for (let i = 0; i < logs.length; i++) {
        out.push({
          key: `ui-${i}`,
          time: logs[i].time,
          level: logs[i].level,
          source: 'ui',
          text: logs[i].text,
        });
      }
    }

    return out.filter((row) => {
      if (logFilter === 'all') return true;
      if (logFilter === 'err') return row.level === 'ERR' || row.level === 'WARN';
      if (logFilter === 'zapret2') return row.source === 'zapret2';
      if (logFilter === 'tgws') return row.source === 'tgws';
      return row.source !== 'zapret2' && row.source !== 'tgws';
    });
  });

  function formatBytes(n: number): string {
    const [b, kb, mb, gb] = s.byteUnits;
    if (n < 1024) return `${n} ${b}`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} ${kb}`;
    if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} ${mb}`;
    return `${(n / (1024 * 1024 * 1024)).toFixed(2)} ${gb}`;
  }

  function parseTgWsCfDomains(): string[] {
    return tgwsCfDomainsInput
      .split(/[\s,;]+/)
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  async function loadTgWsStatus(forceSyncInputs = false) {
    if (!connected) return;
    try {
      const st = await makeClient().getTgWsStatus();
      tgwsStatus = st;
      if (!tgwsConfigSynced || forceSyncInputs) {
        tgwsPortInput = String(st.port);
        tgwsTcpFallback = st.tcp_fallback;
        tgwsCfProxy = st.cf_proxy_enabled;
        tgwsCfDomainsInput = (st.cf_proxy_domains ?? []).join(', ');
        tgwsConfigSynced = true;
      }
    } catch {
      // ignore transient poll errors
    }
  }

  async function toggleTgWs() {
    if (!connected || tgwsBusy) {
      if (!connected) notify('Нет связи с локальным ядром');
      return;
    }
    tgwsBusy = true;
    try {
      if (tgwsStatus?.running) {
        tgwsStatus = await makeClient().stopTgWs();
        notify('TG WS Proxy остановлен');
      } else {
        const parsedPort = Number.parseInt(tgwsPortInput.trim(), 10);
        if (!Number.isFinite(parsedPort) || parsedPort < 1024 || parsedPort > 65535) {
          notify('Укажите порт от 1024 до 65535');
          return;
        }
        tgwsStatus = await makeClient().startTgWs({
          port: parsedPort,
          tcp_fallback: tgwsTcpFallback,
          cf_proxy_enabled: tgwsCfProxy,
          cf_proxy_domains: parseTgWsCfDomains(),
        });
        tgwsPortInput = String(tgwsStatus.port);
        tgwsCfProxy = tgwsStatus.cf_proxy_enabled;
        tgwsCfDomainsInput = (tgwsStatus.cf_proxy_domains ?? []).join(', ');
        notify(`TG WS Proxy запущен на 127.0.0.1:${tgwsStatus.port}`);
      }
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      tgwsBusy = false;
    }
  }

  async function applyTgWsSettings() {
    if (!connected || tgwsBusy) return;
    const parsedPort = Number.parseInt(tgwsPortInput.trim(), 10);
    if (!Number.isFinite(parsedPort) || parsedPort < 1024 || parsedPort > 65535) {
      notify('Укажите порт от 1024 до 65535');
      return;
    }
    tgwsBusy = true;
    try {
      tgwsStatus = await makeClient().startTgWs({
        port: parsedPort,
        tcp_fallback: tgwsTcpFallback,
        cf_proxy_enabled: tgwsCfProxy,
        cf_proxy_domains: parseTgWsCfDomains(),
      });
      tgwsPortInput = String(tgwsStatus.port);
      tgwsCfProxy = tgwsStatus.cf_proxy_enabled;
      tgwsCfDomainsInput = (tgwsStatus.cf_proxy_domains ?? []).join(', ');
      notify(`TG WS Proxy применён на порту ${tgwsStatus.port}`);
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      tgwsBusy = false;
    }
  }

  async function regenerateTgWsSecret() {
    if (!connected || tgwsBusy) return;
    tgwsBusy = true;
    try {
      tgwsStatus = await makeClient().regenerateTgWsSecret();
      notify('Секрет обновлён — переподключите ссылку в Telegram');
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      tgwsBusy = false;
    }
  }

  async function copyTgProxyLink() {
    if (!tgwsStatus?.tg_link) return;
    try {
      await navigator.clipboard.writeText(tgwsStatus.tg_link);
      notify('Ссылка tg://proxy скопирована');
    } catch {
      notify('Не удалось скопировать в буфер обмена');
    }
  }

  async function openTgProxyInTelegram() {
    if (!tgwsStatus?.tg_link) return;
    if (!tgwsStatus.running) {
      await toggleTgWs();
      if (!tgwsStatus?.running) return;
    }
    const invoke = getTauriInvoke();
    if (invoke) {
      try {
        await invoke('open_tg_proxy_link', { url: tgwsStatus.tg_link });
        notify('Открыт запрос прокси в Telegram');
        return;
      } catch (err) {
        notify(`Не удалось открыть Telegram: ${String(err)}`);
      }
    }
    await copyTgProxyLink();
  }

  function openClashImportSheet() {
    clashReport = null;
    activeSheet = 'clashImport';
  }

  async function readClashFile(file: File) {
    if (file.size > 512 * 1024) {
      notify('Файл слишком большой (максимум 512 КБ)');
      return;
    }
    const text = await file.text();
    clashFileName = file.name;
    clashYamlText = text;
    clashReport = null;
    if (activeSheet !== 'clashImport') {
      activeSheet = 'clashImport';
    }
    await runClashYamlImport(false);
  }

  function handleClashFileInput(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      void readClashFile(file);
    }
    input.value = '';
  }

  function handleClashDrop(e: DragEvent) {
    e.preventDefault();
    clashDragOver = false;
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      void readClashFile(file);
    }
  }

  async function runClashYamlImport(apply: boolean) {
    if (!connected) {
      notify('Нет связи с локальным ядром');
      return;
    }
    if (!clashYamlText.trim()) {
      notify('Вставьте YAML или перетащите .yaml файл');
      return;
    }
    clashBusy = true;
    try {
      const resp = await makeClient().importClashYaml({
        yaml: clashYamlText,
        proxy_action: clashProxyAction,
        include_process_rules: clashProxyAction === 'mihomo' || selectedEngine === 'nexus_engine',
        mode: clashImportMode,
        apply_dns: clashApplyDns,
        apply,
      });
      clashReport = resp.report;
      if (resp.applied && resp.config_snapshot) {
        configSnap = resp.config_snapshot;
        notify(`Импортировано ${resp.report.converted_count} правил (ревизия #${resp.revision})`);
        activeSheet = null;
      } else if (!apply) {
        notify(`Разобрано правил: ${resp.report.converted_count}`);
      }
    } catch (err) {
      notify(err instanceof NexusApiError ? err.message : String(err));
    } finally {
      clashBusy = false;
    }
  }

  function applyThemeDom(light: boolean, accent: AccentId) {
    document.body.classList.toggle('light', light);
    if (accent === 'sakura') {
      delete document.documentElement.dataset.accent;
    } else {
      document.documentElement.dataset.accent = accent;
    }
  }

  function setThemeMode(light: boolean) {
    themeLight = light;
    applyThemeDom(themeLight, themeAccent);
    try {
      localStorage.setItem(THEME_MODE_STORAGE_KEY, light ? 'light' : 'dark');
    } catch {
      // ignore storage errors
    }
  }

  function setThemeAccent(accent: AccentId) {
    themeAccent = accent;
    applyThemeDom(themeLight, themeAccent);
    try {
      localStorage.setItem(THEME_ACCENT_STORAGE_KEY, accent);
    } catch {
      // ignore storage errors
    }
  }

  function toggleReducedMotion() {
    reducedMotion = !reducedMotion;
    document.body.classList.toggle('reduced-motion', reducedMotion);
    try {
      localStorage.setItem(REDUCED_MOTION_STORAGE_KEY, reducedMotion ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }

  function startTour() {
    tourStep = 0;
    activeSheet = 'tour';
  }

  function switchTab(next: TabId) {
    const nextIdx = next === 'home' ? 0 : next === 'routing' ? 1 : 2;
    slideDir = nextIdx >= prevTabIndex ? '14px' : '-14px';
    prevTabIndex = nextIdx;
    activeTab = next;
    if (mainScrollEl) mainScrollEl.scrollTop = 0;
  }

  $effect(() => {
    void activeSheet;
    sheetScrolled = false;
    if (sheetScrollEl) sheetScrollEl.scrollTop = 0;
  });

  function handlePointerDown(e: PointerEvent) {
    if (reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = e.target as HTMLElement | null;
    const btn = target?.closest('button');
    if (!btn || btn.disabled || btn.classList.contains('power')) return;
    const r = btn.getBoundingClientRect();
    const span = document.createElement('span');
    span.className = 'ripple';
    span.style.setProperty('--rx', `${e.clientX - r.left}px`);
    span.style.setProperty('--ry', `${e.clientY - r.top}px`);
    span.style.setProperty('--rsize', `${Math.hypot(r.width, r.height) * 2}px`);
    btn.append(span);
    setTimeout(() => span.remove(), 650);
  }

  function finishTour() {
    try {
      localStorage.setItem(TOUR_STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
    activeSheet = null;
  }

  function handleVisibilityChange() {
    document.body.classList.toggle('window-hidden', document.visibilityState === 'hidden');
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && activeSheet !== null) {
      activeSheet = null;
    }
  }

  interface TauriGlobal {
    core?: {
      invoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T>;
    };
  }

  function getTauriInvoke(): (<T>(cmd: string, args?: Record<string, unknown>) => Promise<T>) | null {
    const tauri = (window as unknown as { __TAURI__?: TauriGlobal }).__TAURI__;
    return tauri?.core?.invoke ?? null;
  }

  async function bootstrapFromTauri() {
    const invoke = getTauriInvoke();
    if (!invoke) return;
    tauriAvailable = true;
    try {
      const boot = await invoke<{
        api_base: string;
        token: string;
        core_error?: string | null;
        core_installed?: boolean;
        core_binary?: string | null;
        core_repo?: string;
        core_tag?: string | null;
        core_sha256?: string | null;
      }>('get_api_bootstrap');
      apiBase = boot.api_base;
      apiToken = boot.token;
      coreInstalled = Boolean(boot.core_installed);
      coreBinaryPath = boot.core_binary ?? null;
      if (boot.core_repo) coreRepoInput = boot.core_repo;
      coreInstalledTag = boot.core_tag ?? null;
      coreInstalledSha256 = boot.core_sha256 ?? null;
      if (boot.core_error) {
        lastError = boot.core_error;
        pushLog('ERR', boot.core_error);
      }
    } catch {
      // ignore outside Tauri
    }
  }

  async function downloadCoreFromGithub() {
    const invoke = getTauriInvoke();
    if (!invoke) {
      notify('Автозагрузка ядра работает внутри приложения Nexus.exe');
      return;
    }
    if (coreDownloading) return;
    coreDownloading = true;
    try {
      const boot = await invoke<{
        api_base: string;
        token: string;
        core_error?: string | null;
        core_installed?: boolean;
        core_binary?: string | null;
        core_repo?: string;
        core_tag?: string | null;
        core_sha256?: string | null;
      }>('download_and_start_core', {
        repo: coreRepoInput.trim() || null,
        tag: coreTagInput.trim() || null,
      });
      apiBase = boot.api_base;
      apiToken = boot.token;
      coreInstalled = Boolean(boot.core_installed);
      coreBinaryPath = boot.core_binary ?? null;
      if (boot.core_repo) coreRepoInput = boot.core_repo;
      coreInstalledTag = boot.core_tag ?? null;
      coreInstalledSha256 = boot.core_sha256 ?? null;
      lastError = boot.core_error ?? null;
      await refreshStatus();
      notify(`Ядро nexus-core (${coreInstalledTag ?? 'latest'}) проверено по SHA256 и запущено`);
      if (activeSheet === 'coreUpdate') activeSheet = null;
    } catch (err) {
      const msg = String(err);
      lastError = msg;
      pushLog('ERR', `Ошибка загрузки ядра: ${msg}`);
      notify(msg);
    } finally {
      coreDownloading = false;
    }
  }

  function handleTitlebarMouseDown(e: MouseEvent) {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, input, select, a')) return;
    const invoke = getTauriInvoke();
    if (invoke) {
      void invoke('window_start_dragging');
    }
  }

  function minimizeWindow() {
    const invoke = getTauriInvoke();
    if (invoke) {
      void invoke('window_minimize');
    }
  }

  function closeWindow() {
    const invoke = getTauriInvoke();
    if (invoke) {
      void invoke('window_close');
    }
  }

  onMount(() => {
    document.documentElement.lang = lang;
    applyThemeDom(themeLight, themeAccent);
    document.body.classList.toggle('reduced-motion', reducedMotion);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('keydown', handleKeydown);
    document.addEventListener('pointerdown', handlePointerDown);
    try {
      if (!localStorage.getItem(TOUR_STORAGE_KEY)) {
        tourStep = 0;
        activeSheet = 'tour';
      }
    } catch {
      // ignore storage access errors
    }
    void bootstrapFromTauri().then(() => {
      void refreshStatus();
      void loadInstalledAddons();
    });
    pollTimer = setInterval(() => {
      if (document.visibilityState === 'visible' && apiToken.trim()) {
        void refreshStatus();
        if (activeSheet === 'log') {
          void loadBackendLogs();
        }
        if (activeSheet === 'connections' && !connPaused) {
          void loadConnections();
        }
      }
    }, 2500);
  });

  onDestroy(() => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    document.removeEventListener('keydown', handleKeydown);
    document.removeEventListener('pointerdown', handlePointerDown);
    if (toastTimer) clearTimeout(toastTimer);
    if (pollTimer) clearInterval(pollTimer);
    addonRuntime.disposeAll();
  });
</script>

<div class="shell">
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <header class="top" onmousedown={handleTitlebarMouseDown}>
    <div class="brand">
      <span class="brand-word">Nexus<span class="brand-dot">.</span></span>
      <span class="version">0.1</span>
    </div>
    <div class="spacer"></div>
    <div class="top-actions">
      {#each topbarAddonButtons as btn (`${btn.addonId}:${btn.id}`)}
        <button
          aria-label={btn.subtitle ?? btn.label}
          title={btn.subtitle ?? btn.label}
          class="iconbtn addon-top-btn"
          type="button"
          onclick={() => void btn.onClick()}
        >
          <span>{btn.label}</span>
        </button>
      {/each}
      <button
        aria-label={t.themeBtnTitle}
        title={t.themeBtnTitle}
        class="iconbtn theme-btn"
        type="button"
        onclick={() => (activeSheet = 'theme')}
      >
        <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3a9 9 0 0 0 0 18h1.5a2.5 2.5 0 0 0 0-5H12a2 2 0 0 1 0-4h4.5A4.5 4.5 0 0 0 21 7.5 9 9 0 0 0 12 3Z" />
          <circle cx="7.5" cy="10.5" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="10.5" cy="7.2" r="1.1" fill="currentColor" stroke="none" />
          <circle cx="15" cy="7.5" r="1.1" fill="currentColor" stroke="none" />
        </svg>
        <span class="theme-dot" aria-hidden="true"></span>
      </button>
      <div class="win-group" role="group" aria-label="Window controls">
        <button aria-label={t.windowMin} title={t.windowMin} class="iconbtn win-min" type="button" onclick={minimizeWindow}>
          <svg class="ico" viewBox="0 0 24 24"><path d="M6 12h12" /></svg>
        </button>
        <button aria-label={t.windowClose} title={t.windowClose} class="iconbtn win-close" type="button" onclick={closeWindow}>
          <svg class="ico" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></svg>
        </button>
      </div>
    </div>
  </header>

  <main id="mainScroll" bind:this={mainScrollEl} style={`--slide:${slideDir}`}>
    {#key activeTab}
      {#if activeTab === 'home'}
        <section class="page active" aria-label={t.navHome}>
          <div class="hero" class:off={!isRunning}>
            <button
              type="button"
              role="switch"
              aria-checked={isRunning}
              aria-busy={isTransitioning}
              aria-label={t.powerAria}
              class="power"
              class:on={isRunning}
              class:busy={isTransitioning}
              disabled={isTransitioning}
              onclick={togglePower}
            >
              <svg aria-hidden="true" class="orbit" viewBox="0 0 160 160">
                <circle class="orbit-track" cx="80" cy="80" r="72" />
                <circle class="orbit-segment" cx="80" cy="80" r="64" stroke-dasharray="87 13.53" />
              </svg>
              <span class="blob"></span>
              <span class="power-glyph">
                <svg aria-hidden="true" fill="none" viewBox="0 0 48 48">
                  <path
                    d="M24 8v16M14 14a15 15 0 1 0 20 0"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-width="3.8"
                  />
                </svg>
              </span>
            </button>

            <div aria-live="polite" class="status-title">
              {formatCoreStateTitle(coreState, lang)}
            </div>
            <div class="status-line">
              <span>{formatCoreStateSub(coreState, lastError, lang)}</span>
            </div>
          </div>

          {#if tauriAvailable && !connected && !coreInstalled}
            <button
              class="gen-banner"
              type="button"
              style="margin-bottom:8px"
              disabled={coreDownloading}
              onclick={() => (activeSheet = 'coreUpdate')}
            >
              <span class="bento-ico gen-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3" /></svg>
              </span>
              <div class="spacer">
                <strong>{coreDownloading ? t.downloadingCore : t.downloadCoreBanner}</strong>
                <small>{t.downloadCoreBannerSub}</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>
          {/if}

          <button class="mode-card" type="button" onclick={() => (activeSheet = 'modeChoice')}>
            <span class="mode-icon" aria-hidden="true">
              <svg class="ico" viewBox="0 0 24 24"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z" /></svg>
            </span>
            <span class="spacer">
              <strong>{modeTitle(currentMode)}</strong>
              <small>{modeDesc(currentMode)}</small>
            </span>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>

          <div class="services" aria-label="Service health">
            {#each services as svc (svc.service_id)}
              <button
                type="button"
                class="service"
                onclick={() => {
                  selectedService = svc;
                  activeSheet = 'serviceDetail';
                }}
              >
                {#if svc.service_id.toLowerCase().includes('youtube')}
                  <svg class="ico" viewBox="0 0 24 24"><rect height="14" rx="4" width="18" x="3" y="5" /><path d="m10 9 5 3-5 3z" fill="currentColor" /></svg>
                {:else if svc.service_id.toLowerCase().includes('discord')}
                  <svg class="ico" viewBox="0 0 24 24"><path d="M6 6c2-1 4-1 4-1l1 2h2l1-2s2 0 4 1c2 3 3 7 3 11l-5 2-1-2m-6 0-1 2-5-2c0-4 1-8 3-11m1 10c3 2 7 2 10 0" /><circle cx="9" cy="12" fill="currentColor" r="1" /><circle cx="15" cy="12" fill="currentColor" r="1" /></svg>
                {:else}
                  <svg class="ico" viewBox="0 0 24 24"><path d="m3 10 18-7-4 18-5-6-4 3v-6l9-6" /></svg>
                {/if}
                <span class="svc-name">{svc.service_id}</span>
                {#if svc.service_id === 'Telegram' && tgwsStatus?.running}
                  <span class="svc-state" data-state="healthy">WS :{tgwsStatus.port}</span>
                {:else}
                  <span class="svc-state" data-state={svc.state}>
                    {formatServiceState(svc.state, lang)}
                  </span>
                {/if}
              </button>
            {/each}
          </div>

          {#if homeAddonWidgets.length > 0 || homeAddonButtons.length > 0}
            <div class="addon-slot-stack">
              {#each homeAddonWidgets as w (`${w.addonId}:${w.id}`)}
                <div class="nexus-addon-widget" data-addon={w.addonId}>
                  <div class="addon-w-head">
                    <strong>{w.title}</strong>
                    {#if w.subtitle}<small>{w.subtitle}</small>{/if}
                  </div>
                  {#if w.badges.length > 0}
                    <div class="addon-w-badges">
                      {#each w.badges as b, bi (bi)}
                        <span class="addon-w-badge" data-tone={b.tone ?? 'neutral'}>{b.label}</span>
                      {/each}
                    </div>
                  {/if}
                  {#if w.actions.length > 0}
                    <div class="addon-w-actions">
                      {#each w.actions as act, ai (ai)}
                        <button type="button" class="addon-w-btn" onclick={() => void act.onClick()}>
                          {act.label}
                        </button>
                      {/each}
                    </div>
                  {/if}
                </div>
              {/each}
              {#each homeAddonButtons as btn (`${btn.addonId}:${btn.id}`)}
                <button
                  type="button"
                  class="pill"
                  class:primary={btn.tone === 'primary'}
                  onclick={() => void btn.onClick()}
                >
                  {btn.label}
                </button>
              {/each}
            </div>
          {/if}

          <div class="home-foot" role="group" aria-label="Quick tools">
            <button class="foot-btn" type="button" onclick={() => (activeSheet = 'engines')}>
              <svg class="ico foot-ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect height="12" rx="2.5" width="12" x="6" y="6" />
                <path d="M9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3" />
              </svg>
              <span>{t.footEngines}</span>
              <span class="foot-count">{backends.length}</span>
            </button>
            <button
              class="foot-btn"
              type="button"
              onclick={() => {
                activeSheet = 'doctor';
                void executeDoctor();
              }}
            >
              <svg class="ico foot-ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12h4.5l2.5-7 5 14 2.5-7H22" />
              </svg>
              <span>{t.footDoctor}</span>
            </button>
            <button
              class="foot-btn"
              type="button"
              onclick={() => {
                activeSheet = 'log';
                void loadBackendLogs();
              }}
            >
              <svg class="ico foot-ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect height="18" rx="3" width="14" x="5" y="3" />
                <path d="M8.5 8.5h7m-7 4h7m-7 4h4.5" />
              </svg>
              <span>{t.footLogs}</span>
            </button>
          </div>
        </section>
      {:else if activeTab === 'routing'}
        <section class="page active rules-page" aria-label={t.rulesTitle}>
          <div class="rules-head">
            <div>
              <h1>{t.rulesTitle}</h1>
              <div class="subtitle">{t.rulesSubtitle}</div>
            </div>
          </div>

          <button
            class="strategy-hero"
            type="button"
            onclick={() => {
              if (selectedEngine === 'nexus_engine') {
                activeSheet = 'engines';
              } else {
                activeSheet = 'profiles';
                void loadCustomStrategies();
              }
            }}
          >
            <div class="strategy-top">
              <span class="strategy-kicker">
                {t.activeStrategyKicker}
              </span>
              <span
                class="strategy-badge"
                class:ready={selectedEngine === 'nexus_engine'
                  ? Boolean(nativeEngineStatus?.available)
                  : importedProfiles.length > 0}
              >
                {selectedEngine === 'nexus_engine'
                  ? nativeEngineStatus?.available
                    ? 'NexusEngine'
                    : 'WinDivert'
                  : importedProfiles.length + customStrategies.length > 0
                    ? `${importedProfiles.length + customStrategies.length} ${t.profilesCountSuffix}`
                    : t.downloadLabel}
              </span>
            </div>
            <div class="strategy-row">
              <div class="strategy-title">
                {selectedEngine === 'nexus_engine'
                  ? nativePresetTitle(nativeEngineStatus?.strategy.preset_id)
                  : (activeProfileName ?? t.defaultProfilePlaceholder)}
              </div>
              <span class="strategy-go" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
              </span>
            </div>
            <div class="strategy-sub">{t.activeStrategyHint}</div>
          </button>

          <button
            class="gen-banner"
            type="button"
            onclick={() => {
              activeSheet = 'generator';
              void previewGeneratedStrategy();
            }}
          >
            <span class="bento-ico gen-ico" aria-hidden="true">
              <svg class="ico" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 3v4M17 5h4" /></svg>
            </span>
            <div class="spacer">
              <strong>{t.smartGenTitle}</strong>
              <small>{t.smartGenSub}</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>

          <button
            class="gen-banner"
            type="button"
            onclick={() => {
              activeSheet = 'tgws';
              void loadTgWsStatus();
            }}
          >
            <span class="bento-ico gen-ico" aria-hidden="true">
              <svg class="ico" viewBox="0 0 24 24"><path d="m3 10 18-7-4 18-5-6-4 3v-6l9-6" /></svg>
            </span>
            <div class="spacer">
              <strong>{t.tgwsBannerTitle}</strong>
              <small>
                {tgwsStatus?.running
                  ? t.tgwsBannerRunning
                      .replace('{addr}', tgwsStatus.listen_addr)
                      .replace('{active}', String(tgwsStatus.connections_active))
                  : t.tgwsBannerOff}
              </small>
            </div>
            <span class="tag" class:good={tgwsStatus?.running}>
              {tgwsStatus?.running ? `:${tgwsStatus.port}` : t.offTag}
            </span>
          </button>

          <div class="mode-grid mode-grid-2" role="group" aria-label={t.sheetModeChoice}>
            <button
              type="button"
              class="mode-tile"
              class:active={currentMode === 'classic'}
              onclick={() => void selectMode('classic')}
            >
              <strong>{t.modeClassicShort}</strong>
              <span>{t.modeClassicShortSub}</span>
            </button>
            <button
              type="button"
              class="mode-tile"
              class:active={currentMode === 'smart'}
              onclick={() => void selectMode('smart')}
            >
              <strong>{t.modeSmartShort}</strong>
              <span>{t.modeSmartShortSub}</span>
            </button>
          </div>

          <div class="bento-grid">
            <button
              class="bento-tile"
              type="button"
              onclick={() => {
                activeSheet = 'connections';
                void loadConnections();
              }}
            >
              <span class="bento-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><path d="M2 12h4.5l2.5-7 5 14 2.5-7H22" /></svg>
              </span>
              <strong>{t.bentoConnections}</strong>
              <small class:ok={(nativeEngineStatus?.stats.active_flows ?? 0) > 0}>
                {(nativeEngineStatus?.stats.active_flows ?? 0) > 0
                  ? `${nativeEngineStatus?.stats.active_flows} ${t.enginesStatFlows.toLowerCase()}`
                  : t.bentoConnectionsSub}
              </small>
            </button>

            <button
              class="bento-tile"
              type="button"
              onclick={() => {
                activeSheet = 'autoTune';
                if (benchmarkResults.length === 0) void runSiteBenchmark();
              }}
            >
              <span class="bento-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" /></svg>
              </span>
              <strong>{t.bentoAutoTune}</strong>
              <small>{t.bentoAutoTuneSub}</small>
            </button>

            <button
              class="bento-tile bento-wide"
              type="button"
              onclick={() => {
                activeSheet = 'addons';
                void loadInstalledAddons();
              }}
            >
              <span class="bento-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24">
                  <path d="M12 3 4 7.5 12 12l8-4.5L12 3Z" />
                  <path d="m4 12 8 4.5 8-4.5" />
                  <path d="m4 16.5 8 4.5 8-4.5" />
                </svg>
              </span>
              <div class="spacer">
                <strong>{t.bentoAddons}</strong>
                <small class:ok={enabledAddonsCount > 0}>
                  {installedAddons.length > 0
                    ? `${enabledAddonsCount}/${installedAddons.length} · ${t.bentoAddonsSub}`
                    : t.bentoAddonsSub}
                </small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>
          </div>

          {#if rulesAddonWidgets.length > 0 || rulesAddonButtons.length > 0}
            <div class="addon-slot-stack" style="margin-bottom:10px">
              {#each rulesAddonWidgets as w (`${w.addonId}:${w.id}`)}
                <div class="nexus-addon-widget" data-addon={w.addonId}>
                  <div class="addon-w-head">
                    <strong>{w.title}</strong>
                    {#if w.subtitle}<small>{w.subtitle}</small>{/if}
                  </div>
                  {#if w.badges.length > 0}
                    <div class="addon-w-badges">
                      {#each w.badges as b, bi (bi)}
                        <span class="addon-w-badge" data-tone={b.tone ?? 'neutral'}>{b.label}</span>
                      {/each}
                    </div>
                  {/if}
                  {#if w.actions.length > 0}
                    <div class="addon-w-actions">
                      {#each w.actions as act, ai (ai)}
                        <button type="button" class="addon-w-btn" onclick={() => void act.onClick()}>
                          {act.label}
                        </button>
                      {/each}
                    </div>
                  {/if}
                </div>
              {/each}
              {#each rulesAddonButtons as btn (`${btn.addonId}:${btn.id}`)}
                <button
                  type="button"
                  class="pill"
                  class:primary={btn.tone === 'primary'}
                  onclick={() => void btn.onClick()}
                >
                  {btn.label}
                </button>
              {/each}
            </div>
          {/if}

          <!-- svelte-ignore a11y_no_static_element_interactions -->
          <div
            class="rules-box"
            class:drop-active={clashDragOver}
            ondragover={(e) => {
              e.preventDefault();
              clashDragOver = true;
            }}
            ondragleave={() => (clashDragOver = false)}
            ondrop={handleClashDrop}
          >
            <div class="rules-box-head">
              <div>
                <strong>{t.customRulesTitle} ({currentRules.length})</strong>
                <small>{t.customRulesSub}</small>
              </div>
              <div class="rules-head-actions">
                <button class="yaml-chip" type="button" onclick={openClashImportSheet}>
                  .yaml
                </button>
                <button class="add-chip" type="button" onclick={() => openNewRuleSheet()}>
                  {t.addRuleBtn}
                </button>
              </div>
            </div>

            {#if currentRules.length === 0}
              <div class="rules-empty">
                {t.rulesEmpty}
              </div>
            {:else}
              <div class="rules-list">
                {#each currentRules as rule, idx (rule.id)}
                  <button class="rule-row" type="button" onclick={() => openEditRuleSheet(idx)}>
                    <div class="spacer">
                      <strong>{ruleTargetText(rule)}</strong>
                      <small>{ruleKindTag(rule)}{rule.port && (rule.domain || rule.ip_cidr || rule.app) ? ` · :${rule.port}` : ''} · {actionExplain(rule.action)}</small>
                    </div>
                    <span class="rule-chip" data-action={rule.action}>
                      {actionLabel(rule.action)}
                    </span>
                  </button>
                {/each}
              </div>
            {/if}

            <div class="rules-default">
              <span>{t.rulesDefaultOther}</span>
              <button
                type="button"
                class="rule-chip rule-chip-btn"
                data-action={defaultAction}
                title="MATCH"
                onclick={() => void cycleDefaultRuleAction()}
              >
                {actionLabel(defaultAction)} ↻
              </button>
            </div>
          </div>
        </section>
      {:else}
        <section class="page active" aria-label={t.settingsTitle}>
          <h1>{t.settingsTitle}</h1>
          <div class="subtitle">{t.settingsSubtitle}</div>

          <div class="group">
            <div class="item">
              <div class="spacer">
                <strong>{t.autoStartTitle}</strong>
                <small>{t.autoStartSub}</small>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={configSnap?.config.startup.auto_start ?? false}
                aria-label={t.autoStartTitle}
                class="switch"
                class:on={configSnap?.config.startup.auto_start ?? false}
                onclick={() => void toggleAutoStart()}
              ></button>
            </div>

            <button class="item" type="button" onclick={() => (activeSheet = 'theme')}>
              <div class="spacer">
                <strong>{t.themeAppearanceTitle}</strong>
                <small>{t.themeAppearanceSub}</small>
              </div>
              <span class="tag good theme-tag">
                <span class="theme-tag-dot" aria-hidden="true"></span>
                <span>{themeLight ? t.themeLight : t.themeDark} · {accentLabel(themeAccent)}</span>
              </span>
            </button>

            <div class="item">
              <div class="spacer">
                <strong>{t.reducedMotionTitle}</strong>
                <small>{t.reducedMotionSub}</small>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={reducedMotion}
                aria-label={t.reducedMotionTitle}
                class="switch"
                class:on={reducedMotion}
                onclick={toggleReducedMotion}
              ></button>
            </div>

            <button class="item" type="button" onclick={() => (activeSheet = 'language')}>
              <div class="spacer">
                <strong>{t.languageTitle}</strong>
                <small>{t.languageSub}</small>
              </div>
              <span class="tag good">{languageLabel(lang)}</span>
            </button>
          </div>

          <div class="section-head"><b>{t.moreSection}</b></div>
          <div class="group">
            <button class="item" type="button" onclick={() => (activeSheet = 'coreUpdate')}>
              <div class="spacer">
                <strong>{t.coreGithubTitle}</strong>
                <small>
                  {coreInstalled
                    ? `${t.coreGithubInstalled}${coreInstalledTag ? ` · ${coreInstalledTag}` : ' · NexusCore.exe'}`
                    : t.coreGithubMissing}
                </small>
              </div>
              <span class="tag" class:good={coreInstalled}>
                {coreInstalled ? (coreInstalledTag ?? 'OK') : t.downloadLabel}
              </span>
            </button>

            <button
              class="item"
              type="button"
              onclick={() => {
                activeSheet = 'log';
                void loadBackendLogs();
              }}
            >
              <div class="spacer">
                <strong>{t.logsTitle}</strong>
                <small>{t.logsSub}</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>

            <button
              class="item"
              type="button"
              onclick={() => {
                activeSheet = 'history';
                void loadSnapshots();
              }}
            >
              <div class="spacer">
                <strong>{t.backupsTitle}</strong>
                <small>{t.backupsSub}</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>

            <button class="item" type="button" onclick={() => (activeSheet = 'advanced')}>
              <div class="spacer">
                <strong>{t.advancedTitle}</strong>
                <small>{t.advancedSub}</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>

            <button class="item" type="button" onclick={startTour}>
              <div class="spacer">
                <strong>{t.guideTitle}</strong>
                <small>{t.guideSub}</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>

            <button class="item" type="button" onclick={() => (activeSheet = 'about')}>
              <div class="spacer">
                <strong>{t.aboutTitle}</strong>
                <small>{t.aboutSub}</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>
          </div>
        </section>
      {/if}
    {/key}
  </main>

  <ExpressiveScrollbar
    target={mainScrollEl}
    controlsId="mainScroll"
    insetTop={68}
    insetBottom={84}
    insetRight={2}
    {reducedMotion}
  />

  <nav aria-label="Main navigation" class="bottom" style={`--nav-index:${navIndex}`}>
    <button
      type="button"
      class="tab"
      class:active={activeTab === 'home'}
      aria-current={activeTab === 'home' ? 'page' : 'false'}
      onclick={() => switchTab('home')}
    >
      <span class="nav-icon" aria-hidden="true">
        {#if activeTab === 'home'}
          <svg class="ico ico-filled" viewBox="0 0 24 24">
            <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6.5h-5V21H5a1 1 0 0 1-1-1v-9.5Z" />
          </svg>
        {:else}
          <svg class="ico" viewBox="0 0 24 24">
            <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6.5h-5V21H5a1 1 0 0 1-1-1v-9.5Z" />
          </svg>
        {/if}
      </span>
      <span class="nav-label">{t.navHome}</span>
    </button>
    <button
      type="button"
      class="tab"
      class:active={activeTab === 'routing'}
      aria-current={activeTab === 'routing' ? 'page' : 'false'}
      onclick={() => switchTab('routing')}
    >
      <span class="nav-icon" aria-hidden="true">
        {#if activeTab === 'routing'}
          <svg class="ico ico-active" viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="3.2" fill="currentColor" stroke="none" />
            <circle cx="18" cy="18" r="3.2" fill="currentColor" stroke="none" />
            <path d="M9 6h6a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6" />
          </svg>
        {:else}
          <svg class="ico" viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="3" />
            <circle cx="18" cy="18" r="3" />
            <path d="M9 6h6a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h6" />
          </svg>
        {/if}
      </span>
      <span class="nav-label">{t.navRules}</span>
    </button>
    <button
      type="button"
      class="tab"
      class:active={activeTab === 'settings'}
      aria-current={activeTab === 'settings' ? 'page' : 'false'}
      onclick={() => switchTab('settings')}
    >
      <span class="nav-icon" aria-hidden="true">
        {#if activeTab === 'settings'}
          <svg class="ico ico-active" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" />
            <circle cx="9" cy="6" r="2.6" fill="currentColor" stroke="none" />
            <circle cx="15" cy="12" r="2.6" fill="currentColor" stroke="none" />
            <circle cx="8" cy="18" r="2.6" fill="currentColor" stroke="none" />
          </svg>
        {:else}
          <svg class="ico" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" />
            <circle cx="9" cy="6" r="2" fill="var(--md-sys-color-surface-container-high)" />
            <circle cx="15" cy="12" r="2" fill="var(--md-sys-color-surface-container-high)" />
            <circle cx="8" cy="18" r="2" fill="var(--md-sys-color-surface-container-high)" />
          </svg>
        {/if}
      </span>
      <span class="nav-label">{t.navSettings}</span>
    </button>
  </nav>
</div>

{#if activeSheet !== null}
  <div
    class="sheet-overlay show"
    role="presentation"
    onclick={(e) => {
      if (e.target === e.currentTarget) activeSheet = null;
    }}
  >
    <div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">
      <div class="sheet-top" class:scrolled={sheetScrolled}>
        <div class="sheet-grabber" aria-hidden="true"></div>
        <div class="sheet-head">
          <h2 id="sheetTitle">
            {#if activeSheet === 'theme'}{t.sheetTheme}
            {:else if activeSheet === 'connections'}{t.sheetConnections}
            {:else if activeSheet === 'addons'}{t.sheetAddons}
            {:else if activeSheet === 'marketplace'}{t.sheetMarketplace}
            {:else if activeSheet === 'autoTune'}{t.sheetAutoTune}
            {:else if activeSheet === 'modeChoice'}{t.sheetModeChoice}
            {:else if activeSheet === 'engines'}{t.sheetEngines}
            {:else if activeSheet === 'doctor'}{t.sheetDoctor}
            {:else if activeSheet === 'dns'}{t.sheetDns}
            {:else if activeSheet === 'profiles'}{t.sheetProfiles}
            {:else if activeSheet === 'ruleEditor'}{editingRuleIndex === null ? t.sheetRuleNew : t.sheetRuleEdit}
            {:else if activeSheet === 'serviceDetail'}{t.sheetServiceCheck}: {selectedService?.service_id ?? ''}
            {:else if activeSheet === 'log'}{t.sheetLogs}
            {:else if activeSheet === 'history'}{t.sheetHistory}
            {:else if activeSheet === 'explain'}{t.sheetExplain}
            {:else if activeSheet === 'advanced'}{t.sheetAdvanced}
            {:else if activeSheet === 'hybridChecker'}{t.sheetHybrid}
            {:else if activeSheet === 'gamingGuard'}{t.sheetGaming}
            {:else if activeSheet === 'studio'}{t.sheetStudio}
            {:else if activeSheet === 'packetLab'}{t.sheetPacketLab}
            {:else if activeSheet === 'memory'}{t.sheetMemory}
            {:else if activeSheet === 'radar'}{t.sheetRadar}
            {:else if activeSheet === 'plugins'}{t.sheetPlugins}
            {:else if activeSheet === 'generator'}{t.sheetGenerator}
            {:else if activeSheet === 'tgws'}{t.sheetTgWs}
            {:else if activeSheet === 'clashImport'}{t.sheetClashImport}
            {:else if activeSheet === 'coreUpdate'}{t.sheetCoreUpdate}
            {:else if activeSheet === 'language'}{t.sheetLanguage}
            {:else if activeSheet === 'tour'}{tourSteps[tourStep].title}
            {:else if activeSheet === 'apiConfig'}{t.sheetApiConfig}
            {:else}{t.sheetAbout}{/if}
          </h2>
          <button
            type="button"
            class="sheet-close"
            aria-label={t.close}
            onclick={() => (activeSheet = null)}
          >
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6 18 18M18 6 6 18" />
            </svg>
          </button>
        </div>
      </div>

      <div class="sheet-body-wrap">
        <div
          id="sheetScroll"
          class="sheet-scroll"
          bind:this={sheetScrollEl}
          onscroll={(e) => {
            sheetScrolled = (e.currentTarget as HTMLDivElement).scrollTop > 4;
          }}
        >

      {#if activeSheet === 'theme'}
        <div class="section-head" style="margin-top:0"><b>{t.themeModeSection}</b></div>
        <div class="m3-conn-group theme-mode-group" role="radiogroup" aria-label={t.themeModeSection}>
          <button
            type="button"
            role="radio"
            aria-checked={!themeLight}
            class="m3-conn-btn"
            class:active={!themeLight}
            onclick={() => setThemeMode(false)}
          >
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z" />
            </svg>
            <span>{t.themeDark}</span>
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={themeLight}
            class="m3-conn-btn"
            class:active={themeLight}
            onclick={() => setThemeMode(true)}
          >
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
            </svg>
            <span>{t.themeLight}</span>
          </button>
        </div>

        <div class="section-head"><b>{t.themeAccentSection}</b></div>
        <div class="theme-accent-grid" role="radiogroup" aria-label={t.themeAccentSection}>
          {#each accentPalettes as pal (pal.id)}
            {@const primaryHex = themeLight ? pal.lightPrimary : pal.darkPrimary}
            {@const surfaceHex = themeLight ? pal.lightSurface : pal.darkSurface}
            <button
              type="button"
              role="radio"
              aria-checked={themeAccent === pal.id}
              class="theme-swatch-card"
              class:active={themeAccent === pal.id}
              onclick={() => setThemeAccent(pal.id)}
            >
              <span
                class="theme-swatch-ring"
                style={`--sw-primary:${primaryHex};--sw-surface:${surfaceHex}`}
                aria-hidden="true"
              >
                <span class="theme-swatch-half"></span>
              </span>
              <span class="theme-swatch-name">{pal.label}</span>
            </button>
          {/each}
        </div>

        <div class="group" style="margin-top:12px">
          <div class="item">
            <div class="spacer">
              <strong>{t.reducedMotionTitle}</strong>
              <small>{t.reducedMotionSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={reducedMotion}
              aria-label={t.reducedMotionTitle}
              class="switch"
              class:on={reducedMotion}
              onclick={toggleReducedMotion}
            ></button>
          </div>
        </div>
      {:else if activeSheet === 'connections'}
        <div class="conn-toolbar">
          <input
            type="text"
            class="conn-search"
            bind:value={connSearch}
            placeholder={s.connSearchPlaceholder}
            autocomplete="off"
            spellcheck="false"
          />
          <button
            type="button"
            class="log-chip"
            class:active={!connPaused}
            onclick={() => {
              connPaused = !connPaused;
              if (!connPaused) void loadConnections();
            }}
          >
            {connPaused ? s.connPause : s.connResume}
          </button>
          <button type="button" class="log-chip" onclick={() => void clearConnectionsList()}>
            {s.clear}
          </button>
        </div>

        <div class="log-filters" role="group" aria-label="Connections filter">
          <button type="button" class="log-chip" class:active={connFilter === 'all'} onclick={() => (connFilter = 'all')}>
            {s.connFilterAll}
          </button>
          <button type="button" class="log-chip" class:active={connFilter === 'zapret2'} onclick={() => (connFilter = 'zapret2')}>
            {t.actionZapret2}
          </button>
          <button type="button" class="log-chip" class:active={connFilter === 'direct'} onclick={() => (connFilter = 'direct')}>
            {t.actionDirect}
          </button>
          <button type="button" class="log-chip" class:active={connFilter === 'block'} onclick={() => (connFilter = 'block')}>
            {t.actionBlock}
          </button>
          <button type="button" class="log-chip" class:active={connFilter === 'tcp'} onclick={() => (connFilter = 'tcp')}>
            TCP
          </button>
          <button type="button" class="log-chip" class:active={connFilter === 'udp'} onclick={() => (connFilter = 'udp')}>
            UDP
          </button>
        </div>

        <div class="conn-meta-bar">
          <span>
            {s.connCountLabel
              .replace('{shown}', String(filteredConnections.length))
              .replace('{total}', String(liveConnectionsTotal))}
          </span>
          {#if connLoading}<span>…</span>{/if}
        </div>

        {#if filteredConnections.length === 0}
          <p class="sheet-note">
            {coreState === 'running' ? s.connEmpty : s.connEmptyStopped}
          </p>
        {:else}
          <div class="conn-list">
            {#each filteredConnections as conn (conn.id)}
              <div class="conn-row">
                <div class="spacer">
                  <div class="conn-head-line">
                    <strong class="selectable">{conn.host ?? `${conn.dst_ip}:${conn.dst_port}`}</strong>
                    <span class="conn-proto">{conn.proto.toUpperCase()}</span>
                  </div>
                  <small class="selectable">
                    {conn.process ? `${conn.process} · ` : ''}{conn.dst_ip}:{conn.dst_port} · {conn.packets} pkt · {formatBytes(conn.bytes)}
                  </small>
                </div>
                <div class="conn-row-right">
                  <span class="rule-chip" data-action={conn.action}>{actionLabel(conn.action)}</span>
                  <button
                    type="button"
                    class="conn-add-btn"
                    onclick={() => openRuleFromConnection(conn)}
                  >
                    {s.connMakeRuleBtn}
                  </button>
                </div>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'addons'}
        <p class="sheet-note">{s.addonsNote}</p>
        <div class="addons-top-bar">
          <button
            type="button"
            class="pill primary m3-btn-ico"
            style="margin-top:0;flex:1"
            onclick={() => {
              activeSheet = 'marketplace';
              void loadMarketplaceCatalog();
            }}
          >
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16l-1.5 12h-13L4 7Z" />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" />
            </svg>
            <span>{s.addonsMarketplaceBtn}</span>
          </button>
          <button
            type="button"
            class="pill m3-btn-ico addons-folder-btn"
            style="margin-top:0"
            title={addonsDir || '%LOCALAPPDATA%\\NexusCore\\addons'}
            onclick={() => void openAddonsFolder()}
          >
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
            </svg>
            <span>{s.addonsFolderBtn}</span>
          </button>
          <button
            type="button"
            class="m3-rerun-btn"
            aria-label={s.addonsRefreshBtn}
            title={s.addonsRefreshBtn}
            onclick={() => void loadInstalledAddons()}
          >
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
          </button>
        </div>

        {#if addonsWarnings.length > 0}
          <div class="clash-warns" style="margin-top:8px">
            {#each addonsWarnings as w, wi (wi)}
              <div class="clash-warn">{w}</div>
            {/each}
          </div>
        {/if}

        <div class="section-head"><b>{s.addonsInstalledSection} ({installedAddons.length})</b></div>
        {#if installedAddons.length === 0}
          <p class="sheet-note">{s.addonsEmpty}</p>
        {:else}
          <div class="addon-list">
            {#each installedAddons as addon (addon.id)}
              {@const errMsg = addonRuntime.getError(addon.id)}
              <div class="addon-card" class:enabled={addon.enabled}>
                <div class="addon-card-main">
                  <div class="addon-card-title">
                    <strong>{addon.name}</strong>
                    <span class="addon-cat" data-cat={addon.category}>
                      {addon.category === 'visual' ? s.addonsCatVisual : s.addonsCatFunctional}
                    </span>
                    <span class="addon-ver">v{addon.version}</span>
                  </div>
                  <small class="addon-desc">{addon.description}</small>
                  <small class="addon-meta">
                    {addon.author || 'Community'} · {addon.file_name}
                  </small>
                  {#if errMsg}
                    <small class="addon-err">{errMsg}</small>
                  {/if}
                </div>
                <div class="addon-card-ctl">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={addon.enabled}
                    aria-label={addon.name}
                    class="switch"
                    class:on={addon.enabled}
                    disabled={addonsBusy}
                    onclick={() => void toggleAddonEnabled(addon)}
                  ></button>
                  <button
                    type="button"
                    class="addon-del-btn"
                    aria-label={s.delete}
                    title={s.delete}
                    disabled={addonsBusy}
                    onclick={() => void removeInstalledAddon(addon.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'marketplace'}
        <div class="addons-top-bar" style="margin-bottom:8px">
          <button
            type="button"
            class="pill"
            style="margin-top:0;flex:1"
            onclick={() => (activeSheet = 'addons')}
          >
            {s.addonsBackBtn}
          </button>
          <button
            type="button"
            class="pill m3-btn-ico addons-folder-btn"
            style="margin-top:0"
            onclick={() => void openAddonsFolder()}
          >
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
            </svg>
            <span>{s.addonsFolderBtn}</span>
          </button>
        </div>

        <p class="sheet-note">{s.addonsMarketNote}</p>
        <form
          class="eng-mask-form"
          style="margin-bottom:10px"
          onsubmit={(e) => {
            e.preventDefault();
            void loadMarketplaceCatalog();
          }}
        >
          <input
            type="text"
            class="eng-mask-input"
            bind:value={marketplaceRepoInput}
            placeholder="Haruxa/nexus-addons"
            autocomplete="off"
            spellcheck="false"
            disabled={marketplaceLoading}
          />
          <button type="submit" class="eng-mask-btn" disabled={marketplaceLoading}>
            {marketplaceLoading ? s.addonsMarketLoading : s.addonsMarketLoadBtn}
          </button>
        </form>

        {#if marketplaceError}
          <div class="m3-callout warn" style="margin-bottom:10px">
            <div class="spacer">
              <small>{marketplaceError}</small>
            </div>
          </div>
        {/if}

        {#if marketplaceItems.length === 0 && !marketplaceLoading}
          <p class="sheet-note">{s.addonsMarketEmpty}</p>
        {:else}
          <div class="addon-list">
            {#each marketplaceItems as item (item.id)}
              {@const alreadyInstalled = installedAddons.some((a) => a.id === item.id)}
              <div class="addon-card">
                <div class="addon-card-main">
                  <div class="addon-card-title">
                    <strong>{item.name}</strong>
                    <span class="addon-cat" data-cat={item.category}>
                      {item.category === 'visual' ? s.addonsCatVisual : s.addonsCatFunctional}
                    </span>
                    <span class="addon-ver">v{item.version}</span>
                  </div>
                  <small class="addon-desc">{item.description}</small>
                  <small class="addon-meta">{item.author || marketplaceRepoInput}</small>
                </div>
                <button
                  type="button"
                  class="tag"
                  class:good={alreadyInstalled}
                  disabled={addonsBusy}
                  onclick={() => void installFromMarketplace(item)}
                >
                  {alreadyInstalled ? s.addonsMarketInstalledTag : s.addonsMarketInstallBtn}
                </button>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'autoTune'}
        <p class="sheet-note">{s.autoTuneNote}</p>
        <div class="tour-actions" style="margin-bottom:10px">
          <button
            type="button"
            class="pill primary"
            disabled={autoSelectBusy || !connected}
            onclick={() => void runAutoSelectStrategy(true)}
          >
            {autoSelectBusy ? s.autoTuneTesting : s.autoTuneFindBestBtn}
          </button>
          <button
            type="button"
            class="pill"
            disabled={benchmarkBusy || !connected}
            onclick={() => void runSiteBenchmark()}
          >
            {benchmarkBusy ? s.autoTuneTesting : s.autoTunePingBtn}
          </button>
        </div>

        {#if autoSelectCandidates.length > 0}
          <div class="section-head"><b>{s.autoTunePresetsSection}</b></div>
          <div class="group" style="margin-bottom:10px">
            {#each autoSelectCandidates as cand (cand.preset_id)}
              <div class="item">
                <div class="spacer">
                  <strong>{nativePresetTitle(cand.preset_id)}</strong>
                  <small>
                    {cand.healthy_count}/{cand.total_count} OK{cand.avg_rtt_ms !== null ? ` · ${cand.avg_rtt_ms} ms` : ''}
                  </small>
                </div>
                {#if autoSelectWinner === cand.preset_id}
                  <span class="tag good">{s.autoTuneWinnerTag}</span>
                {/if}
              </div>
            {/each}
          </div>
        {/if}

        <div class="section-head"><b>{s.autoTuneSitesSection}</b></div>
        {#if benchmarkResults.length === 0}
          <p class="sheet-note">{benchmarkBusy ? s.autoTuneTesting : s.serviceNotCheckedHint}</p>
        {:else}
          <div class="group">
            {#each benchmarkResults as row (row.service_id)}
              <div class="item">
                <div class="spacer">
                  <strong>{row.service_id}</strong>
                  <small>{row.host}</small>
                </div>
                <span class="tag" class:good={row.state === 'healthy'}>
                  {row.state === 'healthy' && row.rtt_ms !== null
                    ? `${row.rtt_ms} ms`
                    : formatServiceState(row.state, lang)}
                </span>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'modeChoice'}
        <p class="sheet-note">{s.modeChoiceNote}</p>
        <div class="group">
          <button type="button" class="item" onclick={() => void selectMode('classic')}>
            <div class="spacer">
              <strong>{t.modeClassicTitle}</strong>
              <small>{s.modeClassicLongDesc}</small>
            </div>
            <span class="tag" class:good={currentMode === 'classic'}>
              {currentMode === 'classic' ? s.selected : s.select}
            </span>
          </button>
          <button type="button" class="item" onclick={() => void selectMode('smart')}>
            <div class="spacer">
              <strong>{t.modeSmartTitle}</strong>
              <small>{t.modeSmartDesc}</small>
            </div>
            <span class="tag" class:good={currentMode === 'smart'}>
              {currentMode === 'smart' ? s.selected : s.select}
            </span>
          </button>
        </div>
      {:else if activeSheet === 'dns'}
        <p class="sheet-note">{s.dnsNote}</p>
        <div class="group">
          {#each (['system', 'plain', 'doh', 'dot'] as DnsMode[]) as m (m)}
            <button type="button" class="item" onclick={() => void selectDns(m)}>
              <div class="spacer">
                <strong>{dnsLabel(m)}</strong>
                <small>{dnsDesc(m)}</small>
              </div>
              <span class="tag" class:good={currentDns === m}>
                {currentDns === m ? s.active : s.select}
              </span>
            </button>
          {/each}
        </div>
      {:else if activeSheet === 'profiles'}
        <p class="sheet-note">{s.profilesNote}</p>
        <div class="tour-actions">
          <button
            type="button"
            class="pill primary"
            onclick={() => {
              activeSheet = 'generator';
              void previewGeneratedStrategy();
            }}
          >
            {s.profilesCreateCustom}
          </button>
          <button
            type="button"
            class="pill"
            disabled={importingProfiles}
            onclick={() => void syncFlowsealFromGithub(false)}
          >
            {importingProfiles ? s.profilesUpdating : s.profilesUpdateFlowseal}
          </button>
        </div>

        {#if customStrategies.length > 0}
          <div class="section-head"><b>{s.profilesMySection} ({customStrategies.length})</b></div>
          <div class="group">
            {#each customStrategies as cs (cs.profile.name)}
              <div class="item">
                <button
                  type="button"
                  class="spacer"
                  style="text-align:left"
                  onclick={() => void selectCustomStrategy(cs.profile.name)}
                >
                  <strong>{cs.profile.name}</strong>
                  <small>{cs.summary_badge} · {cs.profile.args.length} {s.argsSuffix}</small>
                </button>
                <button
                  type="button"
                  class="tag"
                  class:good={activeProfileName === cs.profile.name}
                  onclick={() => void selectCustomStrategy(cs.profile.name)}
                >
                  {activeProfileName === cs.profile.name ? s.selected : s.select}
                </button>
                <button
                  type="button"
                  class="tag"
                  aria-label={s.profilesDeleteAria}
                  onclick={() => void removeCustomStrategy(cs.profile.name)}
                >
                  ✕
                </button>
              </div>
            {/each}
          </div>
        {/if}

        {#if binaryChecks.length > 0}
          <div class="group" style="margin-top:10px">
            {#each binaryChecks as bc (bc.relative_path)}
              <div class="item">
                <div class="spacer">
                  <strong>{bc.relative_path}</strong>
                  <small>{bc.actual_sha256 ? `${bc.actual_sha256.slice(0, 14)}…` : s.missing}</small>
                </div>
                <span class="tag" class:good={bc.matched}>
                  {bc.matched ? s.profilesShaOk : s.profilesShaMismatch}
                </span>
              </div>
            {/each}
          </div>
        {/if}

        {#if importedProfiles.length > 0}
          <div class="section-head"><b>{s.profilesListSection} ({importedProfiles.length})</b></div>
          <div class="group">
            {#each importedProfiles as p (p.name)}
              <button
                type="button"
                class="item"
                onclick={() => void selectFlowsealProfile(p.name)}
              >
                <div class="spacer">
                  <strong>{p.name}</strong>
                  <small>{p.args.length} {s.argsSuffix} · {p.source_sha256.slice(0, 10)}…</small>
                </div>
                <span class="tag" class:good={activeProfileName === p.name}>
                  {activeProfileName === p.name ? s.selected : s.select}
                </span>
              </button>
            {/each}
          </div>
        {:else}
          <label class="field" style="margin-top:12px">
            {s.profilesManualDirLabel}
            <input bind:value={flowsealDir} placeholder="C:\Users\...\NexusCore\flowseal-2.0.0" />
          </label>
          <button
            type="button"
            class="pill"
            disabled={importingProfiles}
            onclick={() => void importFlowsealProfiles()}
          >
            {s.profilesImportFromDir}
          </button>
        {/if}
      {:else if activeSheet === 'ruleEditor'}
        <p class="sheet-note">{s.ruleEditorNote}</p>

        <div class="log-filters" role="group" aria-label="Rule match type">
          <button type="button" class="log-chip" class:active={ruleMatchType === 'domain'} onclick={() => (ruleMatchType = 'domain')}>
            DOMAIN-SUFFIX
          </button>
          <button type="button" class="log-chip" class:active={ruleMatchType === 'domain_exact'} onclick={() => (ruleMatchType = 'domain_exact')}>
            DOMAIN
          </button>
          <button type="button" class="log-chip" class:active={ruleMatchType === 'domain_keyword'} onclick={() => (ruleMatchType = 'domain_keyword')}>
            DOMAIN-KEYWORD
          </button>
          <button type="button" class="log-chip" class:active={ruleMatchType === 'app'} onclick={() => (ruleMatchType = 'app')}>
            PROCESS-NAME
          </button>
          <button type="button" class="log-chip" class:active={ruleMatchType === 'ip_cidr'} onclick={() => (ruleMatchType = 'ip_cidr')}>
            IP-CIDR
          </button>
          <button type="button" class="log-chip" class:active={ruleMatchType === 'port'} onclick={() => (ruleMatchType = 'port')}>
            DST-PORT
          </button>
          <button type="button" class="log-chip" class:active={ruleMatchType === 'protocol'} onclick={() => (ruleMatchType = 'protocol')}>
            NETWORK
          </button>
          <button type="button" class="log-chip" class:active={ruleMatchType === 'geosite'} onclick={() => (ruleMatchType = 'geosite')}>
            GEOSITE
          </button>
          <button type="button" class="log-chip" class:active={ruleMatchType === 'geoip'} onclick={() => (ruleMatchType = 'geoip')}>
            GEOIP
          </button>
        </div>

        {#if ruleMatchType === 'app' && selectedEngine === 'zapret2'}
          <div class="m3-callout warn" style="margin-top:8px">
            <div class="spacer">
              <small>{s.ruleAppEngineWarn}</small>
            </div>
            <button
              type="button"
              class="m3-mini-cta"
              onclick={() => chooseEngine('nexus_engine')}
            >
              {s.ruleAppSwitchBtn}
            </button>
          </div>
        {/if}
        {#if ruleMatchType === 'domain'}
          <label class="field">
            {s.ruleDomainLabel}
            <input bind:value={ruleDomain} placeholder="youtube.com" />
          </label>
        {:else if ruleMatchType === 'domain_exact'}
          <label class="field">
            {s.ruleExactLabel}
            <input bind:value={ruleDomainExact} placeholder="discord.com" />
          </label>
        {:else if ruleMatchType === 'domain_keyword'}
          <label class="field">
            {s.ruleKeywordLabel}
            <input bind:value={ruleDomainKeyword} placeholder="roblox" />
          </label>
        {:else if ruleMatchType === 'app'}
          <label class="field">
            {s.ruleAppLabel}
            <input bind:value={ruleApp} placeholder="RobloxPlayerBeta.exe" />
          </label>
        {:else if ruleMatchType === 'ip_cidr'}
          <label class="field">
            {s.ruleIpLabel}
            <input bind:value={ruleIpCidr} placeholder="198.51.100.0/24" />
          </label>
        {:else if ruleMatchType === 'protocol'}
          <label class="field">
            {s.ruleNetworkLabel}
            <select bind:value={ruleProtocol}>
              <option value="udp">UDP</option>
              <option value="tcp">TCP</option>
            </select>
          </label>
        {:else if ruleMatchType === 'geosite'}
          <label class="field">
            {s.ruleGeositeLabel}
            <select bind:value={ruleGeosite}>
              {#each GEOSITE_OPTIONS as opt (opt)}
                <option value={opt}>{opt}</option>
              {/each}
            </select>
          </label>
        {:else if ruleMatchType === 'geoip'}
          <label class="field">
            {s.ruleGeoipLabel}
            <select bind:value={ruleGeoip}>
              {#each GEOIP_OPTIONS as opt (opt)}
                <option value={opt}>{opt}</option>
              {/each}
            </select>
          </label>
        {/if}
        <label class="field">
          {ruleMatchType === 'port' ? s.rulePortRequired : s.rulePortOptional}
          <input bind:value={rulePort} placeholder="443" />
        </label>
        <label class="field">
          {s.ruleActionLabel}
          <select bind:value={ruleAction}>
            <option value="zapret2">{t.actionZapret2Desc}</option>
            <option value="direct">{t.actionDirectDesc}</option>
            <option value="block">{t.actionBlockDesc}</option>
          </select>
        </label>
        <div class="tour-actions">
          <button type="button" class="pill primary" onclick={() => void saveRule()}>
            {s.ruleSaveBtn}
          </button>
          {#if editingRuleIndex !== null}
            <button type="button" class="pill" onclick={() => void deleteRule()}>
              {s.delete}
            </button>
          {/if}
        </div>
      {:else if activeSheet === 'serviceDetail'}
        {@const svcState = selectedService?.state ?? 'unknown'}
        <div
          class="m3-hero"
          class:tone-ok={svcState === 'healthy'}
          class:tone-warn={svcState === 'degraded'}
          class:tone-err={svcState === 'unavailable'}
        >
          <span class="m3-hero-badge" aria-hidden="true">
            {#if svcState === 'healthy'}
              <svg class="ico" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
            {:else if svcState === 'unavailable'}
              <svg class="ico" viewBox="0 0 24 24"><path d="M6 6 18 18M18 6 6 18" /></svg>
            {:else}
              <svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16h.01" /></svg>
            {/if}
          </span>
          <div class="spacer">
            <strong class="m3-hero-title">{formatServiceState(svcState, lang)}</strong>
            <small class="m3-hero-sub">{selectedService?.evidence ?? s.serviceNotCheckedHint}</small>
          </div>
        </div>
        <button
          type="button"
          class="pill primary m3-btn-ico"
          disabled={probingHealth}
          onclick={() => void runHealthProbe()}
        >
          <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <path d="M21 3v6h-6" />
          </svg>
          <span>{probingHealth ? s.serviceCheckingBtn : s.serviceCheckNowBtn}</span>
        </button>
        <div class="m3-conn-group" style="margin-top:8px">
          {#if selectedService?.service_id === 'Telegram'}
            <button
              type="button"
              class="m3-conn-btn"
              onclick={() => {
                activeSheet = 'tgws';
                void loadTgWsStatus();
              }}
            >
              {tgwsStatus?.running
                ? s.serviceTgWsRunningBtn.replace('{port}', String(tgwsStatus.port))
                : s.serviceTgWsEnableBtn}
            </button>
          {/if}
          <button
            type="button"
            class="m3-conn-btn"
            onclick={() => {
              activeSheet = 'doctor';
              void executeDoctor();
            }}
          >
            {s.serviceOpenDoctorBtn}
          </button>
        </div>
      {:else if activeSheet === 'log'}
        <p class="sheet-note">
          {s.logNote.replace('{path}', logFilePath ?? 'nexus.log')}
        </p>
        <div class="log-filters" role="group" aria-label="Log filter">
          <button
            type="button"
            class="log-chip"
            class:active={logFilter === 'all'}
            onclick={() => (logFilter = 'all')}
          >
            {s.logFilterAll}
          </button>
          <button
            type="button"
            class="log-chip"
            class:active={logFilter === 'core'}
            onclick={() => (logFilter = 'core')}
          >
            {s.logFilterCore}
          </button>
          <button
            type="button"
            class="log-chip"
            class:active={logFilter === 'zapret2'}
            onclick={() => (logFilter = 'zapret2')}
          >
            Zapret2
          </button>
          <button
            type="button"
            class="log-chip"
            class:active={logFilter === 'tgws'}
            onclick={() => (logFilter = 'tgws')}
          >
            TG WS
          </button>
          <button
            type="button"
            class="log-chip"
            class:active={logFilter === 'err'}
            onclick={() => (logFilter = 'err')}
          >
            {s.logFilterErr}
          </button>
        </div>
        <div class="tour-actions" style="margin-bottom:10px">
          <button type="button" class="pill primary" onclick={() => void copyLogsToClipboard()}>
            {s.logCopyBtn}
          </button>
          <button type="button" class="pill" onclick={() => void clearAllLogs()}>
            {s.clear}
          </button>
        </div>
        {#if combinedLogs.length === 0}
          <p class="sheet-note">{s.logEmpty}</p>
        {:else}
          <div class="log-console selectable">
            {#each combinedLogs as entry (entry.key)}
              <div class="log-line" data-level={entry.level}>
                <div class="log-meta">
                  <span class="log-lvl">{entry.level}</span>
                  <span>{entry.source}</span>
                  <span>{entry.time}</span>
                </div>
                <div class="log-msg">{entry.text}</div>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'engines'}
        {@const nativeReady = Boolean(nativeEngineStatus?.available ?? nativeBackendMeta?.available)}
        {@const zapretReady = Boolean(zapretBackendMeta?.available)}

        <div class="eng-cards" role="radiogroup" aria-label={t.sheetEngines}>
          <button
            type="button"
            role="radio"
            aria-checked={selectedEngine === 'nexus_engine'}
            class="eng-card"
            class:active={selectedEngine === 'nexus_engine'}
            onclick={() => chooseEngine('nexus_engine')}
          >
            <div class="eng-card-top">
              <span class="eng-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24">
                  <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                </svg>
              </span>
              <span class="eng-pill" class:ok={nativeReady}>
                {nativeReady ? s.verified : t.bentoEngineMissing}
              </span>
            </div>
            <strong>NexusEngine</strong>
            <small>{t.enginesNativeSub}</small>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={selectedEngine === 'zapret2'}
            class="eng-card"
            class:active={selectedEngine === 'zapret2'}
            onclick={() => chooseEngine('zapret2')}
          >
            <div class="eng-card-top">
              <span class="eng-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24">
                  <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
                  <path d="m3 12 9 4.5 9-4.5" />
                  <path d="m3 16.5 9 4.5 9-4.5" />
                </svg>
              </span>
              <span class="eng-pill" class:ok={zapretReady}>
                {zapretReady ? (zapretBackendMeta?.version ?? s.verified) : t.bentoEngineMissing}
              </span>
            </div>
            <strong>Zapret2</strong>
            <small>Flowseal 2.0.0</small>
          </button>
        </div>

        {#if selectedEngine === 'nexus_engine' && nativeEngineStatus && !nativeEngineStatus.available}
          <div class="m3-callout warn">
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3v12m0 0-4-4m4 4 4-4" />
              <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
            </svg>
            <div class="spacer">
              <strong>WinDivert 2.2.2</strong>
              <small>SHA256 · basil00/WinDivert</small>
            </div>
            <button
              type="button"
              class="m3-mini-cta"
              disabled={nativeEngineBusy}
              onclick={() => void syncNativeWinDivert(false)}
            >
              {nativeEngineBusy ? '…' : t.downloadLabel}
            </button>
          </div>
        {:else if selectedEngine === 'zapret2' && !zapretReady}
          <button
            type="button"
            class="pill primary"
            style="margin-top:0;margin-bottom:10px"
            onclick={() => {
              activeSheet = 'profiles';
              void syncFlowsealFromGithub(false);
            }}
          >
            {s.enginesDownloadBtn}
          </button>
        {/if}

        {#if selectedEngine === 'nexus_engine' && nativeEngineStatus}
          <div class="m3-metrics">
            <div class="m3-metric">
              <strong>{nativeEngineStatus.stats.packets_total}</strong>
              <small>{t.enginesStatPackets}</small>
            </div>
            <div class="m3-metric">
              <strong>{nativeEngineStatus.stats.packets_desynced}</strong>
              <small>{t.enginesStatDesync}</small>
            </div>
            <div class="m3-metric">
              <strong>{nativeEngineStatus.stats.app_rule_hits}</strong>
              <small>{t.enginesStatApps}</small>
            </div>
            <div class="m3-metric">
              <strong>{nativeEngineStatus.stats.active_flows}</strong>
              <small>{t.enginesStatFlows}</small>
            </div>
          </div>

          <div class="section-head"><b>{t.enginesPresetTitle}</b></div>
          {@const activePresetId = nativeEngineStatus.strategy.preset_id ?? 'balanced'}
          <div class="eng-presets" role="group" aria-label={t.enginesPresetTitle}>
            {#each nativePresets as p (p.id)}
              <button
                type="button"
                class="eng-preset"
                class:active={activePresetId === p.id}
                disabled={nativeEngineBusy}
                onclick={() => void applyNativePreset(p.id)}
              >
                <strong>{p.title}</strong>
                <small>{p.sub}</small>
              </button>
            {/each}
          </div>

          {@const activeMaskSni = nativeEngineStatus.strategy.fake_sni || 'vkplay.ru'}
          <div class="section-head"><b>{s.enginesMaskTitle}</b></div>
          <div class="eng-mask-box">
            <div class="eng-mask-sub">{s.enginesMaskSub}</div>
            <div class="eng-mask-chips" role="group" aria-label={s.enginesMaskTitle}>
              {#each MASK_SNI_CHIPS as dom (dom)}
                <button
                  type="button"
                  class="eng-mask-chip"
                  class:active={activeMaskSni.toLowerCase() === dom}
                  disabled={nativeEngineBusy}
                  onclick={() => void applyNativeMask(dom)}
                >
                  {dom}
                </button>
              {/each}
            </div>
            <form
              class="eng-mask-form"
              onsubmit={(e) => {
                e.preventDefault();
                void applyNativeMask(customMaskSniInput);
              }}
            >
              <input
                type="text"
                class="eng-mask-input"
                bind:value={customMaskSniInput}
                placeholder={s.enginesMaskPlaceholder}
                autocomplete="off"
                spellcheck="false"
                disabled={nativeEngineBusy}
              />
              <button
                type="submit"
                class="eng-mask-btn"
                disabled={nativeEngineBusy || !customMaskSniInput.trim()}
              >
                {s.enginesMaskApply}
              </button>
            </form>
          </div>
        {:else if selectedEngine === 'zapret2'}
          <div class="m3-info-strip">
            <div class="spacer">
              <strong>Zapret2 · {zapretBackendMeta?.version ?? 'v1.0.7'}</strong>
              <small>{activeProfileName ?? 'Flowseal 2.0.0'} · {s.enginesShaChecked}</small>
            </div>
            <button
              type="button"
              class="tag good"
              onclick={() => (activeSheet = 'profiles')}
            >
              {s.select}
            </button>
          </div>
        {/if}

        <div class="section-head"><b>{s.enginesTgWsSection}</b></div>
        <button
          type="button"
          class="m3-feature-row"
          onclick={() => {
            activeSheet = 'tgws';
            void loadTgWsStatus();
          }}
        >
          <span class="m3-feature-ico" class:on={tgwsStatus?.running} aria-hidden="true">
            <svg class="ico" viewBox="0 0 24 24">
              <path d="M21 5 2.5 12.2l6.3 2.1L18 8.2l-6.7 7.3-.3 4.5 3.2-3 4.3 2.8L21 5Z" />
            </svg>
          </span>
          <div class="spacer">
            <strong>TG WS + CF-Proxy</strong>
            <small>
              {tgwsStatus?.running
                ? s.enginesTgWsListening.replace('{addr}', tgwsStatus.listen_addr)
                : s.enginesTgWsIdle}
            </small>
          </div>
          <span class="tag" class:good={tgwsStatus?.running}>
            {tgwsStatus?.running ? `:${tgwsStatus.port}` : t.offTag}
          </span>
        </button>
      {:else if activeSheet === 'tgws'}
        {@const tgOn = Boolean(tgwsStatus?.running)}
        <div class="m3-hero" class:tone-ok={tgOn}>
          <span class="m3-hero-badge" class:morph={tgOn} aria-hidden="true">
            <svg class="ico" viewBox="0 0 24 24">
              <path d="M21 5 2.5 12.2l6.3 2.1L18 8.2l-6.7 7.3-.3 4.5 3.2-3 4.3 2.8L21 5Z" />
            </svg>
          </span>
          <div class="spacer">
            <strong class="m3-hero-title">
              {tgOn ? t.tgwsRunningTitle : t.tgwsStoppedTitle}
            </strong>
            <small class="m3-hero-sub mono">
              {tgOn
                ? `${tgwsStatus?.listen_addr ?? '127.0.0.1:1443'}${tgwsCfProxy ? ' · CF-Proxy' : ''}`
                : t.tgwsStoppedHint}
            </small>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={tgOn}
            aria-label={t.sheetTgWs}
            class="switch"
            class:on={tgOn}
            disabled={tgwsBusy || !connected}
            onclick={() => void toggleTgWs()}
          ></button>
        </div>

        {#if tgwsStatus}
          <button
            type="button"
            class="pill primary m3-btn-ico"
            style="margin-top:0"
            disabled={tgwsBusy || !connected}
            onclick={() => void openTgProxyInTelegram()}
          >
            <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 5 2.5 12.2l6.3 2.1L18 8.2l-6.7 7.3-.3 4.5 3.2-3 4.3 2.8L21 5Z" />
            </svg>
            <span>{tgwsStatus.running ? t.tgwsConnectBtn : t.tgwsStartConnectBtn}</span>
          </button>

          <div class="m3-conn-group">
            <button type="button" class="m3-conn-btn" onclick={() => void copyTgProxyLink()}>
              <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              <span>{t.tgwsCopyLinkBtn}</span>
            </button>
            <button
              type="button"
              class="m3-conn-btn"
              disabled={tgwsBusy}
              onclick={() => void regenerateTgWsSecret()}
            >
              <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
              <span>{t.tgwsNewSecretBtn}</span>
            </button>
          </div>

          <div class="m3-metrics">
            <div class="m3-metric">
              <strong>{tgwsStatus.connections_active}/{tgwsStatus.connections_total}</strong>
              <small>{t.tgwsStatConns}</small>
            </div>
            <div class="m3-metric">
              <strong>
                {tgwsStatus.connections_ws}/{tgwsStatus.connections_cf}/{tgwsStatus.connections_tcp_fallback}
              </strong>
              <small>{t.tgwsStatWsTcp}</small>
            </div>
            <div class="m3-metric">
              <strong>{formatBytes(tgwsStatus.bytes_up)}</strong>
              <small>{t.tgwsStatUp}</small>
            </div>
            <div class="m3-metric">
              <strong>{formatBytes(tgwsStatus.bytes_down)}</strong>
              <small>{t.tgwsStatDown}</small>
            </div>
          </div>
        {/if}

        <div class="m3-list">
          <div class="m3-list-row">
            <div class="spacer">
              <strong>{t.tgwsAutoStartTitle}</strong>
              <small>{t.tgwsAutoStartSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={tgwsAutoWithCore}
              aria-label={t.tgwsAutoStartTitle}
              class="switch"
              class:on={tgwsAutoWithCore}
              onclick={toggleTgWsAutoWithCore}
            ></button>
          </div>
          <div class="m3-list-row">
            <div class="spacer">
              <strong>{t.tgwsCfTitle}</strong>
              <small>{t.tgwsCfSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={tgwsCfProxy}
              aria-label={t.tgwsCfTitle}
              class="switch"
              class:on={tgwsCfProxy}
              disabled={tgwsBusy}
              onclick={() => {
                tgwsCfProxy = !tgwsCfProxy;
                if (tgwsStatus?.running) {
                  void applyTgWsSettings();
                }
              }}
            ></button>
          </div>
          <div class="m3-list-row">
            <div class="spacer">
              <strong>{t.tgwsFallbackTitle}</strong>
              <small>{t.tgwsFallbackSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={tgwsTcpFallback}
              aria-label="TCP fallback"
              class="switch"
              class:on={tgwsTcpFallback}
              disabled={tgwsBusy}
              onclick={() => {
                tgwsTcpFallback = !tgwsTcpFallback;
                if (tgwsStatus?.running) {
                  void applyTgWsSettings();
                }
              }}
            ></button>
          </div>
        </div>

        {#if tgwsStatus}
          <div class="m3-drawer">
            <button
              type="button"
              class="m3-drawer-head"
              aria-expanded={tgwsAdvancedOpen}
              onclick={() => (tgwsAdvancedOpen = !tgwsAdvancedOpen)}
            >
              <span>{t.tgwsAdvancedTitle}</span>
              <svg
                class="ico m3-chev"
                class:open={tgwsAdvancedOpen}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {#if tgwsAdvancedOpen}
              <div class="m3-drawer-body">
                <label class="field" style="margin-top:0">
                  {t.tgwsPortLabel}
                  <input
                    type="number"
                    min="1024"
                    max="65535"
                    bind:value={tgwsPortInput}
                    placeholder="1443"
                  />
                </label>
                {#if tgwsCfProxy}
                  <label class="field">
                    {t.tgwsCfDomainsLabel}
                    <input
                      type="text"
                      bind:value={tgwsCfDomainsInput}
                      placeholder={t.tgwsCfDomainsPlaceholder}
                    />
                  </label>
                {/if}
                <button
                  type="button"
                  class="pill"
                  style="margin-top:4px"
                  disabled={tgwsBusy || !connected}
                  onclick={() => void applyTgWsSettings()}
                >
                  {t.tgwsApplyPortBtn}
                </button>
              </div>
            {/if}
          </div>

          {#if tgwsStatus.last_error}
            <div class="m3-callout err" role="alert">
              <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v5M12 16h.01" />
              </svg>
              <div class="spacer">
                <small>{tgwsStatus.last_error}</small>
                {#if !tgwsStatus.cf_proxy_enabled && tgwsStatus.last_error.includes('TCP connect timeout')}
                  <small style="margin-top:4px;opacity:0.9">{t.tgwsCfSub}</small>
                {/if}
              </div>
            </div>
          {/if}
        {/if}
      {:else if activeSheet === 'clashImport'}
        <p class="sheet-note">{t.clashNote}</p>
        <button
          type="button"
          class="pill"
          style="margin-top:0;margin-bottom:10px"
          onclick={() => void copyCurrentRulesAsYaml()}
        >
          {t.clashExportBtn}
        </button>

        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <label
          class="clash-dropzone"
          class:drop-active={clashDragOver}
          ondragover={(e) => {
            e.preventDefault();
            clashDragOver = true;
          }}
          ondragleave={() => (clashDragOver = false)}
          ondrop={handleClashDrop}
        >
          <input
            type="file"
            accept=".yaml,.yml,.txt"
            style="display:none"
            onchange={handleClashFileInput}
          />
          <strong>{clashFileName ? clashFileName : t.clashDropTitle}</strong>
          <small>{t.clashDropSub}</small>
        </label>

        <label class="field">
          {t.clashPasteLabel}
          <textarea
            rows="6"
            bind:value={clashYamlText}
            placeholder="rules:&#10;  - DOMAIN-SUFFIX,claude.ai,🚀 Smart Auto&#10;  - DOMAIN-SUFFIX,ru,DIRECT&#10;  - MATCH,DIRECT"
            oninput={() => (clashReport = null)}
          ></textarea>
        </label>

        <div class="gen-mode-tabs" role="tablist" aria-label="Target backend">
          <button
            type="button"
            class="gen-mode-tab"
            class:active={clashProxyAction === 'zapret2'}
            onclick={() => {
              clashProxyAction = 'zapret2';
              clashReport = null;
            }}
          >
            {t.clashTargetZapret}
          </button>
          <button
            type="button"
            class="gen-mode-tab"
            class:active={clashProxyAction === 'mihomo'}
            onclick={() => {
              clashProxyAction = 'mihomo';
              clashReport = null;
            }}
          >
            {t.clashTargetMihomo}
          </button>
        </div>

        <div class="gen-mode-tabs" role="tablist" aria-label="Import mode">
          <button
            type="button"
            class="gen-mode-tab"
            class:active={clashImportMode === 'replace'}
            onclick={() => (clashImportMode = 'replace')}
          >
            {t.clashModeReplace}
          </button>
          <button
            type="button"
            class="gen-mode-tab"
            class:active={clashImportMode === 'merge'}
            onclick={() => (clashImportMode = 'merge')}
          >
            {t.clashModeMerge}
          </button>
        </div>

        <div class="group" style="margin-bottom:10px">
          <div class="item">
            <div class="spacer">
              <strong>{t.clashApplyDnsTitle}</strong>
              <small>{t.clashApplyDnsSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={clashApplyDns}
              aria-label={t.clashApplyDnsTitle}
              class="switch"
              class:on={clashApplyDns}
              onclick={() => (clashApplyDns = !clashApplyDns)}
            ></button>
          </div>
        </div>

        <button
          type="button"
          class="pill"
          disabled={clashBusy || !connected}
          onclick={() => void runClashYamlImport(false)}
        >
          {clashBusy ? t.clashParsingBtn : t.clashParseBtn}
        </button>

        {#if clashReport}
          <div class="tgws-stats">
            <div class="tgws-stat">
              <small>{t.clashStatConverted}</small>
              <strong>{clashReport.converted_count}</strong>
            </div>
            <div class="tgws-stat">
              <small>{t.clashStatDefault}</small>
              <strong>{clashReport.default_action ? actionLabel(clashReport.default_action) : '—'}</strong>
            </div>
            <div class="tgws-stat">
              <small>PROCESS-NAME</small>
              <strong>{clashReport.skipped_process_count > 0 ? `${clashReport.skipped_process_count}` : 'OK'}</strong>
            </div>
            <div class="tgws-stat">
              <small>{t.clashStatDns}</small>
              <strong>{clashReport.suggested_dns_mode ? dnsLabel(clashReport.suggested_dns_mode) : '—'}</strong>
            </div>
          </div>

          {#if clashReport.warnings.length > 0}
            <div class="clash-warns">
              {#each clashReport.warnings as warn, idx (idx)}
                <div class="clash-warn">{warn}</div>
              {/each}
            </div>
          {/if}

          {#if clashReport.rules.length > 0}
            <div class="clash-preview">
              {#each clashReport.rules.slice(0, 20) as rule (rule.id)}
                <div class="clash-preview-row">
                  <span>{ruleTargetText(rule)}</span>
                  <span class="rule-chip" data-action={rule.action}>{actionLabel(rule.action)}</span>
                </div>
              {/each}
              {#if clashReport.rules.length > 20}
                <div class="clash-preview-more">… +{clashReport.rules.length - 20}</div>
              {/if}
            </div>
          {/if}

          <button
            type="button"
            class="pill primary"
            disabled={clashBusy || clashReport.converted_count === 0}
            onclick={() => void runClashYamlImport(true)}
          >
            {t.clashApplyCountBtn.replace('{count}', String(clashReport.converted_count))}
          </button>
        {/if}
      {:else if activeSheet === 'coreUpdate'}
        <p class="sheet-note">{t.coreUpdateNote}</p>

        <div class="group" style="margin-bottom:10px">
          <div class="item">
            <div class="spacer">
              <strong>{t.coreStatusLabel}</strong>
              <small>{coreBinaryPath ?? t.coreStatusNotInstalled}</small>
            </div>
            <span class="tag" class:good={coreInstalled}>
              {coreInstalled ? (coreInstalledTag ?? 'OK') : t.bentoEngineMissing}
            </span>
          </div>
          {#if coreInstalledSha256}
            <div class="item">
              <div class="spacer">
                <strong>{t.coreShaVerified}</strong>
                <small style="font-family:var(--font-mono);word-break:break-all">{coreInstalledSha256}</small>
              </div>
            </div>
          {/if}
        </div>

        <label class="field">
          {t.coreRepoLabel}
          <input
            type="text"
            bind:value={coreRepoInput}
            placeholder="Haruxa/nexus-core"
          />
        </label>

        <label class="field">
          {t.coreTagLabel}
          <input
            type="text"
            bind:value={coreTagInput}
            placeholder="latest"
          />
        </label>

        <button
          type="button"
          class="pill primary"
          disabled={coreDownloading || !tauriAvailable}
          onclick={() => void downloadCoreFromGithub()}
        >
          {coreDownloading
            ? t.coreDownloadingBtn
            : coreInstalled
              ? t.coreUpdateBtn
              : t.coreDownloadBtn}
        </button>
      {:else if activeSheet === 'language'}
        <div class="group">
          {#each LANGUAGES as option (option.code)}
            <button
              type="button"
              class="item"
              onclick={() => setLanguage(option.code)}
            >
              <div class="spacer">
                <strong>{option.nativeName}</strong>
                <small>{option.englishName}</small>
              </div>
              <span class="tag" class:good={lang === option.code}>
                {lang === option.code ? '✓' : option.code.toUpperCase()}
              </span>
            </button>
          {/each}
        </div>
      {:else if activeSheet === 'doctor'}
        {#if doctorLoading}
          <div class="m3-hero">
            <span class="m3-hero-badge" aria-hidden="true">
              <svg class="ico" viewBox="0 0 24 24">
                <path d="M22 12h-4l-3 7-6-14-3 7H2" />
              </svg>
            </span>
            <div class="spacer">
              <strong class="m3-hero-title">{s.doctorChecking}</strong>
              <small class="m3-hero-sub">{s.doctorNote}</small>
            </div>
          </div>
          <div class="m3-progress" role="progressbar" aria-label={s.doctorChecking}>
            <div class="m3-progress-bar"></div>
          </div>
        {:else if doctorReport}
          <div
            class="m3-hero"
            class:tone-ok={doctorSummary.overall === 'ok'}
            class:tone-warn={doctorSummary.overall === 'warning'}
            class:tone-err={doctorSummary.overall === 'error'}
          >
            <span class="m3-hero-badge morph" aria-hidden="true">
              {#if doctorSummary.overall === 'ok'}
                <svg class="ico" viewBox="0 0 24 24">
                  <path d="M12 3 4 6v6c0 5 3.4 8.5 8 9.8 4.6-1.3 8-4.8 8-9.8V6l-8-3Z" />
                  <path d="m8.8 12.2 2.2 2.2 4.4-4.4" />
                </svg>
              {:else if doctorSummary.overall === 'warning'}
                <svg class="ico" viewBox="0 0 24 24">
                  <path d="M12 3 2.5 20h19L12 3Z" />
                  <path d="M12 10v4M12 17h.01" />
                </svg>
              {:else}
                <svg class="ico" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5M12 16h.01" />
                </svg>
              {/if}
            </span>
            <div class="spacer">
              <strong class="m3-hero-title">
                {doctorSummary.overall === 'ok'
                  ? t.doctorSummaryOk
                  : doctorSummary.overall === 'warning'
                    ? t.doctorSummaryWarn
                    : t.doctorSummaryErr}
              </strong>
              <div class="doc-meta-pills">
                <span class="doc-chip">
                  {doctorSummary.okCount}/{doctorSummary.total} OK
                </span>
                <span class="doc-chip">
                  {doctorReport.privilege_status === 'elevated'
                    ? s.doctorPrivElevated
                    : doctorReport.privilege_status === 'standard_user'
                      ? s.doctorPrivStandard
                      : s.doctorPrivUnknown}
                </span>
              </div>
            </div>
            <button
              type="button"
              class="m3-rerun-btn"
              aria-label={t.doctorRerunAria}
              title={t.doctorRerunAria}
              onclick={() => void executeDoctor()}
            >
              <svg class="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
            </button>
          </div>

          <div class="m3-list doc-list">
            {#each doctorReport.items as item (item.id)}
              <div class="m3-list-row doc-row" data-sev={item.severity}>
                <span class="doc-sev-ico" data-sev={item.severity} aria-hidden="true">
                  {#if item.severity === 'ok'}
                    <svg class="ico" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                  {:else if item.severity === 'warning'}
                    <svg class="ico" viewBox="0 0 24 24"><path d="M12 8v5M12 16h.01" /></svg>
                  {:else if item.severity === 'error'}
                    <svg class="ico" viewBox="0 0 24 24"><path d="M7 7 17 17M17 7 7 17" /></svg>
                  {:else}
                    <svg class="ico" viewBox="0 0 24 24"><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4M12 17h.01" /></svg>
                  {/if}
                </span>
                <div class="spacer">
                  <strong>{item.summary}</strong>
                  <small class="doc-evidence">{item.evidence}</small>
                </div>
                <span class="doc-sev-tag" data-sev={item.severity}>
                  {item.severity === 'ok'
                    ? 'OK'
                    : item.severity === 'warning'
                      ? 'WARN'
                      : item.severity === 'error'
                        ? 'ERR'
                        : '—'}
                </span>
              </div>
            {/each}
          </div>
        {:else}
          <p class="sheet-note">{s.doctorEmpty}</p>
          <button type="button" class="pill primary" onclick={() => void executeDoctor()}>
            {t.doctorRerunAria}
          </button>
        {/if}
      {:else if activeSheet === 'history'}
        <p class="sheet-note">{s.historyNote}</p>
        <button type="button" class="pill primary" onclick={() => void createManualSnapshot()}>
          {s.historySaveNowBtn}
        </button>
        {#if snapshots.length === 0}
          <p class="sheet-note" style="margin-top:10px">{s.historyEmpty}</p>
        {:else}
          <div class="group" style="margin-top:10px">
            {#each snapshots as snap (snap.id)}
              <div class="item">
                <div class="spacer">
                  <strong>{s.historyVersionPrefix} #{snap.revision} · {snap.note}</strong>
                  <small>{snap.integrity === 'valid' ? s.historyIntegrityOk : s.historyIntegrityBad}</small>
                </div>
                <button
                  type="button"
                  class="tag"
                  disabled={snap.integrity !== 'valid'}
                  onclick={() => void restoreSnapshotById(snap.id)}
                >
                  {s.historyRestoreBtn}
                </button>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'explain'}
        <p class="sheet-note">{s.explainNote}</p>
        <label class="field">
          {s.explainSiteLabel}
          <input bind:value={explainDomain} placeholder="youtube.com" />
        </label>
        <label class="field">
          {s.explainAppLabel}
          <input bind:value={explainApp} placeholder="RobloxPlayerBeta.exe" />
        </label>
        <label class="field">
          {s.explainPortLabel}
          <input type="number" bind:value={explainPort} min="1" max="65535" />
        </label>
        <button type="button" class="pill primary" onclick={() => void runRuleExplain()}>
          {s.explainCheckBtn}
        </button>
        {#if explainResult}
          <div class="group" style="margin-top:10px">
            <div class="item">
              <div class="spacer">
                <strong>{s.explainResultPrefix} {actionLabel(explainResult.action as RuleAction)}</strong>
                <small>
                  {explainResult.fallback_used
                    ? s.explainFallbackUsed
                    : s.explainMatchedRule.replace('{id}', explainResult.matched_rule_id ?? '')}
                </small>
              </div>
            </div>
          </div>
        {/if}
      {:else if activeSheet === 'advanced'}
        <p class="sheet-note">{s.advancedNote}</p>
        <div class="group">
          <button type="button" class="item" onclick={() => (activeSheet = 'dns')}>
            <div class="spacer">
              <strong>{s.advDnsTitle}</strong>
              <small>{s.advDnsSub}</small>
            </div>
            <span class="tag">{dnsLabel(currentDns)}</span>
          </button>
          <button type="button" class="item" onclick={() => (activeSheet = 'explain')}>
            <div class="spacer">
              <strong>{s.advExplainTitle}</strong>
              <small>{s.advExplainSub}</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button
            type="button"
            class="item"
            onclick={() => {
              if (importedProfiles.length >= 2) {
                studioBase = importedProfiles[0].name;
                studioTarget = importedProfiles[1].name;
              }
              studioDiffResult = null;
              studioLuaResult = null;
              studioLuaError = null;
              activeSheet = 'studio';
            }}
          >
            <div class="spacer">
              <strong>{s.advStudioTitle}</strong>
              <small>{s.advStudioSub}</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button
            type="button"
            class="item"
            onclick={() => {
              labReport = null;
              activeSheet = 'packetLab';
              void runPacketLabReplay();
            }}
          >
            <div class="spacer">
              <strong>{s.advLabTitle}</strong>
              <small>{s.advLabSub}</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button
            type="button"
            class="item"
            onclick={() => {
              activeSheet = 'memory';
              void loadNetworkMemory();
            }}
          >
            <div class="spacer">
              <strong>{s.advMemoryTitle}</strong>
              <small>{s.advMemorySub}</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button
            type="button"
            class="item"
            onclick={() => {
              activeSheet = 'radar';
              void loadRadarConsent();
            }}
          >
            <div class="spacer">
              <strong>{s.advRadarTitle}</strong>
              <small>{s.advRadarSub}</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button
            type="button"
            class="item"
            onclick={() => {
              hybridResult = null;
              hybridError = null;
              activeSheet = 'hybridChecker';
              void runHybridValidation();
            }}
          >
            <div class="spacer">
              <strong>{s.advHybridTitle}</strong>
              <small>{s.advHybridSub}</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <button
            type="button"
            class="item"
            onclick={() => {
              activeSheet = 'plugins';
              void loadPluginPolicy();
            }}
          >
            <div class="spacer">
              <strong>{s.advPluginsTitle}</strong>
              <small>{s.advPluginsSub}</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
      {:else if activeSheet === 'hybridChecker'}
        <p class="sheet-note">{s.hybridNote}</p>
        <div class="group">
          <div class="item">
            <div class="spacer">
              <strong>{s.hybridZapretTitle}</strong>
              <small>{s.hybridZapretSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hybridZapret2}
              aria-label="Zapret2"
              class="switch"
              class:on={hybridZapret2}
              onclick={() => {
                hybridZapret2 = !hybridZapret2;
                void runHybridValidation();
              }}
            ></button>
          </div>
          <div class="item">
            <div class="spacer">
              <strong>{s.hybridMihomoTitle}</strong>
              <small>{s.hybridMihomoSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hybridMihomo}
              aria-label="Mihomo"
              class="switch"
              class:on={hybridMihomo}
              onclick={() => {
                hybridMihomo = !hybridMihomo;
                void runHybridValidation();
              }}
            ></button>
          </div>
          <div class="item">
            <div class="spacer">
              <strong>{s.hybridTunTitle}</strong>
              <small>{s.hybridTunSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hybridMihomoTun}
              aria-label="Mihomo TUN"
              class="switch"
              class:on={hybridMihomoTun}
              onclick={() => {
                hybridMihomoTun = !hybridMihomoTun;
                void runHybridValidation();
              }}
            ></button>
          </div>
          <div class="item">
            <div class="spacer">
              <strong>{s.hybridVmTitle}</strong>
              <small>{s.hybridVmSub}</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hybridVmVerified}
              aria-label="VM verified"
              class="switch"
              class:on={hybridVmVerified}
              onclick={() => {
                hybridVmVerified = !hybridVmVerified;
                void runHybridValidation();
              }}
            ></button>
          </div>
        </div>
        <label class="field">
          {s.hybridPortLabel}
          <input
            type="number"
            bind:value={hybridProxyPort}
            min="1"
            max="65535"
            onchange={() => void runHybridValidation()}
          />
        </label>
        <button type="button" class="pill primary" onclick={() => void runHybridValidation()}>
          {s.hybridCheckBtn}
        </button>
        {#if hybridResult}
          <div class="group" style="margin-top:10px">
            <div class="item">
              <div class="spacer">
                <strong>{s.hybridNoConflicts} {hybridResult.mode_summary}</strong>
                {#if hybridResult.warnings.length > 0}
                  <small>{hybridResult.warnings[0]}</small>
                {/if}
              </div>
              <span class="tag good">{s.ok}</span>
            </div>
          </div>
        {:else if hybridError}
          <div class="group" style="margin-top:10px">
            <div class="item">
              <div class="spacer">
                <strong>{s.hybridBlockedTitle}</strong>
                <small>{hybridError}</small>
              </div>
              <span class="tag">{s.hybridConflictTag}</span>
            </div>
          </div>
        {/if}
      {:else if activeSheet === 'gamingGuard'}
        <p class="sheet-note">
          {selectedEngine === 'nexus_engine' ? s.gamingNativeNote : s.gamingNote}
        </p>
        {#if selectedEngine === 'nexus_engine'}
          <button
            type="button"
            class="pill primary"
            style="margin-top:0;margin-bottom:10px"
            onclick={() => openNewRuleSheet('app')}
          >
            {s.gamingOpenRulesBtn}
          </button>
        {/if}
        <label class="field">
          {s.gamingCidrLabel}
          <input bind:value={gamingCidr} placeholder="198.51.100.0/24" />
        </label>
        <label class="field">
          {s.gamingPortLabel}
          <input type="number" bind:value={gamingPort} min="1" max="65535" />
        </label>
        <label class="field">
          {s.gamingExeLabel}
          <input bind:value={gamingApp} placeholder="cs2.exe" />
        </label>
        <button type="button" class="pill primary" onclick={() => void runGamingGuardPreview()}>
          {s.gamingCheckBtn}
        </button>
        {#if gamingPreview}
          <div class="group" style="margin-top:10px">
            {#each gamingPreview.direct_rules as r (r.id)}
              <div class="item">
                <div class="spacer">
                  <strong>{s.gamingRuleTitle.replace('{id}', r.id)}</strong>
                  <small>
                    {s.gamingRuleSub
                      .replace('{cidr}', r.ip_cidr ?? s.gamingAny)
                      .replace('{port}', String(r.port ?? s.gamingAny))}
                  </small>
                </div>
                <span class="tag good">{t.actionDirect}</span>
              </div>
            {/each}
            {#each gamingPreview.warnings as w (w.exclusion_id)}
              <div class="item">
                <div class="spacer">
                  <strong>{s.gamingExeUnsupportedTitle}</strong>
                  <small>{s.gamingExeUnsupportedSub}</small>
                </div>
                <span class="tag">{s.important}</span>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'studio'}
        <p class="sheet-note">{s.studioNote}</p>
        {#if importedProfiles.length >= 2}
          <label class="field">
            {s.studioFirstLabel}
            <select bind:value={studioBase}>
              {#each importedProfiles as p (p.name)}
                <option value={p.name}>{p.name}</option>
              {/each}
            </select>
          </label>
          <label class="field">
            {s.studioSecondLabel}
            <select bind:value={studioTarget}>
              {#each importedProfiles as p (p.name)}
                <option value={p.name}>{p.name}</option>
              {/each}
            </select>
          </label>
          <button type="button" class="pill primary" onclick={() => void runStudioDiff()}>
            {s.studioDiffBtn}
          </button>
          {#if studioDiffResult}
            <div class="group" style="margin-top:8px">
              <div class="item">
                <div class="spacer">
                  <strong>{studioDiffResult.from_name} → {studioDiffResult.to_name}</strong>
                  <small>
                    {s.studioArgsFiles
                      .replace('{aa}', String(studioDiffResult.added_args.length))
                      .replace('{ra}', String(studioDiffResult.removed_args.length))
                      .replace('{af}', String(studioDiffResult.added_files.length))
                      .replace('{rf}', String(studioDiffResult.removed_files.length))}
                  </small>
                </div>
              </div>
            </div>
          {/if}
        {:else}
          <p class="sheet-note">{s.studioDownloadFirst}</p>
        {/if}
        <label class="field" style="margin-top:12px">
          {s.studioLuaLabel}
          <textarea rows="3" bind:value={studioLuaSource}></textarea>
        </label>
        <button type="button" class="pill" onclick={() => void runStudioLuaCheck()}>
          {s.studioLuaCheckBtn}
        </button>
        {#if studioLuaResult}
          <p class="sheet-note" style="margin-top:8px">
            <strong>{s.studioLuaSafe.replace('{bytes}', String(studioLuaResult.bytes))}</strong> {studioLuaResult.note}
          </p>
        {:else if studioLuaError}
          <p class="sheet-note" style="margin-top:8px">
            <strong>{s.studioLuaBlocked}</strong> {studioLuaError}
          </p>
        {/if}
      {:else if activeSheet === 'packetLab'}
        <p class="sheet-note">{s.labNote}</p>
        <button type="button" class="pill primary" onclick={() => void runPacketLabReplay()}>
          {s.labRunBtn}
        </button>
        {#if labReport}
          <div class="group" style="margin-top:10px">
            <div class="item">
              <div class="spacer">
                <strong>
                  {s.labMatched
                    .replace('{ok}', String(labReport.matched_expected))
                    .replace('{total}', String(labReport.total_fixtures))}
                </strong>
                <small>{s.labHashPrefix} {labReport.scenario_sha256.slice(0, 14)}…</small>
              </div>
              <span class="tag good">
                {labReport.matched_expected}/{labReport.total_fixtures}
              </span>
            </div>
            {#each labReport.mismatches as m (m)}
              <div class="item">
                <div class="spacer">
                  <strong>{s.labMismatch}</strong>
                  <small>{m}</small>
                </div>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'memory'}
        <p class="sheet-note">{s.memoryNote}</p>
        {#if memoryRecords.length === 0}
          <p class="sheet-note">{s.memoryEmpty}</p>
        {:else}
          <div class="group">
            {#each memoryRecords as rec (`${rec.network_alias}-${rec.profile_name}`)}
              <div class="item">
                <div class="spacer">
                  <strong>{rec.network_alias} · {rec.profile_name}</strong>
                  <small>
                    {s.memoryStats
                      .replace('{ok}', String(rec.success_count))
                      .replace('{fail}', String(rec.failure_count))}
                  </small>
                </div>
                <span class="tag">{rec.backend_id}</span>
              </div>
            {/each}
          </div>
        {/if}
        <button type="button" class="pill" onclick={() => void clearAllMemory()}>
          {s.memoryClearBtn}
        </button>
      {:else if activeSheet === 'radar'}
        <p class="sheet-note">{s.radarNote}</p>
        <div class="group">
          <div class="item">
            <div class="spacer">
              <strong>{s.radarToggleTitle}</strong>
              <small>
                {s.radarToggleSub
                  .replace('{cohort}', String(radarConsent?.min_cohort_size ?? 50))
                  .replace('{days}', String(radarConsent?.max_retention_days ?? 30))}
              </small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={radarConsent?.opted_in ?? false}
              aria-label="Radar opt-in"
              class="switch"
              class:on={radarConsent?.opted_in ?? false}
              onclick={() => void toggleRadarConsent()}
            ></button>
          </div>
        </div>
      {:else if activeSheet === 'plugins'}
        <p class="sheet-note">{s.pluginsNote}</p>
        {#if pluginPolicy}
          <div class="group">
            <div class="item">
              <div class="spacer">
                <strong>{s.pluginsUntrustedTitle}</strong>
                <small>{s.pluginsUntrustedSub}</small>
              </div>
              <span class="tag">{pluginPolicy.allow_untrusted ? s.pluginsAllowed : s.pluginsDenied}</span>
            </div>
            <div class="item">
              <div class="spacer">
                <strong>{s.pluginsTrustedTitle}</strong>
                <small>{s.pluginsTrustedSub}</small>
              </div>
            </div>
            <div class="item">
              <div class="spacer">
                <strong>{s.pluginsQuotaTitle}</strong>
                <small>
                  {s.pluginsQuotaSub
                    .replace('{mb}', String(Math.round(pluginPolicy.max_quota.max_memory_bytes / 1024 / 1024)))
                    .replace('{ms}', String(pluginPolicy.max_quota.max_execution_ms))}
                </small>
              </div>
            </div>
          </div>
        {/if}
      {:else if activeSheet === 'generator'}
        <div class="gen-mode-tabs" role="tablist" aria-label="Generator mode">
          <button
            type="button"
            role="tab"
            aria-selected={genMode === 'simple'}
            class="gen-mode-tab"
            class:active={genMode === 'simple'}
            onclick={() => (genMode = 'simple')}
          >
            {s.genTabSimple}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={genMode === 'advanced'}
            class="gen-mode-tab"
            class:active={genMode === 'advanced'}
            onclick={() => {
              genMode = 'advanced';
              void previewGeneratedStrategy();
            }}
          >
            {s.genTabAdvanced}
          </button>
        </div>

        {#if genMode === 'simple'}
          <p class="sheet-note">{s.genSimpleNote}</p>

          <button
            type="button"
            class="pill primary"
            disabled={genBusy}
            onclick={() => void runSmartPackGenerator()}
          >
            {genBusy ? s.genSmartPackBusy : s.genSmartPackBtn}
          </button>

          {#if smartPack.length > 0}
            <div class="section-head"><b>{s.genReadyVariants}</b></div>
            <div class="group">
              {#each smartPack as item (item.profile.name)}
                <div class="item">
                  <div class="spacer">
                    <strong>{item.profile.name}</strong>
                    <small>{item.blocks_summary.slice(0, 2).join(' · ')}</small>
                  </div>
                  <button
                    type="button"
                    class="tag good"
                    disabled={genBusy}
                    onclick={() => void saveAndApplyStrategy(item.spec)}
                  >
                    {s.apply}
                  </button>
                </div>
              {/each}
            </div>
          {/if}

          <div class="section-head"><b>{s.genOrGoal}</b></div>
          <div class="gen-preset-grid" role="group" aria-label={s.genOrGoal}>
            <button
              type="button"
              class="gen-preset-card"
              class:active={genPreset === 'balanced'}
              onclick={() => applyGeneratorPreset('balanced')}
            >
              <strong>{s.genPresetBalanced}</strong>
              <small>{s.genPresetBalancedSub}</small>
            </button>
            <button
              type="button"
              class="gen-preset-card"
              class:active={genPreset === 'aggressive_tspu'}
              onclick={() => applyGeneratorPreset('aggressive_tspu')}
            >
              <strong>{s.genPresetTspu}</strong>
              <small>{s.genPresetTspuSub}</small>
            </button>
            <button
              type="button"
              class="gen-preset-card"
              class:active={genPreset === 'sni_shield'}
              onclick={() => applyGeneratorPreset('sni_shield')}
            >
              <strong>{s.genPresetSni}</strong>
              <small>{s.genPresetSniSub}</small>
            </button>
            <button
              type="button"
              class="gen-preset-card"
              class:active={genPreset === 'low_latency'}
              onclick={() => applyGeneratorPreset('low_latency')}
            >
              <strong>{s.genPresetPing}</strong>
              <small>{s.genPresetPingSub}</small>
            </button>
          </div>

          <div class="section-head"><b>{s.genWhatToOpen}</b></div>
          <div class="log-filters" role="group" aria-label="Services">
            <button
              type="button"
              class="log-chip"
              class:active={genYoutube}
              onclick={() => (genYoutube = !genYoutube)}
            >
              YouTube
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genDiscord}
              onclick={() => (genDiscord = !genDiscord)}
            >
              Discord
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genGeneral}
              onclick={() => (genGeneral = !genGeneral)}
            >
              {s.genChipGeneral}
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genGameFilter}
              onclick={() => (genGameFilter = !genGameFilter)}
            >
              {s.genChipGamePorts}
            </button>
          </div>

          <label class="field">
            {s.genCustomSitesLabel}
            <input bind:value={genDomainsText} placeholder="x.com, instagram.com, rutracker.org" />
          </label>

          <button
            type="button"
            class="pill primary"
            style="margin-top:4px"
            disabled={genBusy}
            onclick={() => void saveAndApplyStrategy(buildGeneratorSpec())}
          >
            {genBusy ? s.genCreating : s.genCreateApplyBtn}
          </button>
        {:else}
          <p class="sheet-note">{s.genAdvNote}</p>

          <div class="log-filters" role="group" aria-label="Base preset">
            <button
              type="button"
              class="log-chip"
              class:active={genPreset === 'balanced'}
              onclick={() => applyGeneratorPreset('balanced')}
            >
              {s.genPresetBalanced}
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genPreset === 'aggressive_tspu'}
              onclick={() => applyGeneratorPreset('aggressive_tspu')}
            >
              {s.genPresetTspu}
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genPreset === 'sni_shield'}
              onclick={() => applyGeneratorPreset('sni_shield')}
            >
              {s.genPresetSni}
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genPreset === 'low_latency'}
              onclick={() => applyGeneratorPreset('low_latency')}
            >
              {s.genPresetPing}
            </button>
          </div>

          <label class="field">
            {s.genNameLabel}
            <input bind:value={genName} placeholder={s.genNamePlaceholder} />
          </label>

          <label class="field">
            {s.genTlsLabel}
            <select
              bind:value={genTls}
              onchange={() => {
                genPreset = 'custom';
                void previewGeneratedStrategy();
              }}
            >
              <option value="multisplit">{s.genTlsMultisplit}</option>
              <option value="fake_seq_multisplit">{s.genTlsFakeSeq}</option>
              <option value="host_fake_split">{s.genTlsHostFake}</option>
              <option value="fake_tls">{s.genTlsFakeTls}</option>
              <option value="multidisorder">{s.genTlsMultidisorder}</option>
            </select>
          </label>

          <label class="field">
            {s.genQuicLabel}
            <select
              bind:value={genQuic}
              onchange={() => {
                genPreset = 'custom';
                void previewGeneratedStrategy();
              }}
            >
              <option value="standard_fake">{s.genQuicStandard}</option>
              <option value="dual_fake_udplen">{s.genQuicDual}</option>
              <option value="disabled">{s.genQuicDisabled}</option>
            </select>
          </label>

          <label class="field">
            {s.genYtWsLabel}
            <select
              bind:value={genYoutubeWs}
              onchange={() => {
                genPreset = 'custom';
                void previewGeneratedStrategy();
              }}
            >
              <option value="ws-disorder">WS Disorder (pos=1,midsld)</option>
              <option value="ws-disorder2">WS Disorder 2 (pos=2,midsld)</option>
              <option value="ws-fake">WS Fake (blob=gz, repeats=11)</option>
              <option value="disabled">{s.genYtWsDisabled}</option>
            </select>
          </label>

          <div class="gen-params-row-3">
            <label class="field">
              Repeats (1–12)
              <input
                type="number"
                min="1"
                max="12"
                bind:value={genRepeats}
                onchange={() => {
                  genPreset = 'custom';
                  void previewGeneratedStrategy();
                }}
              />
            </label>
            <label class="field">
              Split pos (1–128)
              <input
                type="number"
                min="1"
                max="128"
                bind:value={genSplitPos}
                onchange={() => {
                  genPreset = 'custom';
                  void previewGeneratedStrategy();
                }}
              />
            </label>
            <label class="field">
              SeqOvl (0–1400)
              <input
                type="number"
                min="0"
                max="1400"
                bind:value={genSeqovl}
                onchange={() => {
                  genPreset = 'custom';
                  void previewGeneratedStrategy();
                }}
              />
            </label>
          </div>

          <label class="field">
            {s.genCustomDomainsAdvLabel}
            <input bind:value={genDomainsText} placeholder="x.com, instagram.com, rutracker.org" />
          </label>

          <div class="group" style="margin-top:6px">
            <div class="item">
              <div class="spacer"><strong>YouTube</strong><small>googlevideo + list-google</small></div>
              <button
                type="button"
                role="switch"
                aria-checked={genYoutube}
                aria-label="YouTube"
                class="switch"
                class:on={genYoutube}
                onclick={() => {
                  genYoutube = !genYoutube;
                  void previewGeneratedStrategy();
                }}
              ></button>
            </div>
            <div class="item">
              <div class="spacer"><strong>Discord</strong><small>{s.genDiscordSub}</small></div>
              <button
                type="button"
                role="switch"
                aria-checked={genDiscord}
                aria-label="Discord"
                class="switch"
                class:on={genDiscord}
                onclick={() => {
                  genDiscord = !genDiscord;
                  void previewGeneratedStrategy();
                }}
              ></button>
            </div>
            <div class="item">
              <div class="spacer"><strong>{s.genGeneralTitle}</strong><small>list-general + ipset-all</small></div>
              <button
                type="button"
                role="switch"
                aria-checked={genGeneral}
                aria-label={s.genGeneralTitle}
                class="switch"
                class:on={genGeneral}
                onclick={() => {
                  genGeneral = !genGeneral;
                  void previewGeneratedStrategy();
                }}
              ></button>
            </div>
            <div class="item">
              <div class="spacer"><strong>{s.genGameFilterTitle}</strong><small>{s.genGameFilterSub}</small></div>
              <button
                type="button"
                role="switch"
                aria-checked={genGameFilter}
                aria-label={s.genGameFilterTitle}
                class="switch"
                class:on={genGameFilter}
                onclick={() => {
                  genGameFilter = !genGameFilter;
                  void previewGeneratedStrategy();
                }}
              ></button>
            </div>
          </div>

          {#if genPreview}
            <div class="group" style="margin-top:8px">
              <button
                type="button"
                class="item"
                onclick={() => (genShowRawArgs = !genShowRawArgs)}
              >
                <div class="spacer">
                  <strong>{s.genPreviewFlags.replace('{count}', String(genPreview.profile.args.length))}</strong>
                  <small>{genPreview.blocks_summary.join(' · ')}</small>
                </div>
                <span class="tag">{genShowRawArgs ? s.genHide : s.genFlags}</span>
              </button>
            </div>
            {#if genShowRawArgs}
              <pre class="gen-raw-args">{genPreview.profile.args.join('\n')}</pre>
            {/if}
          {/if}

          <div class="tour-actions">
            <button
              type="button"
              class="pill"
              disabled={genBusy}
              onclick={() => void previewGeneratedStrategy()}
            >
              {s.genRefreshBtn}
            </button>
            <button
              type="button"
              class="pill primary"
              disabled={genBusy}
              onclick={() => void saveAndApplyStrategy(buildGeneratorSpec())}
            >
              {s.genSaveApplyBtn}
            </button>
          </div>
        {/if}
      {:else if activeSheet === 'tour'}
        <p class="tour-body">{tourSteps[tourStep].body}</p>
        <p class="tour-hint">{tourSteps[tourStep].hint}</p>
        <div class="tour-dots" aria-hidden="true">
          {#each tourSteps as step, idx (step.id)}
            <span class="tour-dot" class:active={idx === tourStep}></span>
          {/each}
        </div>
        <div class="tour-actions">
          {#if tourStep > 0}
            <button
              type="button"
              class="pill"
              onclick={() => (tourStep = clampTourStep(tourStep - 1))}
            >
              {t.tourBack}
            </button>
          {:else}
            <button type="button" class="pill" onclick={finishTour}>
              {t.close}
            </button>
          {/if}

          {#if tourStep < tourSteps.length - 1}
            <button
              type="button"
              class="pill primary"
              onclick={() => (tourStep = clampTourStep(tourStep + 1))}
            >
              {t.tourNext}
            </button>
          {:else}
            <button type="button" class="pill primary" onclick={finishTour}>
              {t.tourFinish}
            </button>
          {/if}
        </div>
      {:else}
        <p class="sheet-note">{t.aboutBody}</p>
        <button type="button" class="pill primary" onclick={() => (activeSheet = null)}>
          {t.understood}
        </button>
      {/if}
        </div>
        <ExpressiveScrollbar
          target={sheetScrollEl}
          controlsId="sheetScroll"
          insetTop={6}
          insetBottom={18}
          insetRight={3}
          {reducedMotion}
        />
      </div>
    </div>
  </div>
{/if}

{#if toastVisible}
  <div class="toast show" role="status">{toastMessage}</div>
{/if}

<style>
  /* Material 3 Expressive UI stylesheet — semantic tokens, calm tonal hierarchy,
   * preserved frosted blur on floating chrome, zero neon/glow slop.
   */

  .ico {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.75;
    stroke-linecap: round;
    stroke-linejoin: round;
    flex: none;
    display: block;
  }

  .ico-filled {
    fill: currentColor;
    stroke: none;
  }

  .ico-active {
    stroke-width: 2.1;
  }

  .shell {
    position: relative;
    isolation: isolate;
    container-type: inline-size;
    width: 100%;
    height: 100%;
    min-height: 0;
    display: flex;
    flex-direction: column;
    background: var(--md-sys-color-surface);
    border: 1px solid var(--md-sys-color-outline-variant);
    overflow: hidden;
    animation: window-in 320ms var(--md-sys-motion-spatial-default) both;
    transition:
      background 280ms var(--md-sys-motion-effects-default),
      border-color 280ms var(--md-sys-motion-effects-default);
  }

  /* Subtle top/bottom edge scrims so scrolled text never peeks in the 10px outer gap while preserving full blur behind bars */
  .shell::before,
  .shell::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    height: 18px;
    z-index: 5;
    pointer-events: none;
  }

  .shell::before {
    top: 0;
    background: linear-gradient(180deg, var(--md-sys-color-surface) 0%, transparent 100%);
  }

  .shell::after {
    bottom: 0;
    background: linear-gradient(0deg, var(--md-sys-color-surface) 0%, transparent 100%);
  }

  @keyframes window-in {
    from {
      opacity: 0;
      transform: translateY(8px) scale(0.985);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  :global(button) {
    position: relative;
    overflow: hidden;
    transition:
      background-color 160ms var(--md-sys-motion-effects-fast),
      border-color 160ms var(--md-sys-motion-effects-fast),
      color 160ms var(--md-sys-motion-effects-fast),
      transform 240ms var(--md-sys-motion-spatial-fast),
      border-radius 220ms var(--md-sys-motion-effects-default);
  }

  :global(button:active:not(.power):not(.tab):not(.iconbtn):not(.switch)) {
    transform: scale(0.975);
  }

  :global(.ripple) {
    position: absolute;
    pointer-events: none;
    z-index: 2;
    width: var(--rsize);
    height: var(--rsize);
    left: var(--rx);
    top: var(--ry);
    border-radius: 50%;
    background: currentColor;
    opacity: 0.12;
    transform: translate(-50%, -50%) scale(0);
    animation: ripple-out 480ms var(--md-sys-motion-effects-default) forwards;
  }

  @keyframes ripple-out {
    to {
      transform: translate(-50%, -50%) scale(1);
      opacity: 0;
    }
  }

  .page.active {
    animation: page-enter 280ms var(--md-sys-motion-effects-default) both;
  }

  .page.active > :global(*) {
    animation: element-enter 340ms var(--md-sys-motion-spatial-default) both;
  }

  .page.active > :global(*:nth-child(2)) {
    animation-delay: 32ms;
  }

  .page.active > :global(*:nth-child(3)) {
    animation-delay: 64ms;
  }

  .page.active > :global(*:nth-child(4)) {
    animation-delay: 96ms;
  }

  @keyframes page-enter {
    from {
      opacity: 0;
      transform: translateX(var(--slide, 10px));
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @keyframes element-enter {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  /* Floating M3 Expressive Top App Bar (frosted blur preserved) */
  .top {
    position: absolute;
    top: 10px;
    left: 12px;
    right: 12px;
    z-index: 6;
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 52px;
    padding: 6px 8px 6px 16px;
    border-radius: var(--md-sys-shape-corner-full);
    border: 1px solid var(--md-sys-glass-border);
    background: var(--md-sys-glass-surface);
    backdrop-filter: var(--md-sys-glass-blur);
    -webkit-backdrop-filter: var(--md-sys-glass-blur);
    box-shadow:
      var(--md-sys-elevation-floating),
      inset 0 1px 0 var(--md-sys-glass-highlight);
    user-select: none;
    -webkit-user-select: none;
    cursor: grab;
    transition:
      background-color 240ms var(--md-sys-motion-effects-default),
      border-color 240ms var(--md-sys-motion-effects-default);
  }

  .top:active {
    cursor: grabbing;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .brand-word {
    font-family: var(--font-expressive);
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1;
    color: var(--md-sys-color-on-surface);
  }

  .brand-dot {
    color: var(--md-sys-color-primary);
  }

  .version {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 11px;
    font-weight: 600;
    line-height: 1;
    letter-spacing: 0.02em;
    color: var(--md-sys-color-on-surface-variant);
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 7%, transparent);
    padding: 4px 8px;
    border-radius: var(--md-sys-shape-corner-full);
  }

  .spacer {
    flex: 1;
    min-width: 0;
  }

  .top-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* M3 Expressive Connected Window Button Group */
  .win-group {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 2px;
    border-radius: var(--md-sys-shape-corner-full);
    background: color-mix(in srgb, var(--md-sys-color-surface-container-highest) 68%, transparent);
  }

  .iconbtn {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 18px;
    color: var(--md-sys-color-on-surface-variant);
    cursor: pointer;
  }

  .iconbtn .ico {
    width: 18px;
    height: 18px;
  }

  .iconbtn:hover {
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent);
    color: var(--md-sys-color-on-surface);
  }

  .iconbtn:active {
    transform: scale(0.94);
    border-radius: 11px;
  }

  /* Tonal M3 Expressive icon button for theme toggle */
  .iconbtn.theme-btn {
    background: color-mix(in srgb, var(--md-sys-color-secondary-container) 56%, transparent);
    color: var(--md-sys-color-on-secondary-container);
  }

  .iconbtn.theme-btn:hover {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .win-group .iconbtn {
    width: 34px;
    height: 32px;
  }

  .win-group .win-min {
    border-radius: 16px 6px 6px 16px;
  }

  .win-group .win-close {
    border-radius: 6px 16px 16px 6px;
  }

  .win-group .iconbtn:active {
    border-radius: 10px;
  }

  .win-group .win-min:hover {
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 10%, transparent);
    color: var(--md-sys-color-on-surface);
  }

  .win-group .win-close:hover {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }

  main {
    min-height: 0;
    min-width: 0;
    flex: 1 1 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 68px 16px 84px;
    scrollbar-width: none;
  }

  main::-webkit-scrollbar {
    display: none;
  }

  /* Primary Expressive Hero Moment: organic morphing Power control */
  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 0 0 10px;
    gap: 4px;
  }

  .power {
    position: relative;
    isolation: isolate;
    width: 144px;
    height: 144px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--md-sys-color-on-primary);
    transition:
      transform 320ms var(--md-sys-motion-spatial-fast),
      color 220ms var(--md-sys-motion-effects-default);
  }

  .power:hover {
    transform: scale(1.025);
  }

  .power:active {
    transform: scale(0.93);
  }

  .orbit {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    fill: none;
    transform: rotate(-90deg);
  }

  .orbit-track {
    stroke: var(--md-sys-color-outline-variant);
    stroke-width: 1.25;
  }

  .orbit-segment {
    stroke: var(--md-sys-color-primary);
    stroke-width: 2.5;
    stroke-linecap: round;
    transform-origin: 80px 80px;
    animation: orbit-turn 24s linear infinite;
    transition: stroke 240ms var(--md-sys-motion-effects-default), opacity 240ms;
  }

  .blob {
    position: absolute;
    inset: 24px;
    background: var(--md-sys-color-primary);
    border-radius: 42% 58% 34% 66% / 58% 39% 61% 42%;
    animation: blob-morph 7.5s ease-in-out infinite alternate;
    transition:
      background-color 280ms var(--md-sys-motion-effects-default),
      border-radius 440ms var(--md-sys-motion-spatial-default),
      inset 380ms var(--md-sys-motion-spatial-default);
  }

  .power-glyph {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 56px;
    height: 56px;
    transition: transform 320ms var(--md-sys-motion-spatial-fast);
  }

  .power:hover .power-glyph {
    transform: scale(1.05);
  }

  .power:not(.on) .power-glyph {
    transform: scale(0.94);
  }

  .power-glyph svg {
    width: 44px;
    height: 44px;
  }

  .power:not(.on) {
    color: var(--md-sys-color-on-surface-variant);
  }

  .power:not(.on) .blob {
    inset: 28px;
    background: var(--md-sys-color-surface-container-highest);
    border-radius: 50%;
    animation: none;
  }

  .power:not(.on):hover .blob {
    inset: 26px;
    background: var(--md-sys-color-secondary-container);
    border-radius: 34%;
  }

  .power:not(.on):hover {
    color: var(--md-sys-color-on-secondary-container);
  }

  .power:not(.on):not(.busy) .orbit-segment {
    animation-play-state: paused;
    stroke: var(--md-sys-color-outline);
    opacity: 0.45;
    stroke-dasharray: 5 12;
  }

  .power.busy .orbit-segment {
    animation-duration: 1.8s;
  }

  @keyframes blob-morph {
    0% {
      border-radius: 42% 58% 34% 66% / 58% 39% 61% 42%;
      transform: rotate(-8deg);
    }
    40% {
      border-radius: 58% 42% 63% 37% / 37% 60% 40% 63%;
    }
    100% {
      border-radius: 37% 63% 50% 50% / 62% 41% 59% 38%;
      transform: rotate(12deg);
    }
  }

  @keyframes orbit-turn {
    to {
      transform: rotate(360deg);
    }
  }

  .status-title {
    font-family: var(--font-expressive);
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.15;
    color: var(--md-sys-color-on-surface);
  }

  .hero.off .status-title {
    color: var(--md-sys-color-on-surface-variant);
  }

  .status-line {
    color: var(--md-sys-color-on-surface-variant);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
    max-width: 100%;
    overflow-wrap: anywhere;
  }

  /* M3 Filled Tonal Card — Mode Selector */
  .mode-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    padding: 10px 14px;
    background: var(--md-sys-color-surface-container-high);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: var(--md-sys-shape-corner-xl);
    min-height: 58px;
  }

  .mode-card:hover {
    background: var(--md-sys-color-surface-container-highest);
  }

  .mode-card:active {
    border-radius: var(--md-sys-shape-corner-lg);
  }

  .mode-icon {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    color: var(--md-sys-color-on-secondary-container);
    border-radius: 12px;
    background: var(--md-sys-color-secondary-container);
    flex: none;
    transition: border-radius 240ms var(--md-sys-motion-effects-default);
  }

  .mode-card:hover .mode-icon {
    border-radius: 20px;
  }

  .chev {
    width: 18px;
    height: 18px;
    color: var(--md-sys-color-on-surface-variant);
    transition: transform 220ms var(--md-sys-motion-spatial-fast);
  }

  .item:hover .chev,
  .mode-card:hover .chev,
  .gen-banner:hover .chev {
    transform: translateX(2px);
  }

  .mode-card strong,
  .mode-card small {
    display: block;
  }

  .mode-card strong {
    font-family: var(--font-expressive);
    font-size: 14px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
  }

  .mode-card small {
    font-size: 12px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    margin-top: 2px;
  }

  /* Service Status Grid */
  .services {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 8px;
  }

  .service {
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 10px 8px;
    min-height: 72px;
    color: var(--md-sys-color-on-surface);
  }

  .service .ico {
    color: var(--md-sys-color-on-surface-variant);
    transition: color 160ms var(--md-sys-motion-effects-fast);
  }

  .service:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .service:hover .ico {
    color: var(--md-sys-color-primary);
  }

  .service:active {
    border-radius: var(--md-sys-shape-corner-md);
  }

  .svc-name {
    font-family: var(--font-expressive);
    font-size: 12px;
    font-weight: 700;
    line-height: 1.2;
  }

  .svc-state {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 500;
    color: var(--md-sys-color-on-surface-variant);
  }

  .svc-state::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
    flex: none;
  }

  .svc-state[data-state='healthy'] {
    color: var(--md-sys-color-success);
  }

  .svc-state[data-state='unavailable'] {
    color: var(--md-sys-color-error);
  }

  /* M3 Expressive Connected Tonal Button Group — 3 equal symmetrical columns */
  .home-foot {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin-top: 10px;
    gap: 4px;
  }

  .foot-btn {
    width: 100%;
    min-width: 0;
    height: 40px;
    padding: 0 8px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    background: var(--md-sys-color-surface-container-high);
    border: 1px solid var(--md-sys-color-outline-variant);
    color: var(--md-sys-color-on-surface);
    font-family: var(--font-expressive);
    font-size: 11.5px;
    font-weight: 700;
    white-space: nowrap;
  }

  .foot-btn:first-child {
    border-radius: 20px 8px 8px 20px;
  }

  .foot-btn:nth-child(2) {
    border-radius: 8px;
  }

  .foot-btn:last-child {
    border-radius: 8px 20px 20px 8px;
  }

  .foot-btn:hover {
    background: var(--md-sys-color-secondary-container);
    border-color: color-mix(in srgb, var(--md-sys-color-primary) 34%, var(--md-sys-color-outline-variant));
    color: var(--md-sys-color-on-secondary-container);
    border-radius: 20px;
  }

  .foot-btn:active {
    border-radius: 12px;
    transform: scale(0.97);
  }

  .foot-ico {
    width: 15px;
    height: 15px;
    color: var(--md-sys-color-primary);
    transition: color 160ms var(--md-sys-motion-effects-fast);
  }

  .foot-btn:hover .foot-ico {
    color: var(--md-sys-color-on-secondary-container);
  }

  .foot-count {
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 9px;
    display: inline-grid;
    place-items: center;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 10px;
    font-weight: 700;
    line-height: 1;
    background: color-mix(in srgb, var(--md-sys-color-primary) 18%, transparent);
    color: var(--md-sys-color-primary);
    transition:
      background-color 160ms var(--md-sys-motion-effects-fast),
      color 160ms var(--md-sys-motion-effects-fast);
  }

  .foot-btn:hover .foot-count {
    background: color-mix(in srgb, var(--md-sys-color-on-secondary-container) 16%, transparent);
    color: var(--md-sys-color-on-secondary-container);
  }


  h1 {
    font-family: var(--font-expressive);
    font-size: 24px;
    margin: 4px 0 0;
    letter-spacing: -0.025em;
    font-weight: 700;
    line-height: 1.2;
    color: var(--md-sys-color-on-surface);
  }

  .subtitle {
    margin: 4px 0 12px;
    font-size: 12px;
    font-weight: 400;
    line-height: 1.4;
    color: var(--md-sys-color-on-surface-variant);
  }

  .section-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 16px 4px 8px;
    font-family: var(--font-expressive);
    font-size: 13px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface-variant);
  }

  /* M3 Expressive Segmented List Group */
  .group {
    border-radius: 20px;
    overflow: hidden;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
  }

  .item {
    display: flex;
    width: 100%;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    text-align: left;
    min-height: 52px;
    color: var(--md-sys-color-on-surface);
  }

  .item + .item {
    border-top: 1px solid var(--md-sys-color-outline-variant);
  }

  button.item:hover {
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 6%, transparent);
  }

  .item strong {
    display: block;
    font-weight: 600;
    font-size: 13px;
    line-height: 1.3;
  }

  .item small {
    display: block;
    font-size: 11px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    margin-top: 2px;
    line-height: 1.35;
  }

  .tag {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 11px;
    font-weight: 600;
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface-variant);
    padding: 4px 8px;
    border-radius: var(--md-sys-shape-corner-sm);
    white-space: nowrap;
  }

  .tag.good {
    background: var(--md-sys-color-success-container);
    color: var(--md-sys-color-on-success-container);
  }

  /* M3 Switch */
  .switch {
    flex: none;
    width: 52px;
    height: 32px;
    background: var(--md-sys-color-surface-container-highest);
    border: 2px solid var(--md-sys-color-outline);
    border-radius: var(--md-sys-shape-corner-full);
    padding: 0 4px;
    display: flex;
    align-items: center;
    position: relative;
  }

  .switch::after {
    content: '';
    display: block;
    width: 16px;
    height: 16px;
    background: var(--md-sys-color-outline);
    border-radius: 50%;
    transform: translateX(2px);
    transition:
      transform 280ms var(--md-sys-motion-spatial-fast),
      width 220ms var(--md-sys-motion-spatial-fast),
      height 220ms var(--md-sys-motion-spatial-fast),
      background-color 160ms var(--md-sys-motion-effects-fast);
  }

  .switch:active::after {
    width: 24px;
    height: 24px;
  }

  .switch.on {
    background: var(--md-sys-color-primary);
    border-color: var(--md-sys-color-primary);
  }

  .switch.on::after {
    background: var(--md-sys-color-on-primary);
    width: 22px;
    height: 22px;
    transform: translateX(18px);
  }

  /* Floating M3 Expressive Navigation Bar (frosted blur preserved) */
  .bottom {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 10px;
    z-index: 6;
    isolation: isolate;
    container-type: inline-size;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    padding: 6px 8px;
    border-radius: var(--md-sys-shape-corner-2xl);
    border: 1px solid var(--md-sys-glass-border);
    background: var(--md-sys-glass-surface-strong);
    backdrop-filter: var(--md-sys-glass-blur);
    -webkit-backdrop-filter: var(--md-sys-glass-blur);
    box-shadow:
      var(--md-sys-elevation-floating),
      inset 0 1px 0 var(--md-sys-glass-highlight);
    transition:
      background-color 240ms var(--md-sys-motion-effects-default),
      border-color 240ms var(--md-sys-motion-effects-default);
  }

  /* M3 Active Indicator Pill — solid tonal secondaryContainer, no glow */
  .bottom::before {
    content: '';
    position: absolute;
    z-index: -1;
    top: 6px;
    left: calc(8px + 100cqw / 6 - 32px);
    width: 64px;
    height: 32px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-secondary-container);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--md-sys-color-primary) 18%, transparent);
    transform: translateX(calc(var(--nav-index) * (100cqw / 3)));
    transition:
      transform 400ms var(--md-sys-motion-spatial-default),
      background-color 200ms var(--md-sys-motion-effects-fast);
    pointer-events: none;
  }

  .tab {
    min-width: 0;
    height: 52px;
    display: grid;
    grid-template-rows: 32px 16px;
    justify-items: center;
    align-content: center;
    align-items: center;
    gap: 4px;
    border-radius: 22px;
    font-size: 11px;
    font-weight: 500;
    line-height: 16px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .tab:focus:not(:focus-visible) {
    outline: none;
  }

  .tab:active {
    transform: scale(0.96);
  }

  .nav-icon {
    display: grid;
    place-items: center;
    width: 64px;
    height: 32px;
    border-radius: var(--md-sys-shape-corner-full);
    transition:
      background-color 160ms var(--md-sys-motion-effects-fast),
      color 160ms var(--md-sys-motion-effects-fast);
  }

  .tab:not(.active):hover .nav-icon {
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 8%, transparent);
    color: var(--md-sys-color-on-surface);
  }

  .tab .nav-icon .ico {
    width: 22px;
    height: 22px;
    transition: transform 280ms var(--md-sys-motion-spatial-fast);
  }

  .tab.active {
    color: var(--md-sys-color-on-surface);
    font-family: var(--font-expressive);
    font-weight: 700;
  }

  .tab.active .nav-icon {
    color: var(--md-sys-color-on-secondary-container);
  }

  .tab.active .nav-icon .ico {
    animation: nav-select 320ms var(--md-sys-motion-spatial-fast) both;
  }

  @keyframes nav-select {
    0% {
      transform: scale(0.86);
    }
    100% {
      transform: none;
    }
  }

  /* M3 Modal Dialog / Sheet with blurred scrim */
  .sheet-overlay {
    position: fixed;
    inset: 0;
    background: rgba(16, 12, 15, 0.54);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    display: grid;
    place-items: center;
    padding: 16px;
    z-index: 10;
    animation: overlay-fade 200ms var(--md-sys-motion-effects-default) both;
  }

  .sheet {
    background: var(--md-sys-color-surface-container-low);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: var(--md-sys-shape-corner-2xl);
    width: min(100%, 380px);
    max-height: 84dvh;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    padding: 0;
    box-shadow: var(--md-sys-elevation-floating);
    animation: sheet-in 360ms var(--md-sys-motion-spatial-default) both;
  }

  .sheet-top {
    flex: none;
    padding: 12px 20px 10px;
    border-bottom: 1px solid transparent;
    transition:
      background-color 200ms var(--md-sys-motion-effects-default),
      border-color 200ms var(--md-sys-motion-effects-default);
  }

  .sheet-top.scrolled {
    background: var(--md-sys-color-surface-container);
    border-bottom-color: color-mix(in srgb, var(--md-sys-color-outline-variant) 72%, transparent);
  }

  .sheet-body-wrap {
    position: relative;
    flex: 1 1 auto;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  .sheet-scroll {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 6px 20px 20px;
    scrollbar-width: none;
  }

  .sheet-scroll::-webkit-scrollbar {
    display: none;
  }

  @keyframes overlay-fade {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes sheet-in {
    from {
      opacity: 0;
      transform: translateY(20px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  .sheet-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0;
  }

  .sheet h2 {
    margin: 0;
    font-family: var(--font-expressive);
    font-size: 20px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--md-sys-color-on-surface);
  }

  .sheet-note {
    font-size: 12px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0 0 12px;
    line-height: 1.45;
  }

  .field {
    display: block;
    margin: 12px 0;
    font-size: 12px;
    font-weight: 600;
    color: var(--md-sys-color-on-surface);
  }

  .field input,
  .field select,
  .field textarea {
    display: block;
    width: 100%;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    padding: 10px 12px;
    border-radius: var(--md-sys-shape-corner-md);
    margin-top: 6px;
    font-family: inherit;
    font-weight: 400;
    font-size: 13px;
    color: var(--md-sys-color-on-surface);
    resize: vertical;
    transition:
      border-color 160ms var(--md-sys-motion-effects-fast),
      background-color 160ms var(--md-sys-motion-effects-fast);
  }

  .field input:focus,
  .field select:focus,
  .field textarea:focus {
    outline: none;
    border-color: var(--md-sys-color-primary);
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--md-sys-color-primary) 24%, transparent);
  }

  /* M3 Filled & Tonal Action Buttons */
  .pill {
    width: 100%;
    border-radius: 20px;
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface);
    padding: 10px 16px;
    min-height: 40px;
    font-family: var(--font-expressive);
    font-size: 13px;
    font-weight: 700;
    margin-top: 8px;
  }

  .pill:hover:not(:disabled) {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .pill:active:not(:disabled) {
    border-radius: 12px;
  }

  .pill.primary {
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
  }

  .pill.primary:hover:not(:disabled) {
    background: color-mix(in srgb, var(--md-sys-color-primary) 90%, var(--md-sys-color-on-primary));
    color: var(--md-sys-color-on-primary);
  }

  .tour-body {
    font-size: 13px;
    font-weight: 400;
    line-height: 1.5;
    color: var(--md-sys-color-on-surface);
    margin: 4px 0 8px;
  }

  .tour-hint {
    font-size: 12px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    margin: 0 0 12px;
  }

  .tour-dots {
    display: flex;
    justify-content: center;
    gap: 6px;
    margin-bottom: 12px;
  }

  .tour-dot {
    width: 8px;
    height: 8px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-surface-container-highest);
    transition:
      width 240ms var(--md-sys-motion-spatial-fast),
      background-color 180ms var(--md-sys-motion-effects-fast);
  }

  .tour-dot.active {
    width: 24px;
    background: var(--md-sys-color-primary);
  }

  .tour-actions {
    display: flex;
    gap: 8px;
  }

  /* M3 Snackbar */
  .toast {
    position: fixed;
    left: 50%;
    bottom: 84px;
    transform: translateX(-50%);
    background: var(--md-sys-color-on-surface);
    color: var(--md-sys-color-surface);
    border-radius: var(--md-sys-shape-corner-md);
    padding: 10px 16px;
    font-size: 12px;
    font-weight: 500;
    z-index: 20;
    max-width: min(92vw, 380px);
    box-shadow: var(--md-sys-elevation-floating);
    animation: toast-pop 280ms var(--md-sys-motion-spatial-fast) both;
  }

  @keyframes toast-pop {
    from {
      opacity: 0;
      transform: translate(-50%, 10px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0) scale(1);
    }
  }

  /* Rules Tab — M3 Expressive Hierarchy */
  .rules-page {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .rules-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }

  .rules-head h1 {
    margin: 0;
  }

  .rules-head .subtitle {
    margin: 4px 0 0;
  }

  /* Primary Tonal Hero Card for Active Strategy */
  .strategy-hero {
    width: 100%;
    text-align: left;
    border-radius: var(--md-sys-shape-corner-xl);
    padding: 16px;
    background: var(--md-sys-color-primary-container);
    color: var(--md-sys-color-on-primary-container);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .strategy-hero:hover {
    background: color-mix(in srgb, var(--md-sys-color-primary-container) 90%, var(--md-sys-color-on-primary-container));
  }

  .strategy-hero:active {
    border-radius: var(--md-sys-shape-corner-lg);
  }

  .strategy-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .strategy-kicker {
    font-size: 12px;
    font-weight: 600;
    color: var(--md-sys-color-on-primary-container);
    opacity: 0.84;
  }

  .strategy-badge {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 11px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: var(--md-sys-shape-corner-full);
    background: color-mix(in srgb, var(--md-sys-color-surface) 35%, transparent);
    color: var(--md-sys-color-on-primary-container);
  }

  .strategy-badge.ready {
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
  }

  .strategy-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .strategy-title {
    font-family: var(--font-expressive);
    font-size: 17px;
    font-weight: 700;
    line-height: 1.2;
    color: var(--md-sys-color-on-primary-container);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .strategy-go {
    width: 32px;
    height: 32px;
    border-radius: var(--md-sys-shape-corner-full);
    background: color-mix(in srgb, var(--md-sys-color-surface) 45%, transparent);
    color: var(--md-sys-color-on-primary-container);
    display: grid;
    place-items: center;
    flex: none;
    transition: transform 220ms var(--md-sys-motion-spatial-fast);
  }

  .strategy-hero:hover .strategy-go {
    transform: translateX(2px);
  }

  .strategy-sub {
    font-size: 12px;
    font-weight: 400;
    line-height: 1.35;
    color: var(--md-sys-color-on-primary-container);
    opacity: 0.82;
  }

  .gen-banner {
    width: 100%;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 20px;
    background: var(--md-sys-color-surface-container-high);
    border: 1px solid var(--md-sys-color-outline-variant);
  }

  .gen-banner:hover {
    background: var(--md-sys-color-surface-container-highest);
  }

  .gen-banner:active {
    border-radius: var(--md-sys-shape-corner-md);
  }

  .gen-banner strong {
    display: block;
    font-family: var(--font-expressive);
    font-size: 13px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
  }

  .gen-banner small {
    display: block;
    font-size: 11px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    margin-top: 2px;
  }

  .mode-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .mode-grid-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  /* M3 Expressive Segmented Mode Tiles */
  .mode-tile {
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: var(--md-sys-shape-corner-lg);
    padding: 12px 8px;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  .mode-tile:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .mode-tile:active {
    border-radius: var(--md-sys-shape-corner-md);
  }

  .mode-tile strong {
    font-family: var(--font-expressive);
    font-size: 13px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
  }

  .mode-tile span {
    font-size: 11px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
  }

  .mode-tile.active {
    background: var(--md-sys-color-secondary-container);
    border-color: var(--md-sys-color-primary);
  }

  .mode-tile.active strong,
  .mode-tile.active span {
    color: var(--md-sys-color-on-secondary-container);
  }

  .bento-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .bento-tile {
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 20px;
    padding: 12px;
    text-align: left;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .bento-tile:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .bento-tile:active {
    border-radius: var(--md-sys-shape-corner-md);
  }

  .bento-ico {
    width: 36px;
    height: 36px;
    border-radius: 12px;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    display: grid;
    place-items: center;
    margin-bottom: 4px;
    flex: none;
    transition: border-radius 220ms var(--md-sys-motion-effects-default);
  }

  .bento-tile:hover .bento-ico {
    border-radius: 18px;
  }

  .bento-ico .ico {
    width: 18px;
    height: 18px;
  }

  .gen-ico {
    margin-bottom: 0;
    background: var(--md-sys-color-primary-container);
    color: var(--md-sys-color-on-primary-container);
  }

  .bento-tile strong {
    font-family: var(--font-expressive);
    font-size: 13px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
  }

  .bento-tile small {
    font-size: 11px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
  }

  .bento-tile small.ok {
    color: var(--md-sys-color-success);
    font-weight: 600;
  }

  .rules-box {
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: 20px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .rules-box-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 0 4px;
  }

  .rules-box-head strong {
    display: block;
    font-family: var(--font-expressive);
    font-size: 13px;
    font-weight: 700;
  }

  .rules-box-head small {
    display: block;
    font-size: 11px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    margin-top: 2px;
  }

  .add-chip {
    flex: none;
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
    border-radius: 16px;
    padding: 6px 12px;
    min-height: 32px;
    font-family: var(--font-expressive);
    font-size: 12px;
    font-weight: 700;
  }

  .add-chip:active {
    border-radius: 8px;
  }

  .rules-empty {
    background: var(--md-sys-color-surface-container-low);
    border: 1px dashed var(--md-sys-color-outline-variant);
    border-radius: var(--md-sys-shape-corner-md);
    padding: 12px;
    font-size: 12px;
    font-weight: 400;
    line-height: 1.45;
    color: var(--md-sys-color-on-surface-variant);
    text-align: center;
  }

  .rules-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .rule-row {
    width: 100%;
    text-align: left;
    background: var(--md-sys-color-surface-container-low);
    border: 1px solid transparent;
    border-radius: var(--md-sys-shape-corner-md);
    padding: 10px 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .rule-row:hover {
    background: var(--md-sys-color-surface-container-high);
    border-color: var(--md-sys-color-outline-variant);
  }

  .rule-row strong {
    display: block;
    font-size: 13px;
    font-weight: 600;
  }

  .rule-row small {
    display: block;
    font-size: 11px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    margin-top: 2px;
  }

  .rules-default {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 4px 0;
    border-top: 1px solid var(--md-sys-color-outline-variant);
    font-size: 12px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .rule-chip {
    flex: none;
    padding: 4px 10px;
    border-radius: var(--md-sys-shape-corner-sm);
    font-size: 11px;
    font-weight: 600;
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface);
  }

  .rule-chip[data-action='zapret2'] {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .rule-chip[data-action='direct'] {
    background: var(--md-sys-color-success-container);
    color: var(--md-sys-color-on-success-container);
  }

  .rule-chip[data-action='block'] {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }

  /* Logs Console */
  .log-filters {
    display: flex;
    gap: 6px;
    margin-bottom: 8px;
    flex-wrap: wrap;
  }

  .log-chip {
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    color: var(--md-sys-color-on-surface-variant);
    border-radius: var(--md-sys-shape-corner-sm);
    padding: 6px 12px;
    font-size: 12px;
    font-weight: 600;
  }

  .log-chip:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .log-chip.active {
    background: var(--md-sys-color-secondary-container);
    border-color: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .log-console {
    display: flex;
    flex-direction: column;
    gap: 6px;
    max-height: 260px;
    overflow: auto;
    padding-right: 2px;
  }

  .log-line {
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: var(--md-sys-shape-corner-md);
    padding: 8px 10px;
    font-size: 11px;
  }

  .log-line[data-level='ERR'] {
    border-color: color-mix(in srgb, var(--md-sys-color-error) 50%, var(--md-sys-color-outline-variant));
  }

  .log-line[data-level='WARN'] {
    border-color: color-mix(in srgb, var(--md-sys-color-warning) 50%, var(--md-sys-color-outline-variant));
  }

  .log-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 10px;
    color: var(--md-sys-color-on-surface-variant);
    margin-bottom: 4px;
  }

  .log-lvl {
    padding: 2px 6px;
    border-radius: var(--md-sys-shape-corner-xs);
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface);
    font-weight: 600;
  }

  .log-line[data-level='ERR'] .log-lvl {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }

  .log-line[data-level='WARN'] .log-lvl {
    background: color-mix(in srgb, var(--md-sys-color-warning) 22%, var(--md-sys-color-surface));
    color: var(--md-sys-color-warning);
  }

  .log-msg {
    color: var(--md-sys-color-on-surface);
    line-height: 1.4;
    word-break: break-word;
    font-family: var(--font-mono);
    font-size: 11px;
  }

  /* Strategy Generator Sheet */
  .gen-mode-tabs {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
    padding: 4px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    margin-bottom: 12px;
  }

  .gen-mode-tab {
    padding: 8px 12px;
    border-radius: var(--md-sys-shape-corner-full);
    font-size: 12px;
    font-weight: 600;
    color: var(--md-sys-color-on-surface-variant);
    background: transparent;
  }

  .gen-mode-tab:hover {
    color: var(--md-sys-color-on-surface);
  }

  .gen-mode-tab.active {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    font-family: var(--font-expressive);
    font-weight: 700;
  }

  .gen-preset-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-bottom: 12px;
  }

  .gen-preset-card {
    text-align: left;
    padding: 12px;
    border-radius: var(--md-sys-shape-corner-lg);
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
  }

  .gen-preset-card:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .gen-preset-card.active {
    background: var(--md-sys-color-secondary-container);
    border-color: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-secondary-container);
  }

  .gen-preset-card strong {
    display: block;
    font-family: var(--font-expressive);
    font-size: 13px;
    font-weight: 700;
  }

  .gen-preset-card small {
    display: block;
    font-size: 11px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    margin-top: 2px;
    line-height: 1.35;
  }

  .gen-preset-card.active small {
    color: var(--md-sys-color-on-secondary-container);
    opacity: 0.86;
  }

  .gen-params-row-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .gen-raw-args {
    margin: 8px 0 4px;
    padding: 10px 12px;
    border-radius: var(--md-sys-shape-corner-md);
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    color: var(--md-sys-color-on-surface);
    font-family: var(--font-mono);
    font-size: 11px;
    line-height: 1.45;
    max-height: 140px;
    overflow: auto;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .tgws-stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin: 12px 0 4px;
  }

  .tgws-stat {
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    border-radius: var(--md-sys-shape-corner-lg);
    padding: 10px 12px;
  }

  .tgws-stat small {
    display: block;
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .tgws-stat strong {
    display: block;
    margin-top: 2px;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 14px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
  }

  .rules-head-actions {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: none;
  }

  .yaml-chip {
    flex: none;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    border-radius: 16px;
    padding: 6px 10px;
    min-height: 32px;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 700;
  }

  .yaml-chip:active {
    border-radius: 8px;
  }

  .rules-box.drop-active,
  .clash-dropzone.drop-active {
    border-color: var(--md-sys-color-primary);
    background: color-mix(in srgb, var(--md-sys-color-secondary-container) 35%, var(--md-sys-color-surface-container));
  }

  .clash-dropzone {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 4px;
    padding: 16px 12px;
    margin-bottom: 10px;
    border-radius: var(--md-sys-shape-corner-lg);
    border: 1.5px dashed var(--md-sys-color-outline);
    background: var(--md-sys-color-surface-container);
    cursor: pointer;
    transition:
      border-color 160ms var(--md-sys-motion-effects-fast),
      background-color 160ms var(--md-sys-motion-effects-fast);
  }

  .clash-dropzone:hover {
    border-color: var(--md-sys-color-primary);
    background: var(--md-sys-color-surface-container-high);
  }

  .clash-dropzone strong {
    font-family: var(--font-expressive);
    font-size: 13px;
    color: var(--md-sys-color-on-surface);
  }

  .clash-dropzone small {
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .clash-warns {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin: 8px 0;
  }

  .clash-warn {
    font-size: 11px;
    line-height: 1.4;
    padding: 8px 10px;
    border-radius: var(--md-sys-shape-corner-md);
    background: color-mix(in srgb, var(--md-sys-color-warning) 14%, var(--md-sys-color-surface-container));
    border: 1px solid color-mix(in srgb, var(--md-sys-color-warning) 35%, var(--md-sys-color-outline-variant));
    color: var(--md-sys-color-on-surface);
  }

  .clash-preview {
    max-height: 160px;
    overflow: auto;
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 8px 0;
    padding: 8px;
    border-radius: var(--md-sys-shape-corner-md);
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
  }

  .clash-preview-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    color: var(--md-sys-color-on-surface);
  }

  .clash-preview-more {
    text-align: center;
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
    padding-top: 4px;
  }

  /* =========================================================================
   * Material 3 Expressive Sheet Components (Engines · Doctor · Telegram · Service)
   * Pure semantic tokens, tonal containment, shape contrast, non-color state icons
   * ========================================================================= */

  .sheet-grabber {
    width: 34px;
    height: 4px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-outline-variant);
    margin: 0 auto 10px;
    opacity: 0.85;
  }

  .sheet-close {
    width: 34px;
    height: 34px;
    flex: none;
    display: grid;
    place-items: center;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-surface-container-high);
    color: var(--md-sys-color-on-surface-variant);
    transition:
      background-color 160ms var(--md-sys-motion-effects-fast),
      color 160ms var(--md-sys-motion-effects-fast),
      border-radius 220ms var(--md-sys-motion-spatial-fast),
      transform 220ms var(--md-sys-motion-spatial-fast);
  }

  .sheet-close .ico {
    width: 16px;
    height: 16px;
  }

  .sheet-close:hover {
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface);
  }

  .sheet-close:active {
    border-radius: 10px;
    transform: scale(0.92);
  }

  /* Expressive Hero Status Card */
  .m3-hero {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px;
    margin-bottom: 12px;
    border-radius: 22px;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    transition:
      background-color 240ms var(--md-sys-motion-effects-default),
      border-color 240ms var(--md-sys-motion-effects-default);
  }

  .m3-hero.tone-ok {
    background: color-mix(in srgb, var(--md-sys-color-success-container) 54%, var(--md-sys-color-surface-container));
    border-color: color-mix(in srgb, var(--md-sys-color-success) 38%, var(--md-sys-color-outline-variant));
  }

  .m3-hero.tone-warn {
    background: color-mix(in srgb, var(--md-sys-color-warning) 14%, var(--md-sys-color-surface-container));
    border-color: color-mix(in srgb, var(--md-sys-color-warning) 40%, var(--md-sys-color-outline-variant));
  }

  .m3-hero.tone-err {
    background: color-mix(in srgb, var(--md-sys-color-error-container) 56%, var(--md-sys-color-surface-container));
    border-color: color-mix(in srgb, var(--md-sys-color-error) 42%, var(--md-sys-color-outline-variant));
  }

  .m3-hero-badge {
    width: 44px;
    height: 44px;
    flex: none;
    display: grid;
    place-items: center;
    border-radius: 14px;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    transition:
      border-radius 320ms var(--md-sys-motion-spatial-default),
      background-color 220ms var(--md-sys-motion-effects-default);
  }

  .m3-hero-badge.morph {
    border-radius: var(--md-sys-shape-corner-full);
  }

  .m3-hero.tone-ok .m3-hero-badge {
    background: var(--md-sys-color-success-container);
    color: var(--md-sys-color-on-success-container);
  }

  .m3-hero.tone-warn .m3-hero-badge {
    background: color-mix(in srgb, var(--md-sys-color-warning) 24%, var(--md-sys-color-surface));
    color: var(--md-sys-color-warning);
  }

  .m3-hero.tone-err .m3-hero-badge {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }

  .m3-hero-title {
    display: block;
    font-family: var(--font-expressive);
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.015em;
    line-height: 1.2;
    color: var(--md-sys-color-on-surface);
  }

  .m3-hero-sub {
    display: block;
    margin-top: 3px;
    font-size: 11px;
    line-height: 1.35;
    color: var(--md-sys-color-on-surface-variant);
    word-break: break-word;
  }

  .m3-hero-sub.mono {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  /* Icon-enhanced Filled Button & Connected Button Group */
  .m3-btn-ico {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .m3-btn-ico .ico {
    width: 16px;
    height: 16px;
  }

  .m3-conn-group {
    display: flex;
    gap: 3px;
    margin-top: 6px;
  }

  .m3-conn-btn {
    flex: 1 1 0;
    min-width: 0;
    min-height: 38px;
    padding: 8px 10px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    background: var(--md-sys-color-surface-container-high);
    color: var(--md-sys-color-on-surface);
    font-family: var(--font-expressive);
    font-size: 12px;
    font-weight: 600;
    border-radius: 6px;
    transition:
      background-color 160ms var(--md-sys-motion-effects-fast),
      color 160ms var(--md-sys-motion-effects-fast),
      border-radius 220ms var(--md-sys-motion-spatial-fast);
  }

  .m3-conn-btn .ico {
    width: 15px;
    height: 15px;
  }

  .m3-conn-btn:first-child {
    border-top-left-radius: 18px;
    border-bottom-left-radius: 18px;
  }

  .m3-conn-btn:last-child {
    border-top-right-radius: 18px;
    border-bottom-right-radius: 18px;
  }

  .m3-conn-btn:hover:not(:disabled) {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .m3-conn-btn:active:not(:disabled) {
    border-radius: 10px;
  }

  /* Unified 4-Metric Telemetry Strip (no nested cards) */
  .m3-metrics {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    margin: 12px 0;
    border-radius: 18px;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    overflow: hidden;
  }

  .m3-metric {
    padding: 10px 6px;
    text-align: center;
    position: relative;
  }

  .m3-metric + .m3-metric::before {
    content: '';
    position: absolute;
    left: 0;
    top: 18%;
    bottom: 18%;
    width: 1px;
    background: var(--md-sys-color-outline-variant);
    opacity: 0.65;
  }

  .m3-metric strong {
    display: block;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 13px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .m3-metric small {
    display: block;
    margin-top: 2px;
    font-size: 10px;
    color: var(--md-sys-color-on-surface-variant);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Calm Expressive Grouped List (M3 containment without card-per-row) */
  .m3-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    border-radius: 20px;
    overflow: hidden;
    border: 1px solid var(--md-sys-color-outline-variant);
    background: var(--md-sys-color-surface-container-lowest);
  }

  .m3-list-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 14px;
    background: var(--md-sys-color-surface-container);
    transition: background-color 160ms var(--md-sys-motion-effects-fast);
  }

  .m3-list-row:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .m3-list-row strong {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--md-sys-color-on-surface);
    line-height: 1.25;
  }

  .m3-list-row small {
    display: block;
    margin-top: 2px;
    font-size: 11px;
    font-weight: 400;
    color: var(--md-sys-color-on-surface-variant);
    line-height: 1.35;
  }

  /* Progressive-disclosure Accordion Drawer */
  .m3-drawer {
    margin-top: 10px;
    border-radius: 18px;
    border: 1px solid var(--md-sys-color-outline-variant);
    background: var(--md-sys-color-surface-container);
    overflow: hidden;
  }

  .m3-drawer-head {
    width: 100%;
    padding: 11px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: var(--font-expressive);
    font-size: 12px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
  }

  .m3-drawer-head:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .m3-chev {
    width: 16px;
    height: 16px;
    color: var(--md-sys-color-on-surface-variant);
    transition: transform 240ms var(--md-sys-motion-spatial-fast);
  }

  .m3-chev.open {
    transform: rotate(180deg);
  }

  .m3-drawer-body {
    padding: 2px 14px 14px;
    border-top: 1px solid var(--md-sys-color-outline-variant);
  }

  /* Semantic Callout Banner (driver download / error feedback) */
  .m3-callout {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 12px;
    margin-top: 10px;
    border-radius: 16px;
    border: 1px solid var(--md-sys-color-outline-variant);
    background: var(--md-sys-color-surface-container);
  }

  .m3-callout .ico {
    width: 18px;
    height: 18px;
    flex: none;
  }

  .m3-callout strong {
    display: block;
    font-size: 12px;
    font-weight: 700;
  }

  .m3-callout small {
    display: block;
    font-size: 11px;
    line-height: 1.35;
    word-break: break-word;
  }

  .m3-callout.warn {
    margin-top: 0;
    margin-bottom: 10px;
    background: color-mix(in srgb, var(--md-sys-color-secondary-container) 50%, var(--md-sys-color-surface-container));
    border-color: color-mix(in srgb, var(--md-sys-color-primary) 42%, var(--md-sys-color-outline-variant));
    color: var(--md-sys-color-on-surface);
  }

  .m3-callout.err {
    background: var(--md-sys-color-error-container);
    border-color: color-mix(in srgb, var(--md-sys-color-error) 50%, transparent);
    color: var(--md-sys-color-on-error-container);
  }

  .m3-mini-cta {
    flex: none;
    padding: 7px 14px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
    font-family: var(--font-expressive);
    font-size: 12px;
    font-weight: 700;
  }

  /* Engines Sheet: Two Expressive Selector Cards */
  .eng-cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-bottom: 10px;
  }

  .eng-card {
    text-align: left;
    padding: 12px;
    border-radius: 22px;
    background: var(--md-sys-color-surface-container);
    border: 1.5px solid var(--md-sys-color-outline-variant);
    display: flex;
    flex-direction: column;
    gap: 3px;
    transition:
      background-color 200ms var(--md-sys-motion-effects-default),
      border-color 200ms var(--md-sys-motion-effects-default),
      border-radius 280ms var(--md-sys-motion-spatial-fast);
  }

  .eng-card:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .eng-card.active {
    background: var(--md-sys-color-secondary-container);
    border-color: var(--md-sys-color-primary);
    border-radius: 18px;
  }

  .eng-card:active {
    border-radius: 14px;
  }

  .eng-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    margin-bottom: 6px;
  }

  .eng-ico {
    width: 34px;
    height: 34px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface-variant);
    transition:
      border-radius 280ms var(--md-sys-motion-spatial-default),
      background-color 200ms var(--md-sys-motion-effects-default);
  }

  .eng-ico .ico {
    width: 17px;
    height: 17px;
  }

  .eng-card.active .eng-ico {
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
  }

  .eng-pill {
    font-size: 10px;
    font-weight: 700;
    padding: 3px 7px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface-variant);
  }

  .eng-pill.ok {
    background: var(--md-sys-color-success-container);
    color: var(--md-sys-color-on-success-container);
  }

  .eng-card strong {
    font-family: var(--font-expressive);
    font-size: 14px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
  }

  .eng-card.active strong {
    color: var(--md-sys-color-on-secondary-container);
  }

  .eng-card small {
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .eng-card.active small {
    color: var(--md-sys-color-on-secondary-container);
    opacity: 0.85;
  }

  .eng-presets {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }

  .eng-preset {
    text-align: left;
    padding: 10px 12px;
    border-radius: 16px;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    transition:
      background-color 180ms var(--md-sys-motion-effects-fast),
      border-color 180ms var(--md-sys-motion-effects-fast),
      border-radius 220ms var(--md-sys-motion-spatial-fast);
  }

  .eng-preset:hover:not(:disabled) {
    background: var(--md-sys-color-surface-container-high);
  }

  .eng-preset.active {
    background: var(--md-sys-color-primary-container);
    border-color: var(--md-sys-color-primary);
    border-radius: 12px;
  }

  .eng-preset strong {
    display: block;
    font-family: var(--font-expressive);
    font-size: 12px;
    font-weight: 700;
    color: var(--md-sys-color-on-surface);
  }

  .eng-preset.active strong {
    color: var(--md-sys-color-on-primary-container);
  }

  .eng-preset small {
    display: block;
    margin-top: 2px;
    font-size: 10px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .eng-preset.active small {
    color: var(--md-sys-color-on-primary-container);
    opacity: 0.84;
  }

  .eng-mask-box {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 12px;
    border-radius: 16px;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
  }

  .eng-mask-sub {
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
    line-height: 1.35;
  }

  .eng-mask-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .eng-mask-chip {
    padding: 5px 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    color: var(--md-sys-color-on-surface-variant);
    background: var(--md-sys-color-surface-container-high);
    border: 1px solid var(--md-sys-color-outline-variant);
    transition:
      background-color 180ms var(--md-sys-motion-effects-fast),
      border-color 180ms var(--md-sys-motion-effects-fast),
      color 180ms var(--md-sys-motion-effects-fast);
  }

  .eng-mask-chip:hover:not(:disabled) {
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface);
  }

  .eng-mask-chip.active {
    background: var(--md-sys-color-secondary-container);
    border-color: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-secondary-container);
  }

  .eng-mask-form {
    display: flex;
    gap: 6px;
    align-items: center;
  }

  .eng-mask-input {
    flex: 1;
    min-width: 0;
    height: 34px;
    padding: 0 11px;
    border-radius: 12px;
    font-size: 12px;
    color: var(--md-sys-color-on-surface);
    background: var(--md-sys-color-surface-container-lowest);
    border: 1px solid var(--md-sys-color-outline-variant);
    outline: none;
  }

  .eng-mask-input:focus {
    border-color: var(--md-sys-color-primary);
  }

  .eng-mask-btn {
    height: 34px;
    padding: 0 12px;
    border-radius: 12px;
    font-size: 11.5px;
    font-weight: 700;
    color: var(--md-sys-color-on-primary-container);
    background: var(--md-sys-color-primary-container);
    border: 1px solid transparent;
    flex-shrink: 0;
    transition: background-color 180ms var(--md-sys-motion-effects-fast);
  }

  .eng-mask-btn:hover:not(:disabled) {
    background: var(--md-sys-color-primary);
    color: var(--md-sys-color-on-primary);
  }

  .eng-mask-btn:disabled {
    opacity: 0.45;
  }

  .m3-info-strip {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 14px;
    border-radius: 18px;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
  }

  .m3-info-strip strong {
    display: block;
    font-family: var(--font-expressive);
    font-size: 13px;
  }

  .m3-info-strip small {
    display: block;
    margin-top: 2px;
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .m3-feature-row {
    width: 100%;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 11px 12px;
    border-radius: 20px;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    transition:
      background-color 180ms var(--md-sys-motion-effects-fast),
      border-radius 220ms var(--md-sys-motion-spatial-fast);
  }

  .m3-feature-row:hover {
    background: var(--md-sys-color-surface-container-high);
  }

  .m3-feature-row:active {
    border-radius: 14px;
  }

  .m3-feature-row strong {
    display: block;
    font-family: var(--font-expressive);
    font-size: 13px;
    font-weight: 700;
  }

  .m3-feature-row small {
    display: block;
    margin-top: 2px;
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .m3-feature-ico {
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
    transition: border-radius 260ms var(--md-sys-motion-spatial-default);
  }

  .m3-feature-ico.on {
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-success-container);
    color: var(--md-sys-color-on-success-container);
  }

  .m3-feature-ico .ico {
    width: 18px;
    height: 18px;
  }

  /* Doctor Sheet: Summary Pills, Re-run Button, Progress & Semantic Checklist */
  .doc-meta-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-top: 5px;
  }

  .doc-chip {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: var(--md-sys-shape-corner-full);
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 10%, transparent);
    color: var(--md-sys-color-on-surface);
    font-size: 10px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .m3-rerun-btn {
    width: 38px;
    height: 38px;
    flex: none;
    display: grid;
    place-items: center;
    border-radius: var(--md-sys-shape-corner-full);
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 10%, transparent);
    color: var(--md-sys-color-on-surface);
    transition:
      background-color 160ms var(--md-sys-motion-effects-fast),
      transform 260ms var(--md-sys-motion-spatial-fast),
      border-radius 220ms var(--md-sys-motion-spatial-fast);
  }

  .m3-rerun-btn .ico {
    width: 17px;
    height: 17px;
  }

  .m3-rerun-btn:hover {
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .m3-rerun-btn:active {
    border-radius: 12px;
    transform: rotate(90deg) scale(0.94);
  }

  .m3-progress {
    height: 4px;
    width: 100%;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-surface-container-highest);
    overflow: hidden;
    margin-bottom: 12px;
  }

  .m3-progress-bar {
    height: 100%;
    width: 42%;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-primary);
    animation: m3-indeterminate 1.2s var(--md-sys-motion-effects-default) infinite;
  }

  @keyframes m3-indeterminate {
    0% {
      transform: translateX(-110%);
    }
    100% {
      transform: translateX(260%);
    }
  }

  .doc-row {
    align-items: flex-start;
  }

  .doc-sev-ico {
    width: 28px;
    height: 28px;
    flex: none;
    margin-top: 1px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface-variant);
  }

  .doc-sev-ico .ico {
    width: 15px;
    height: 15px;
  }

  .doc-sev-ico[data-sev='ok'] {
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-success-container);
    color: var(--md-sys-color-on-success-container);
  }

  .doc-sev-ico[data-sev='warning'] {
    background: color-mix(in srgb, var(--md-sys-color-warning) 22%, var(--md-sys-color-surface));
    color: var(--md-sys-color-warning);
  }

  .doc-sev-ico[data-sev='error'] {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }

  .doc-evidence {
    font-family: var(--font-mono);
    font-size: 10.5px;
    word-break: break-word;
  }

  .doc-sev-tag {
    flex: none;
    margin-top: 2px;
    padding: 3px 7px;
    border-radius: var(--md-sys-shape-corner-sm);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 700;
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface-variant);
  }

  .doc-sev-tag[data-sev='ok'] {
    background: var(--md-sys-color-success-container);
    color: var(--md-sys-color-on-success-container);
  }

  .doc-sev-tag[data-sev='warning'] {
    background: color-mix(in srgb, var(--md-sys-color-warning) 22%, var(--md-sys-color-surface));
    color: var(--md-sys-color-warning);
  }

  .doc-sev-tag[data-sev='error'] {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }

  /* Theme & Accent Color Picker */
  .theme-btn {
    position: relative;
  }

  .theme-dot {
    position: absolute;
    right: 6px;
    bottom: 6px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--md-sys-color-primary);
    box-shadow: 0 0 0 1.5px var(--md-sys-color-surface-container-high);
  }

  .theme-tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }

  .theme-tag-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--md-sys-color-primary);
    flex: none;
  }

  .theme-mode-group .m3-conn-btn.active {
    background: var(--md-sys-color-primary-container);
    color: var(--md-sys-color-on-primary-container);
    border-color: color-mix(in srgb, var(--md-sys-color-primary) 50%, transparent);
  }

  .theme-accent-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .theme-swatch-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 7px;
    padding: 11px 8px;
    border-radius: var(--md-sys-shape-corner-lg);
    background: var(--md-sys-color-surface-container-high);
    border: 1.5px solid transparent;
    color: var(--md-sys-color-on-surface);
  }

  .theme-swatch-card:hover {
    background: var(--md-sys-color-surface-container-highest);
  }

  .theme-swatch-card.active {
    border-color: var(--md-sys-color-primary);
    background: color-mix(in srgb, var(--md-sys-color-primary-container) 34%, var(--md-sys-color-surface-container-high));
  }

  .theme-swatch-ring {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: var(--sw-primary);
    position: relative;
    overflow: hidden;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  }

  .theme-swatch-half {
    position: absolute;
    inset: 50% 0 0 0;
    background: var(--sw-surface);
  }

  .theme-swatch-name {
    font-size: 11.5px;
    font-weight: 600;
    line-height: 1.1;
    color: var(--md-sys-color-on-surface);
  }

  /* Live Connections Monitor */
  .conn-toolbar {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
  }

  .conn-search {
    flex: 1;
    min-width: 0;
    height: 32px;
    padding: 0 11px;
    border-radius: var(--md-sys-shape-corner-full);
    border: 1px solid var(--md-sys-color-outline-variant);
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface);
    font-size: 12px;
  }

  .conn-meta-bar {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
    margin: 6px 2px 8px;
  }

  .conn-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .conn-row {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 9px 11px;
    border-radius: var(--md-sys-shape-corner-md);
    background: var(--md-sys-color-surface-container-high);
  }

  .conn-head-line {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .conn-head-line strong {
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .conn-proto {
    flex: none;
    font-family: var(--font-mono);
    font-size: 9.5px;
    font-weight: 700;
    padding: 1px 5px;
    border-radius: 5px;
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface-variant);
  }

  .conn-row small {
    display: block;
    font-family: var(--font-mono);
    font-size: 10.5px;
    color: var(--md-sys-color-on-surface-variant);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-top: 2px;
  }

  .conn-row-right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
    flex: none;
  }

  .conn-add-btn {
    padding: 2px 7px;
    border-radius: var(--md-sys-shape-corner-full);
    font-size: 10.5px;
    font-weight: 600;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .conn-add-btn:hover {
    background: var(--md-sys-color-primary-container);
    color: var(--md-sys-color-on-primary-container);
  }

  /* Wide Bento Tile + Clickable MATCH Chip + .nexus Addon System */
  .bento-wide {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
  }

  .bento-wide .bento-ico {
    margin-bottom: 0;
  }

  .rule-chip-btn {
    cursor: pointer;
    transition:
      transform 180ms var(--md-sys-motion-spatial-fast),
      filter 140ms var(--md-sys-motion-effects-fast);
  }

  .rule-chip-btn:hover {
    filter: brightness(1.12);
  }

  .addon-top-btn {
    font-size: 15px;
    font-weight: 700;
    background: color-mix(in srgb, var(--md-sys-color-primary-container) 62%, transparent);
    color: var(--md-sys-color-on-primary-container);
  }

  .addon-slot-stack {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
  }

  .nexus-addon-widget {
    padding: 11px 13px;
    border-radius: var(--md-sys-shape-corner-lg);
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .addon-w-head {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .addon-w-head strong {
    font-size: 12.5px;
    font-weight: 700;
  }

  .addon-w-head small {
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .addon-w-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
  }

  .addon-w-badge {
    padding: 2px 8px;
    border-radius: var(--md-sys-shape-corner-full);
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 600;
    background: var(--md-sys-color-surface-container-highest);
    color: var(--md-sys-color-on-surface-variant);
  }

  .addon-w-badge[data-tone='ok'] {
    background: var(--md-sys-color-success-container);
    color: var(--md-sys-color-on-success-container);
  }

  .addon-w-badge[data-tone='accent'] {
    background: var(--md-sys-color-primary-container);
    color: var(--md-sys-color-on-primary-container);
  }

  .addon-w-badge[data-tone='warn'] {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }

  .addon-w-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .addon-w-btn {
    padding: 5px 10px;
    border-radius: var(--md-sys-shape-corner-full);
    font-size: 11px;
    font-weight: 600;
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .addon-w-btn:hover {
    background: var(--md-sys-color-primary-container);
    color: var(--md-sys-color-on-primary-container);
  }

  .addons-top-bar {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .addons-folder-btn {
    width: auto;
    padding: 0 14px;
    flex: none;
  }

  .addon-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .addon-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px;
    border-radius: var(--md-sys-shape-corner-lg);
    background: var(--md-sys-color-surface-container-high);
    border: 1px solid transparent;
  }

  .addon-card.enabled {
    border-color: color-mix(in srgb, var(--md-sys-color-primary) 42%, transparent);
  }

  .addon-card-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .addon-card-title {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }

  .addon-card-title strong {
    font-size: 13px;
    font-weight: 700;
  }

  .addon-cat {
    font-size: 10px;
    font-weight: 700;
    padding: 1px 7px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-secondary-container);
    color: var(--md-sys-color-on-secondary-container);
  }

  .addon-cat[data-cat='visual'] {
    background: var(--md-sys-color-primary-container);
    color: var(--md-sys-color-on-primary-container);
  }

  .addon-ver {
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--md-sys-color-on-surface-variant);
  }

  .addon-desc {
    font-size: 11.5px;
    color: var(--md-sys-color-on-surface-variant);
    line-height: 1.35;
  }

  .addon-meta {
    font-family: var(--font-mono);
    font-size: 10px;
    color: var(--md-sys-color-outline);
  }

  .addon-err {
    font-size: 10.5px;
    color: var(--md-sys-color-error);
  }

  .addon-card-ctl {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    flex: none;
  }

  .addon-del-btn {
    padding: 2px 7px;
    border-radius: var(--md-sys-shape-corner-sm);
    font-size: 11px;
    color: var(--md-sys-color-on-surface-variant);
    background: color-mix(in srgb, var(--md-sys-color-on-surface) 7%, transparent);
  }

  .addon-del-btn:hover {
    background: var(--md-sys-color-error-container);
    color: var(--md-sys-color-on-error-container);
  }
</style>
