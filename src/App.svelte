<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import {
    DEFAULT_API_BASE,
    NexusApiClient,
    NexusApiError,
    type AppLogEntryDto,
    type BackendStatusDto,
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
    formatCoreStateSub,
    formatCoreStateTitle,
    formatServiceState,
  } from './lib/presentation';
  import { TOUR_STEPS, TOUR_STORAGE_KEY, clampTourStep } from './lib/tour';

  type TabId = 'home' | 'routing' | 'settings';
  type SheetId =
    | null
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
    | 'coreUpdate';

  interface LogItem {
    time: string;
    level: 'INFO' | 'WARN' | 'ERR';
    text: string;
  }

  let activeTab = $state<TabId>('home');
  let prevTabIndex = $state(0);
  let slideDir = $state<'14px' | '-14px'>('14px');
  let activeSheet = $state<SheetId>(null);
  let themeLight = $state(false);
  let reducedMotion = $state(false);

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

  // Native Telegram MTProto-over-WebSocket proxy state
  let tgwsStatus = $state<TgWsStatusDto | null>(null);
  let tgwsBusy = $state(false);
  let tgwsPortInput = $state('1443');
  let tgwsTcpFallback = $state(true);
  let tgwsConfigSynced = $state(false);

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
  let coreRepoInput = $state('nexus-core/nexus-core');
  let coreTagInput = $state('latest');
  let coreInstalledTag = $state<string | null>(null);
  let coreInstalledSha256 = $state<string | null>(null);
  let coreDownloading = $state(false);
  let tauriAvailable = $state(false);

  // Flowseal static profile import & auto-sync state
  let flowsealDir = $state('');
  let importedProfiles = $state<ImportedFlowsealProfileDto[]>([]);
  let binaryChecks = $state<BinaryHashCheckDto[]>([]);
  let activeProfileName = $state<string>('Нажмите, чтобы скачать Flowseal 2.0.0');
  let importingProfiles = $state(false);
  let autoSyncedOnce = $state(false);

  // Rule editor & Explain state (Mihomo/Clash-style declarative rules for Zapret2)
  let editingRuleIndex = $state<number | null>(null);
  let ruleMatchType = $state<'domain' | 'ip_cidr' | 'port'>('domain');
  let ruleDomain = $state('');
  let ruleIpCidr = $state('');
  let rulePort = $state('');
  let ruleAction = $state<RuleAction>('zapret2');
  let explainDomain = $state('youtube.com');
  let explainPort = $state(443);
  let explainResult = $state<RuleExplanationDto | null>(null);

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
        return 'Классический режим';
      case 'smart':
        return 'Умный режим';
      case 'hybrid':
        return 'Гибридный режим';
      case 'expert':
        return 'Экспертный режим';
    }
  }

  function modeDesc(mode: CoreMode): string {
    switch (mode) {
      case 'classic':
        return 'Работает один выбранный вами профиль Flowseal 2.0.0';
      case 'smart':
        return 'Сам пробует запасной профиль, если сайты перестали открываться';
      case 'hybrid':
        return 'Совместная работа Zapret2 + Mihomo с проверкой конфликтов';
      case 'expert':
        return 'Ручная настройка параметров с проверкой ошибок';
    }
  }

  function dnsLabel(mode: DnsMode): string {
    switch (mode) {
      case 'system':
        return 'Системный';
      case 'plain':
        return 'Обычный DNS';
      case 'doh':
        return 'DoH (HTTPS)';
      case 'dot':
        return 'DoT (TLS)';
    }
  }

  function dnsDesc(mode: DnsMode): string {
    switch (mode) {
      case 'system':
        return 'Использовать стандартный DNS вашей Windows';
      case 'plain':
        return 'Прямой DNS-запрос без шифрования (быстрее, но виден провайдеру)';
      case 'doh':
        return 'Зашифрованный DNS поверх HTTPS — защищает от подмены адресов';
      case 'dot':
        return 'Зашифрованный DNS поверх TLS (порт 853) — защищает от подмены';
    }
  }

  function actionLabel(action: RuleAction): string {
    switch (action) {
      case 'zapret2':
        return 'Обход';
      case 'mihomo':
        return 'Прокси';
      case 'direct':
        return 'Напрямую';
      case 'block':
        return 'Блок';
    }
  }

  function actionExplain(action: RuleAction): string {
    switch (action) {
      case 'zapret2':
        return 'Через обход блокировок (Zapret2)';
      case 'mihomo':
        return 'Через прокси-движок (Mihomo)';
      case 'direct':
        return 'Напрямую без обхода и без прокси';
      case 'block':
        return 'Полностью блокировать соединение';
    }
  }

  async function refreshStatus() {
    if (!apiToken.trim()) {
      connected = false;
      coreState = 'disconnected';
      lastError = 'Ожидание подключения к локальному API';
      return;
    }
    try {
      const client = makeClient();
      const [status, cfg, tgws] = await Promise.all([
        client.getStatus(),
        client.getConfig(),
        client.getTgWsStatus().catch(() => null),
      ]);
      const wasDisconnected = !connected;
      connected = true;
      coreState = status.state;
      lastError = status.last_error;
      backends = status.backends;
      configSnap = cfg;
      if (tgws) {
        tgwsStatus = tgws;
        if (!tgwsConfigSynced) {
          tgwsPortInput = String(tgws.port);
          tgwsTcpFallback = tgws.tcp_fallback;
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
    const draft = structuredClone(configSnap.config);
    mutator(draft);
    try {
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
      notify(`Режим: ${modeTitle(mode)}`);
      if (activeSheet === 'modeChoice') activeSheet = null;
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

  function openNewRuleSheet() {
    editingRuleIndex = null;
    ruleMatchType = 'domain';
    ruleDomain = '';
    ruleIpCidr = '';
    rulePort = '';
    ruleAction = 'zapret2';
    activeSheet = 'ruleEditor';
  }

  function openEditRuleSheet(index: number) {
    const rule = currentRules[index];
    if (!rule) return;
    editingRuleIndex = index;
    ruleDomain = rule.domain ?? '';
    ruleIpCidr = rule.ip_cidr ?? '';
    rulePort = rule.port ? String(rule.port) : '';
    ruleMatchType = rule.ip_cidr ? 'ip_cidr' : rule.domain ? 'domain' : 'port';
    ruleAction = rule.action === 'mihomo' ? 'zapret2' : rule.action;
    activeSheet = 'ruleEditor';
  }

  async function saveRule() {
    const dom = ruleMatchType === 'domain' ? ruleDomain.trim() : '';
    const cidr = ruleMatchType === 'ip_cidr' ? ruleIpCidr.trim() : '';
    const portNum = rulePort.trim() ? Number(rulePort.trim()) : null;
    if (!dom && !cidr && !portNum) {
      notify('Укажите домен, IP-подсеть или порт');
      return;
    }
    if (portNum !== null && (!Number.isInteger(portNum) || portNum < 1 || portNum > 65535)) {
      notify('Порт должен быть от 1 до 65535');
      return;
    }

    const entry: RuleEntryDto = {
      id:
        editingRuleIndex !== null && currentRules[editingRuleIndex]
          ? currentRules[editingRuleIndex].id
          : `rule-${Date.now().toString(36)}`,
      action: ruleAction,
      domain: dom || null,
      ip_cidr: cidr || null,
      port: portNum,
      protocol: null,
      app: null,
    };

    const ok = await commitConfigChange(
      (cfg) => {
        if (editingRuleIndex === null) {
          cfg.rules.entries.push(entry);
        } else {
          cfg.rules.entries[editingRuleIndex] = entry;
        }
      },
      editingRuleIndex === null ? `add rule ${dom || cidr || portNum}` : `edit rule ${entry.id}`,
    );
    if (ok) {
      notify('Правило сохранено');
      activeSheet = null;
    }
  }

  function ruleKindTag(rule: RuleEntryDto): string {
    if (rule.domain) return 'DOMAIN-SUFFIX';
    if (rule.ip_cidr) return 'IP-CIDR';
    if (rule.port) return 'DST-PORT';
    return 'RULE';
  }

  function ruleTargetText(rule: RuleEntryDto): string {
    return rule.domain ?? rule.ip_cidr ?? (rule.port ? `Порт ${rule.port}` : rule.id);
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
      notify('Правило удалено');
      activeSheet = null;
    }
  }

  async function loadOrAutoSyncFlowseal() {
    if (!connected) return;
    try {
      const existing = await makeClient().getProfiles();
      flowsealDir = existing.root_dir;
      if (existing.synced && existing.profiles.length > 0) {
        importedProfiles = existing.profiles;
        binaryChecks = existing.binary_checks;
        if (activeProfileName.startsWith('Нажмите') || activeProfileName.startsWith('Не выбран')) {
          activeProfileName = existing.profiles[0].name;
        }
        pushLog('INFO', `Загружены стратегии Flowseal ${existing.release_tag}: ${existing.imported_count} шт.`);
      } else {
        // Automatically download & SHA256-verify pinned Flowseal 2.0.0 on first run!
        await syncFlowsealFromGithub(true);
      }
    } catch (err) {
      pushLog('WARN', `Автопроверка Flowseal: ${err instanceof Error ? err.message : String(err)}`);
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
      if (resp.profiles.length > 0 && activeProfileName.startsWith('Не выбран')) {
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
      } else {
        coreState = 'starting';
        await client.startCore('zapret2');
        pushLog('INFO', 'Запуск Zapret2 выполнен');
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
    if (n < 1024) return `${n} Б`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} КБ`;
    if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} МБ`;
    return `${(n / (1024 * 1024 * 1024)).toFixed(2)} ГБ`;
  }

  async function loadTgWsStatus() {
    if (!connected) return;
    try {
      const st = await makeClient().getTgWsStatus();
      tgwsStatus = st;
      tgwsPortInput = String(st.port);
      tgwsTcpFallback = st.tcp_fallback;
      tgwsConfigSynced = true;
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
        });
        tgwsPortInput = String(tgwsStatus.port);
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
      });
      tgwsPortInput = String(tgwsStatus.port);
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
        include_process_rules: clashProxyAction === 'mihomo',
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

  function toggleTheme() {
    themeLight = !themeLight;
    document.body.classList.toggle('light', themeLight);
  }

  function toggleReducedMotion() {
    reducedMotion = !reducedMotion;
    document.body.classList.toggle('reduced-motion', reducedMotion);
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
    const mainEl = document.querySelector('main');
    if (mainEl) mainEl.scrollTop = 0;
  }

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
      notify('Автозагрузка ядра работает внутри приложения NexusCore.exe');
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
    void bootstrapFromTauri().then(() => refreshStatus());
    pollTimer = setInterval(() => {
      if (document.visibilityState === 'visible' && apiToken.trim()) {
        void refreshStatus();
        if (activeSheet === 'log') {
          void loadBackendLogs();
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
  });
</script>

<div class="shell">
  <!-- svelte-ignore a11y_no_static_element_interactions -->
  <header class="top" onmousedown={handleTitlebarMouseDown}>
    <div class="brand">
      <span class="brand-word">nexus<span class="brand-dot">.</span></span>
      <span class="version">0.1</span>
    </div>
    <div class="spacer"></div>
    <div class="top-actions">
      <button
        aria-label={themeLight ? 'Включить тёмную тему' : 'Включить светлую тему'}
        title={themeLight ? 'Тёмная тема' : 'Светлая тема'}
        class="iconbtn theme-btn"
        type="button"
        onclick={toggleTheme}
      >
        {#if themeLight}
          <svg class="ico" viewBox="0 0 24 24"><path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11Z" /></svg>
        {:else}
          <svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2" /></svg>
        {/if}
      </button>
      <div class="win-group" role="group" aria-label="Управление окном">
        <button aria-label="Свернуть окно" title="Свернуть" class="iconbtn win-min" type="button" onclick={minimizeWindow}>
          <svg class="ico" viewBox="0 0 24 24"><path d="M6 12h12" /></svg>
        </button>
        <button aria-label="Закрыть окно" title="Закрыть" class="iconbtn win-close" type="button" onclick={closeWindow}>
          <svg class="ico" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11" /></svg>
        </button>
      </div>
    </div>
  </header>

  <main style={`--slide:${slideDir}`}>
    {#key activeTab}
      {#if activeTab === 'home'}
        <section class="page active" aria-label="Главная">
          <div class="hero" class:off={!isRunning}>
            <button
              type="button"
              role="switch"
              aria-checked={isRunning}
              aria-busy={isTransitioning}
              aria-label="Включить или выключить ядро"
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
              {formatCoreStateTitle(coreState)}
            </div>
            <div class="status-line">
              <span>{formatCoreStateSub(coreState, lastError)}</span>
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
                <strong>{coreDownloading ? 'Загружаем ядро…' : 'Скачать ядро nexus-core с GitHub'}</strong>
                <small>Проверит SHA256 из релиза и запустит nexusd.exe автоматически</small>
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

          <div class="services" aria-label="Состояние сервисов">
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
                    {formatServiceState(svc.state)}
                  </span>
                {/if}
              </button>
            {/each}
          </div>

          <div class="home-foot" role="group" aria-label="Быстрые инструменты">
            <button class="foot-btn" type="button" onclick={() => (activeSheet = 'engines')}>
              <svg class="ico foot-ico" viewBox="0 0 24 24" aria-hidden="true">
                <rect height="12" rx="2.5" width="12" x="6" y="6" />
                <path d="M9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3" />
              </svg>
              <span>Движки</span>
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
              <span>Диагностика</span>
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
              <span>Логи</span>
            </button>
          </div>
        </section>
      {:else if activeTab === 'routing'}
        <section class="page active rules-page" aria-label="Правила">
          <div class="rules-head">
            <div>
              <h1>Правила</h1>
              <div class="subtitle">Стратегия обхода, режим и свои исключения</div>
            </div>
            <span class="rev-pill">№{configSnap?.revision ?? '—'}</span>
          </div>

          <button
            class="strategy-hero"
            type="button"
            onclick={() => {
              activeSheet = 'profiles';
              void loadCustomStrategies();
            }}
          >
            <div class="strategy-top">
              <span class="strategy-kicker">Активная стратегия</span>
              <span class="strategy-badge" class:ready={importedProfiles.length > 0}>
                {importedProfiles.length + customStrategies.length > 0
                  ? `${importedProfiles.length + customStrategies.length} профилей`
                  : 'Скачать'}
              </span>
            </div>
            <div class="strategy-row">
              <div class="strategy-title">{activeProfileName}</div>
              <span class="strategy-go" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
              </span>
            </div>
            <div class="strategy-sub">
              Нажмите, чтобы выбрать стратегию Flowseal 2.0.0 или свою собранную
            </div>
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
              <strong>Умный генератор стратегий</strong>
              <small>Собрать свою стратегию под провайдера или 3 варианта в 1 клик</small>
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
              <strong>TG WS Proxy для Telegram</strong>
              <small>
                {tgwsStatus?.running
                  ? `Работает на ${tgwsStatus.listen_addr} · активных: ${tgwsStatus.connections_active}`
                  : 'Локальный MTProto → WSS мост на 127.0.0.1 без сторонних серверов'}
              </small>
            </div>
            <span class="tag" class:good={tgwsStatus?.running}>
              {tgwsStatus?.running ? `:${tgwsStatus.port}` : 'Выкл'}
            </span>
          </button>

          <div class="mode-grid mode-grid-2" role="group" aria-label="Режим работы">
            <button
              type="button"
              class="mode-tile"
              class:active={currentMode === 'classic'}
              onclick={() => void selectMode('classic')}
            >
              <strong>Классика</strong>
              <span>Один профиль Flowseal</span>
            </button>
            <button
              type="button"
              class="mode-tile"
              class:active={currentMode === 'smart'}
              onclick={() => void selectMode('smart')}
            >
              <strong>Умный режим</strong>
              <span>Автоподбор при сбое</span>
            </button>
          </div>

          <div class="bento-grid">
            <button class="bento-tile" type="button" onclick={() => (activeSheet = 'engines')}>
              <span class="bento-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><rect height="12" rx="2" width="12" x="6" y="6" /><path d="M9 3v3m6-3v3m-6 12v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3" /></svg>
              </span>
              <strong>Движок</strong>
              <small class:ok={backends.some((b) => b.available)}>
                {backends.some((b) => b.available) ? 'Zapret2 готов' : 'Не загружен'}
              </small>
            </button>

            <button class="bento-tile" type="button" onclick={() => (activeSheet = 'dns')}>
              <span class="bento-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></svg>
              </span>
              <strong>DNS</strong>
              <small>{dnsLabel(currentDns)}</small>
            </button>

            <button
              class="bento-tile"
              type="button"
              onclick={() => {
                activeSheet = 'gamingGuard';
                void runGamingGuardPreview();
              }}
            >
              <span class="bento-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><path d="M6 12h4m-2-2v4m7-1h.01M18 11h.01" /><rect height="12" rx="5" width="20" x="2" y="6" /></svg>
              </span>
              <strong>Для игр</strong>
              <small>Прямой путь</small>
            </button>

            <button class="bento-tile" type="button" onclick={() => (activeSheet = 'explain')}>
              <span class="bento-ico" aria-hidden="true">
                <svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              </span>
              <strong>Тест сайта</strong>
              <small>Какое правило?</small>
            </button>
          </div>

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
                <strong>Свои правила ({currentRules.length})</strong>
                <small>Применяются сверху вниз · можно кинуть .yaml из Clash Party</small>
              </div>
              <div class="rules-head-actions">
                <button class="yaml-chip" type="button" onclick={openClashImportSheet}>
                  .yaml
                </button>
                <button class="add-chip" type="button" onclick={openNewRuleSheet}>
                  + Добавить
                </button>
              </div>
            </div>

            {#if currentRules.length === 0}
              <div class="rules-empty">
                Своих правил пока нет. Добавляйте правила как в Clash/Mihomo (<code>DOMAIN-SUFFIX</code>,
                <code>IP-CIDR</code>, <code>DST-PORT</code>) напрямую поверх Zapret2.
              </div>
            {:else}
              <div class="rules-list">
                {#each currentRules as rule, idx (rule.id)}
                  <button class="rule-row" type="button" onclick={() => openEditRuleSheet(idx)}>
                    <div class="spacer">
                      <strong>{ruleTargetText(rule)}</strong>
                      <small>{ruleKindTag(rule)}{rule.port && (rule.domain || rule.ip_cidr) ? ` · порт ${rule.port}` : ''} · {actionExplain(rule.action)}</small>
                    </div>
                    <span class="rule-chip" data-action={rule.action}>
                      {actionLabel(rule.action)}
                    </span>
                  </button>
                {/each}
              </div>
            {/if}

            <div class="rules-default">
              <span>Все остальные сайты</span>
              <span class="rule-chip" data-action={defaultAction}>{actionLabel(defaultAction)}</span>
            </div>
          </div>
        </section>
      {:else}
        <section class="page active" aria-label="Параметры">
          <h1>Параметры</h1>
          <div class="subtitle">Внешний вид, резервные копии и инструменты</div>

          <div class="group">
            <div class="item">
              <div class="spacer">
                <strong>Запускать вместе с Windows</strong>
                <small>Сохраняется в настройках приложения (по умолчанию выкл.)</small>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={configSnap?.config.startup.auto_start ?? false}
                aria-label="Автозапуск"
                class="switch"
                class:on={configSnap?.config.startup.auto_start ?? false}
                onclick={() => void toggleAutoStart()}
              ></button>
            </div>

            <div class="item">
              <div class="spacer">
                <strong>Светлая тема</strong>
                <small>Переключает оформление между тёмным и светлым</small>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={themeLight}
                aria-label="Светлая тема"
                class="switch"
                class:on={themeLight}
                onclick={toggleTheme}
              ></button>
            </div>

            <div class="item">
              <div class="spacer">
                <strong>Уменьшить анимации</strong>
                <small>Отключает вращение кнопки и плавные переливы</small>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={reducedMotion}
                aria-label="Уменьшение анимаций"
                class="switch"
                class:on={reducedMotion}
                onclick={toggleReducedMotion}
              ></button>
            </div>
          </div>

          <div class="section-head"><b>Дополнительно</b></div>
          <div class="group">
            <button class="item" type="button" onclick={() => (activeSheet = 'coreUpdate')}>
              <div class="spacer">
                <strong>Ядро nexus-core (GitHub)</strong>
                <small>
                  {coreInstalled
                    ? `Установлено${coreInstalledTag ? ` · ${coreInstalledTag}` : ' · локальный nexusd.exe'}`
                    : 'Скачать и проверить nexusd.exe по SHA256 с GitHub Releases'}
                </small>
              </div>
              <span class="tag" class:good={coreInstalled}>
                {coreInstalled ? (coreInstalledTag ?? 'OK') : 'Скачать'}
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
                <strong>Логи приложения и Zapret2</strong>
                <small>Живой вывод ядра, ошибки запуска и копирование в 1 клик</small>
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
                <strong>Резервные копии настроек</strong>
                <small>Сохранение версий конфига и быстрый откат в 1 клик</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>

            <button class="item" type="button" onclick={() => (activeSheet = 'advanced')}>
              <div class="spacer">
                <strong>Для продвинутых</strong>
                <small>Сравнение стратегий, тест правил, память сетей, плагины</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>

            <button class="item" type="button" onclick={startTour}>
              <div class="spacer">
                <strong>Короткий гайд по приложению</strong>
                <small>Показать 4 подсказки о том, как всё работает</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>

            <button class="item" type="button" onclick={() => (activeSheet = 'about')}>
              <div class="spacer">
                <strong>О приложении</strong>
                <small>Версия 0.1 · Открытый исходный код (GPL-3.0)</small>
              </div>
              <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
            </button>
          </div>
        </section>
      {/if}
    {/key}
  </main>

  <nav aria-label="Основная навигация" class="bottom" style={`--nav-index:${navIndex}`}>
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
      <span class="nav-label">Главная</span>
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
      <span class="nav-label">Правила</span>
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
      <span class="nav-label">Параметры</span>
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
      <div class="sheet-head">
        <h2 id="sheetTitle">
          {#if activeSheet === 'modeChoice'}Режим работы
          {:else if activeSheet === 'engines'}Движок обхода
          {:else if activeSheet === 'doctor'}Диагностика системы
          {:else if activeSheet === 'dns'}Настройка DNS
          {:else if activeSheet === 'profiles'}Стратегии Flowseal 2.0.0
          {:else if activeSheet === 'ruleEditor'}{editingRuleIndex === null ? 'Новое правило' : 'Изменить правило'}
          {:else if activeSheet === 'serviceDetail'}Проверка: {selectedService?.service_id ?? 'Сервис'}
          {:else if activeSheet === 'log'}Журнал событий
          {:else if activeSheet === 'history'}Резервные копии
          {:else if activeSheet === 'explain'}Тест сайта
          {:else if activeSheet === 'advanced'}Для продвинутых
          {:else if activeSheet === 'hybridChecker'}Гибридный режим
          {:else if activeSheet === 'gamingGuard'}Игровой режим
          {:else if activeSheet === 'studio'}Сравнение стратегий
          {:else if activeSheet === 'packetLab'}Тест правил (офлайн)
          {:else if activeSheet === 'memory'}Память сетей
          {:else if activeSheet === 'radar'}Анонимная статистика
          {:else if activeSheet === 'plugins'}Защита плагинов
          {:else if activeSheet === 'generator'}Умный генератор стратегий
          {:else if activeSheet === 'tgws'}TG WS Proxy (Telegram)
          {:else if activeSheet === 'clashImport'}Импорт Clash / Mihomo (.yaml)
          {:else if activeSheet === 'coreUpdate'}Ядро nexus-core (GitHub)
          {:else if activeSheet === 'tour'}{TOUR_STEPS[tourStep].title}
          {:else if activeSheet === 'apiConfig'}Локальное соединение
          {:else}О приложении{/if}
        </h2>
        <button
          type="button"
          class="iconbtn"
          aria-label="Закрыть"
          onclick={() => (activeSheet = null)}
        >
          ✕
        </button>
      </div>

      {#if activeSheet === 'modeChoice'}
        <p class="sheet-note">
          Выберите, как приложение должно управлять обходом блокировок. Для большинства пользователей
          достаточно <strong>Классического режима</strong>.
        </p>
        <div class="group">
          <button type="button" class="item" onclick={() => void selectMode('classic')}>
            <div class="spacer">
              <strong>Классический режим</strong>
              <small>Работает один выбранный профиль Flowseal 2.0.0 — стабильно и предсказуемо</small>
            </div>
            <span class="tag" class:good={currentMode === 'classic'}>
              {currentMode === 'classic' ? 'Выбран' : 'Выбрать'}
            </span>
          </button>
          <button type="button" class="item" onclick={() => void selectMode('smart')}>
            <div class="spacer">
              <strong>Умный режим</strong>
              <small>Сам пробует запасной профиль, если сайты перестали открываться</small>
            </div>
            <span class="tag" class:good={currentMode === 'smart'}>
              {currentMode === 'smart' ? 'Выбран' : 'Выбрать'}
            </span>
          </button>
        </div>
      {:else if activeSheet === 'dns'}
        <p class="sheet-note">
          DNS переводит имена сайтов (например, youtube.com) в IP-адреса. Выбранный вариант
          используется внутри приложения и <strong>не ломает</strong> системные настройки Windows.
        </p>
        <div class="group">
          {#each (['system', 'plain', 'doh', 'dot'] as DnsMode[]) as m (m)}
            <button type="button" class="item" onclick={() => void selectDns(m)}>
              <div class="spacer">
                <strong>{dnsLabel(m)}</strong>
                <small>{dnsDesc(m)}</small>
              </div>
              <span class="tag" class:good={currentDns === m}>
                {currentDns === m ? 'Активен' : 'Выбрать'}
              </span>
            </button>
          {/each}
        </div>
      {:else if activeSheet === 'profiles'}
        <p class="sheet-note">
          Здесь собраны ваши собственные стратегии и официальные профили <strong>Flowseal 2.0.0</strong>.
          Если какой-то сайт не открывается — выберите другой профиль или создайте свой в генераторе.
        </p>
        <div class="tour-actions">
          <button
            type="button"
            class="pill primary"
            onclick={() => {
              activeSheet = 'generator';
              void previewGeneratedStrategy();
            }}
          >
            + Создать свою стратегию
          </button>
          <button
            type="button"
            class="pill"
            disabled={importingProfiles}
            onclick={() => void syncFlowsealFromGithub(false)}
          >
            {importingProfiles ? 'Загрузка…' : 'Обновить Flowseal'}
          </button>
        </div>

        {#if customStrategies.length > 0}
          <div class="section-head"><b>Мои стратегии ({customStrategies.length})</b></div>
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
                  <small>{cs.summary_badge} · {cs.profile.args.length} арг.</small>
                </button>
                <button
                  type="button"
                  class="tag"
                  class:good={activeProfileName === cs.profile.name}
                  onclick={() => void selectCustomStrategy(cs.profile.name)}
                >
                  {activeProfileName === cs.profile.name ? 'Выбран' : 'Выбрать'}
                </button>
                <button
                  type="button"
                  class="tag"
                  aria-label="Удалить стратегию"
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
                  <small>{bc.actual_sha256 ? `${bc.actual_sha256.slice(0, 14)}…` : 'отсутствует'}</small>
                </div>
                <span class="tag" class:good={bc.matched}>
                  {bc.matched ? 'SHA256 OK' : 'Не совпал'}
                </span>
              </div>
            {/each}
          </div>
        {/if}

        {#if importedProfiles.length > 0}
          <div class="section-head"><b>Стратегии ({importedProfiles.length})</b></div>
          <div class="group">
            {#each importedProfiles as p (p.name)}
              <button
                type="button"
                class="item"
                onclick={() => void selectFlowsealProfile(p.name)}
              >
                <div class="spacer">
                  <strong>{p.name}</strong>
                  <small>{p.args.length} арг. · {p.source_sha256.slice(0, 10)}…</small>
                </div>
                <span class="tag" class:good={activeProfileName === p.name}>
                  {activeProfileName === p.name ? 'Выбран' : 'Выбрать'}
                </span>
              </button>
            {/each}
          </div>
        {:else}
          <label class="field" style="margin-top:12px">
            Или указать локальную папку вручную
            <input bind:value={flowsealDir} placeholder="C:\Users\...\NexusCore\flowseal-2.0.0" />
          </label>
          <button
            type="button"
            class="pill"
            disabled={importingProfiles}
            onclick={() => void importFlowsealProfiles()}
          >
            Импортировать из папки
          </button>
        {/if}
      {:else if activeSheet === 'ruleEditor'}
        <p class="sheet-note">
          Декларативное правило в стиле Clash/Mihomo, которое работает прямо поверх <strong>Zapret2</strong>
          (отдельный прокси-движок не нужен).
        </p>
        <div class="log-filters" role="group" aria-label="Тип правила">
          <button
            type="button"
            class="log-chip"
            class:active={ruleMatchType === 'domain'}
            onclick={() => (ruleMatchType = 'domain')}
          >
            DOMAIN-SUFFIX
          </button>
          <button
            type="button"
            class="log-chip"
            class:active={ruleMatchType === 'ip_cidr'}
            onclick={() => (ruleMatchType = 'ip_cidr')}
          >
            IP-CIDR
          </button>
          <button
            type="button"
            class="log-chip"
            class:active={ruleMatchType === 'port'}
            onclick={() => (ruleMatchType = 'port')}
          >
            DST-PORT
          </button>
        </div>
        {#if ruleMatchType === 'domain'}
          <label class="field">
            Домен (сработает и для поддоменов, например youtube.com)
            <input bind:value={ruleDomain} placeholder="youtube.com" />
          </label>
        {:else if ruleMatchType === 'ip_cidr'}
          <label class="field">
            IP-подсеть (CIDR, например 198.51.100.0/24)
            <input bind:value={ruleIpCidr} placeholder="198.51.100.0/24" />
          </label>
        {/if}
        <label class="field">
          Порт {ruleMatchType === 'port' ? '(обязательно, 1–65535)' : '(необязательно, например 443)'}
          <input bind:value={rulePort} placeholder="443" />
        </label>
        <label class="field">
          Действие для этого правила
          <select bind:value={ruleAction}>
            <option value="zapret2">Через обход блокировок (Zapret2)</option>
            <option value="direct">Напрямую без обхода (Direct)</option>
            <option value="block">Заблокировать (Block)</option>
          </select>
        </label>
        <div class="tour-actions">
          <button type="button" class="pill primary" onclick={() => void saveRule()}>
            Сохранить правило
          </button>
          {#if editingRuleIndex !== null}
            <button type="button" class="pill" onclick={() => void deleteRule()}>
              Удалить
            </button>
          {/if}
        </div>
      {:else if activeSheet === 'serviceDetail'}
        <p class="sheet-note">
          Текущий статус: <strong>{formatServiceState(selectedService?.state ?? 'unknown')}</strong>
        </p>
        <p class="sheet-note">
          {selectedService?.evidence ?? 'Проверка ещё не запускалась. Нажмите кнопку ниже, чтобы измерить реальное время отклика по TCP 443.'}
        </p>
        <button
          type="button"
          class="pill primary"
          disabled={probingHealth}
          onclick={() => void runHealthProbe()}
        >
          {probingHealth ? 'Проверяем доступность…' : 'Проверить доступность сейчас'}
        </button>
        {#if selectedService?.service_id === 'Telegram'}
          <button
            type="button"
            class="pill"
            onclick={() => {
              activeSheet = 'tgws';
              void loadTgWsStatus();
            }}
          >
            {tgwsStatus?.running
              ? `TG WS Proxy работает (:${tgwsStatus.port}) — настройки`
              : 'Включить встроенный TG WS Proxy'}
          </button>
        {/if}
        <button
          type="button"
          class="pill"
          onclick={() => {
            activeSheet = 'doctor';
            void executeDoctor();
          }}
        >
          Открыть полную диагностику
        </button>
      {:else if activeSheet === 'log'}
        <p class="sheet-note">
          Живые логи ядра и процесса <code>winws2.exe</code> (обновляются автоматически). Также
          сохраняются в файл{logFilePath ? `: ${logFilePath}` : ' nexus.log'}.
        </p>
        <div class="log-filters" role="group" aria-label="Фильтр логов">
          <button
            type="button"
            class="log-chip"
            class:active={logFilter === 'all'}
            onclick={() => (logFilter = 'all')}
          >
            Все
          </button>
          <button
            type="button"
            class="log-chip"
            class:active={logFilter === 'core'}
            onclick={() => (logFilter = 'core')}
          >
            Ядро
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
            Ошибки
          </button>
        </div>
        <div class="tour-actions" style="margin-bottom:10px">
          <button type="button" class="pill primary" onclick={() => void copyLogsToClipboard()}>
            Копировать логи
          </button>
          <button type="button" class="pill" onclick={() => void clearAllLogs()}>
            Очистить
          </button>
        </div>
        {#if combinedLogs.length === 0}
          <p class="sheet-note">По выбранному фильтру записей пока нет.</p>
        {:else}
          <div class="log-console">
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
        <p class="sheet-note">
          Движок отвечает за саму работу обхода. Приложение запускает только проверенные файлы
          официального релиза <strong>Zapret2 v1.0.7</strong> и автоматически запрашивает права
          администратора при старте.
        </p>
        {#if backends.length === 0}
          <p class="sheet-note">
            Файлы движка ещё не скачаны. Нажмите кнопку ниже — приложение само загрузит Flowseal
            2.0.0 с GitHub и проверит подлинность файлов.
          </p>
          <button
            type="button"
            class="pill primary"
            onclick={() => {
              activeSheet = 'profiles';
              void syncFlowsealFromGithub(false);
            }}
          >
            Скачать и проверить Flowseal 2.0.0
          </button>
        {:else}
          <div class="group">
            {#each backends as b (b.id)}
              <div class="item">
                <div class="spacer">
                  <strong>{b.id === 'zapret2' ? 'Zapret2 (winws2.exe)' : b.id}</strong>
                  <small>{b.version ?? 'версия не определена'} · файлы проверены по SHA256</small>
                </div>
                <span class="tag" class:good={b.available}>
                  {b.trust === 'VERIFIED' ? 'Проверен' : b.trust}
                </span>
              </div>
            {/each}
          </div>
        {/if}
        <div class="section-head"><b>Встроенный прокси для Telegram</b></div>
        <div class="group">
          <button
            type="button"
            class="item"
            onclick={() => {
              activeSheet = 'tgws';
              void loadTgWsStatus();
            }}
          >
            <div class="spacer">
              <strong>TG WS Proxy (MTProto → WSS)</strong>
              <small>
                {tgwsStatus?.running
                  ? `Слушает ${tgwsStatus.listen_addr} · без прав администратора`
                  : 'Встроенный Rust-мост через wss://kws*.web.telegram.org/apiws'}
              </small>
            </div>
            <span class="tag" class:good={tgwsStatus?.running}>
              {tgwsStatus?.running ? `:${tgwsStatus.port}` : 'Выкл'}
            </span>
          </button>
        </div>
      {:else if activeSheet === 'tgws'}
        <p class="sheet-note">
          Локальный MTProto-прокси работает только на <code>127.0.0.1</code> внутри Nexus Core, без
          сторонних серверов и без прав администратора. Соединения Telegram оборачиваются в TLS
          WebSocket (<code>wss://kws*.web.telegram.org/apiws</code>).
        </p>
        <div class="group">
          <div class="item">
            <div class="spacer">
              <strong>{tgwsStatus?.running ? 'Прокси запущен' : 'Прокси остановлен'}</strong>
              <small>
                {tgwsStatus?.running
                  ? `Адрес: ${tgwsStatus.listen_addr}`
                  : 'Включите и нажмите «Подключить в Telegram»'}
              </small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={tgwsStatus?.running ?? false}
              aria-label="Включить TG WS Proxy"
              class="switch"
              class:on={tgwsStatus?.running ?? false}
              disabled={tgwsBusy || !connected}
              onclick={() => void toggleTgWs()}
            ></button>
          </div>
          <div class="item">
            <div class="spacer">
              <strong>TCP fallback при отказе WS</strong>
              <small>Если дата-центр не ответил по WebSocket, пробовать прямой TCP 443</small>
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
          <div class="tgws-stats">
            <div class="tgws-stat">
              <small>Подключения</small>
              <strong>{tgwsStatus.connections_active} / {tgwsStatus.connections_total}</strong>
            </div>
            <div class="tgws-stat">
              <small>WS / TCP fallback</small>
              <strong>{tgwsStatus.connections_ws} / {tgwsStatus.connections_tcp_fallback}</strong>
            </div>
            <div class="tgws-stat">
              <small>Отправлено</small>
              <strong>{formatBytes(tgwsStatus.bytes_up)}</strong>
            </div>
            <div class="tgws-stat">
              <small>Получено</small>
              <strong>{formatBytes(tgwsStatus.bytes_down)}</strong>
            </div>
          </div>

          <button
            type="button"
            class="pill primary"
            disabled={tgwsBusy || !connected}
            onclick={() => void openTgProxyInTelegram()}
          >
            {tgwsStatus.running ? 'Подключить в Telegram' : 'Запустить и подключить в Telegram'}
          </button>

          <div class="tour-actions">
            <button type="button" class="pill" onclick={() => void copyTgProxyLink()}>
              Скопировать tg://
            </button>
            <button
              type="button"
              class="pill"
              disabled={tgwsBusy}
              onclick={() => void regenerateTgWsSecret()}
            >
              Новый секрет
            </button>
          </div>

          <label class="field">
            Локальный порт (1024–65535)
            <input
              type="number"
              min="1024"
              max="65535"
              bind:value={tgwsPortInput}
              placeholder="1443"
            />
          </label>
          <button
            type="button"
            class="pill"
            disabled={tgwsBusy || !connected}
            onclick={() => void applyTgWsSettings()}
          >
            Применить порт и перезапустить
          </button>

          {#if tgwsStatus.last_error}
            <p class="sheet-note" style="margin-top:10px;color:var(--md-sys-color-error)">
              Последняя ошибка: {tgwsStatus.last_error}
            </p>
          {/if}
        {/if}
      {:else if activeSheet === 'clashImport'}
        <p class="sheet-note">
          Загрузите или вставьте override-файл <code>.yaml</code> из Clash Party / Mihomo. Домены,
          IP-CIDR, порты, <code>GEOIP,lan</code>, <code>GEOSITE</code> и <code>MATCH</code>
          конвертируются в правила Nexus Core с честным отчётом о несовместимых строках.
        </p>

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
          <strong>{clashFileName ? `Файл: ${clashFileName}` : 'Перетащите .yaml сюда или нажмите'}</strong>
          <small>Поддерживаются секции rules:, payload:, dns:, rule-providers:</small>
        </label>

        <label class="field">
          Или вставьте текст YAML напрямую
          <textarea
            rows="6"
            bind:value={clashYamlText}
            placeholder="rules:&#10;  - DOMAIN-SUFFIX,claude.ai,🚀 Smart Auto&#10;  - DOMAIN-SUFFIX,ru,DIRECT&#10;  - MATCH,DIRECT"
            oninput={() => (clashReport = null)}
          ></textarea>
        </label>

        <div class="gen-mode-tabs" role="tablist" aria-label="Куда направлять прокси-группы">
          <button
            type="button"
            class="gen-mode-tab"
            class:active={clashProxyAction === 'zapret2'}
            onclick={() => {
              clashProxyAction = 'zapret2';
              clashReport = null;
            }}
          >
            Обход (Zapret2)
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
            Прокси (Mihomo)
          </button>
        </div>

        <div class="gen-mode-tabs" role="tablist" aria-label="Режим объединения">
          <button
            type="button"
            class="gen-mode-tab"
            class:active={clashImportMode === 'replace'}
            onclick={() => (clashImportMode = 'replace')}
          >
            Заменить текущие
          </button>
          <button
            type="button"
            class="gen-mode-tab"
            class:active={clashImportMode === 'merge'}
            onclick={() => (clashImportMode = 'merge')}
          >
            Добавить к текущим
          </button>
        </div>

        <div class="group" style="margin-bottom:10px">
          <div class="item">
            <div class="spacer">
              <strong>Применить DNS из YAML</strong>
              <small>Переключит режим DNS (DoH / DoT), если он указан в файле</small>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={clashApplyDns}
              aria-label="Применить DNS из YAML"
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
          {clashBusy ? 'Разбираем YAML…' : 'Разобрать и проверить'}
        </button>

        {#if clashReport}
          <div class="tgws-stats">
            <div class="tgws-stat">
              <small>Конвертировано</small>
              <strong>{clashReport.converted_count}</strong>
            </div>
            <div class="tgws-stat">
              <small>По умолчанию</small>
              <strong>{clashReport.default_action ? actionLabel(clashReport.default_action) : 'Без изм.'}</strong>
            </div>
            <div class="tgws-stat">
              <small>PROCESS-NAME</small>
              <strong>{clashReport.skipped_process_count > 0 ? `Проп. ${clashReport.skipped_process_count}` : 'OK'}</strong>
            </div>
            <div class="tgws-stat">
              <small>DNS из файла</small>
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
                <div class="clash-preview-more">… и ещё {clashReport.rules.length - 20} правил</div>
              {/if}
            </div>
          {/if}

          <button
            type="button"
            class="pill primary"
            disabled={clashBusy || clashReport.converted_count === 0}
            onclick={() => void runClashYamlImport(true)}
          >
            Применить {clashReport.converted_count} правил
          </button>
        {/if}
      {:else if activeSheet === 'coreUpdate'}
        <p class="sheet-note">
          Клиент скачивает официальный бинарник <code>nexusd-windows-x64.exe</code> напрямую из
          GitHub Releases репозитория ядра, проверяет контрольную сумму по <code>SHA256SUMS.txt</code>
          (без совпадения SHA256 файл отклоняется) и сразу запускает ядро без перезапуска клиента.
        </p>

        <div class="group" style="margin-bottom:10px">
          <div class="item">
            <div class="spacer">
              <strong>Статус ядра</strong>
              <small>{coreBinaryPath ?? 'Ещё не установлено (%LOCALAPPDATA%\\NexusCore\\bin\\nexusd.exe)'}</small>
            </div>
            <span class="tag" class:good={coreInstalled}>
              {coreInstalled ? (coreInstalledTag ?? 'Работает') : 'Нет файла'}
            </span>
          </div>
          {#if coreInstalledSha256}
            <div class="item">
              <div class="spacer">
                <strong>SHA256 проверен</strong>
                <small style="font-family:var(--font-mono);word-break:break-all">{coreInstalledSha256}</small>
              </div>
            </div>
          {/if}
        </div>

        <label class="field">
          Репозиторий ядра на GitHub (owner/repo)
          <input
            type="text"
            bind:value={coreRepoInput}
            placeholder="your-name/nexus-core"
          />
        </label>

        <label class="field">
          Тег релиза (latest или v0.1.0)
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
            ? 'Скачиваем и проверяем SHA256…'
            : coreInstalled
              ? 'Обновить ядро с GitHub'
              : 'Скачать и запустить ядро'}
        </button>
      {:else if activeSheet === 'doctor'}
        <p class="sheet-note">
          Быстрая безопасная проверка (ничего не меняет в Windows): проверяет права администратора,
          наличие проверенного движка и отсутствие конфликтов.
        </p>
        {#if doctorLoading}
          <p class="sheet-note">Проверяем систему…</p>
        {:else if doctorReport}
          <p class="sheet-note">
            Права запуска:
            <strong>
              {doctorReport.privilege_status === 'elevated'
                ? 'Администратор (ОК)'
                : doctorReport.privilege_status === 'standard_user'
                  ? 'Обычный пользователь (нужен запуск от имени Администратора)'
                  : 'Не определено'}
            </strong>
          </p>
          <div class="group">
            {#each doctorReport.items as item (item.id)}
              <div class="item">
                <div class="spacer">
                  <strong>{item.summary}</strong>
                  <small>{item.evidence}</small>
                </div>
                <span class="tag" class:good={item.severity === 'ok'}>{item.severity}</span>
              </div>
            {/each}
          </div>
        {:else}
          <p class="sheet-note">Нажмите для запуска диагностики.</p>
        {/if}
      {:else if activeSheet === 'history'}
        <p class="sheet-note">
          Каждое изменение правил или режима автоматически сохраняется здесь. Если новые настройки
          перестали работать — просто нажмите <strong>«Вернуть»</strong> напротив прошлой версии.
        </p>
        <button type="button" class="pill primary" onclick={() => void createManualSnapshot()}>
          Сохранить текущие настройки
        </button>
        {#if snapshots.length === 0}
          <p class="sheet-note" style="margin-top:10px">Сохранённых копий пока нет.</p>
        {:else}
          <div class="group" style="margin-top:10px">
            {#each snapshots as snap (snap.id)}
              <div class="item">
                <div class="spacer">
                  <strong>Версия #{snap.revision} · {snap.note}</strong>
                  <small>{snap.integrity === 'valid' ? 'Целостность ОК' : 'Повреждён'}</small>
                </div>
                <button
                  type="button"
                  class="tag"
                  disabled={snap.integrity !== 'valid'}
                  onclick={() => void restoreSnapshotById(snap.id)}
                >
                  Вернуть
                </button>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'explain'}
        <p class="sheet-note">
          Введите любой адрес сайта и порт, чтобы точно узнать, какое из ваших правил сработает для
          него (обход, напрямую или блокировка).
        </p>
        <label class="field">
          Адрес сайта
          <input bind:value={explainDomain} placeholder="youtube.com" />
        </label>
        <label class="field">
          Порт (обычно 443 для HTTPS)
          <input type="number" bind:value={explainPort} min="1" max="65535" />
        </label>
        <button type="button" class="pill primary" onclick={() => void runRuleExplain()}>
          Проверить маршрут
        </button>
        {#if explainResult}
          <div class="group" style="margin-top:10px">
            <div class="item">
              <div class="spacer">
                <strong>Результат: {actionLabel(explainResult.action as RuleAction)}</strong>
                <small>
                  {explainResult.fallback_used
                    ? 'Своих правил для этого сайта нет — сработало действие по умолчанию'
                    : `Сработало ваше правило: ${explainResult.matched_rule_id}`}
                </small>
              </div>
            </div>
          </div>
        {/if}
      {:else if activeSheet === 'advanced'}
        <p class="sheet-note">
          Дополнительные инструменты для тонкой проверки стратегий, правил и приватности. В обычной
          работе их можно не трогать.
        </p>
        <div class="group">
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
              <strong>Сравнение стратегий и проверка Lua</strong>
              <small>Чем отличаются два профиля Flowseal и безопасен ли скрипт</small>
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
              <strong>Тест правил (офлайн)</strong>
              <small>Проверка ваших правил на 3 тестовых сайтах без захвата трафика</small>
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
              <strong>Память сетей</strong>
              <small>Какие стратегии лучше работали на этом ПК (можно очистить)</small>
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
              <strong>Анонимная статистика (Radar)</strong>
              <small>По умолчанию полностью выключена</small>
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
              <strong>Проверка совместимости (Hybrid)</strong>
              <small>Только если подключаете сторонний прокси-движок рядом с Zapret2</small>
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
              <strong>Защита плагинов</strong>
              <small>Ограничения прав и запрет непроверенных расширений</small>
            </div>
            <svg class="ico chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
      {:else if activeSheet === 'hybridChecker'}
        <p class="sheet-note">
          Гибридный режим позволяет запускать <strong>Zapret2</strong> и <strong>прокси Mihomo</strong>
          вместе. Здесь можно проверить вашу комбинацию, чтобы движки не мешали друг другу и не
          создали петлю трафика.
        </p>
        <div class="group">
          <div class="item">
            <div class="spacer">
              <strong>Zapret2 (обход на портах 80 и 443)</strong>
              <small>Основной движок обхода блокировок</small>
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
              <strong>Mihomo (прокси-движок)</strong>
              <small>Дополнительный маршрут для отдельных сайтов</small>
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
              <strong>Глобальный TUN в Mihomo</strong>
              <small>Нельзя включать вместе с Zapret2 — будет конфликт перехвата</small>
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
              <strong>Проверено на тестовой Windows VM</strong>
              <small>Подтверждение безопасности связки перед включением</small>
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
          Локальный порт прокси Mihomo (например, 7890; порт 443 вызовет конфликт)
          <input
            type="number"
            bind:value={hybridProxyPort}
            min="1"
            max="65535"
            onchange={() => void runHybridValidation()}
          />
        </label>
        <button type="button" class="pill primary" onclick={() => void runHybridValidation()}>
          Проверить совместимость
        </button>
        {#if hybridResult}
          <div class="group" style="margin-top:10px">
            <div class="item">
              <div class="spacer">
                <strong>Конфликтов нет: {hybridResult.mode_summary}</strong>
                {#if hybridResult.warnings.length > 0}
                  <small>{hybridResult.warnings[0]}</small>
                {/if}
              </div>
              <span class="tag good">ОК</span>
            </div>
          </div>
        {:else if hybridError}
          <div class="group" style="margin-top:10px">
            <div class="item">
              <div class="spacer">
                <strong>Связка заблокирована защитой</strong>
                <small>{hybridError}</small>
              </div>
              <span class="tag">Конфликт</span>
            </div>
          </div>
        {/if}
      {:else if activeSheet === 'gamingGuard'}
        <p class="sheet-note">
          Пускает игровой трафик <strong>напрямую</strong>, чтобы не рос пинг и не срабатывал
          античит. Укажите подсеть или UDP-порт игры. Фильтр по имени <code>.exe</code> в Zapret2
          не поддерживается — если введёте его, приложение честно предупредит об этом.
        </p>
        <label class="field">
          Игровая подсеть (IP/маска)
          <input bind:value={gamingCidr} placeholder="198.51.100.0/24" />
        </label>
        <label class="field">
          Игровой UDP-порт
          <input type="number" bind:value={gamingPort} min="1" max="65535" />
        </label>
        <label class="field">
          Файл игры (.exe — для проверки ограничений движка)
          <input bind:value={gamingApp} placeholder="cs2.exe" />
        </label>
        <button type="button" class="pill primary" onclick={() => void runGamingGuardPreview()}>
          Проверить игровые правила
        </button>
        {#if gamingPreview}
          <div class="group" style="margin-top:10px">
            {#each gamingPreview.direct_rules as r (r.id)}
              <div class="item">
                <div class="spacer">
                  <strong>Игровое правило ({r.id})</strong>
                  <small>Подсеть {r.ip_cidr ?? 'любая'} · UDP {r.port ?? 'любой'}</small>
                </div>
                <span class="tag good">Напрямую</span>
              </div>
            {/each}
            {#each gamingPreview.warnings as w (w.exclusion_id)}
              <div class="item">
                <div class="spacer">
                  <strong>Фильтр по .exe не поддерживается</strong>
                  <small>Zapret2 работает на сетевом уровне и не видит имя программы — используйте подсеть или порт.</small>
                </div>
                <span class="tag">Важно</span>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'studio'}
        <p class="sheet-note">
          Помогает сравнить любые две стратегии Flowseal между собой (увидеть, какие аргументы и
          файлы отличаются) и безопасно проверить Lua-код на опасные системные команды без запуска.
        </p>
        {#if importedProfiles.length >= 2}
          <label class="field">
            Первая стратегия
            <select bind:value={studioBase}>
              {#each importedProfiles as p (p.name)}
                <option value={p.name}>{p.name}</option>
              {/each}
            </select>
          </label>
          <label class="field">
            Вторая стратегия
            <select bind:value={studioTarget}>
              {#each importedProfiles as p (p.name)}
                <option value={p.name}>{p.name}</option>
              {/each}
            </select>
          </label>
          <button type="button" class="pill primary" onclick={() => void runStudioDiff()}>
            Показать отличия
          </button>
          {#if studioDiffResult}
            <div class="group" style="margin-top:8px">
              <div class="item">
                <div class="spacer">
                  <strong>{studioDiffResult.from_name} → {studioDiffResult.to_name}</strong>
                  <small>
                    Аргументы: +{studioDiffResult.added_args.length} / −{studioDiffResult.removed_args.length}
                    · Файлы: +{studioDiffResult.added_files.length} / −{studioDiffResult.removed_files.length}
                  </small>
                </div>
              </div>
            </div>
          {/if}
        {:else}
          <p class="sheet-note">Сначала скачайте стратегии Flowseal 2.0.0 во вкладке «Правила».</p>
        {/if}
        <label class="field" style="margin-top:12px">
          Проверка Lua-скрипта на безопасность (попробуйте вписать <code>os.execute</code>)
          <textarea rows="3" bind:value={studioLuaSource}></textarea>
        </label>
        <button type="button" class="pill" onclick={() => void runStudioLuaCheck()}>
          Проверить скрипт без запуска
        </button>
        {#if studioLuaResult}
          <p class="sheet-note" style="margin-top:8px">
            <strong>Безопасно ({studioLuaResult.bytes} Б):</strong> {studioLuaResult.note}
          </p>
        {:else if studioLuaError}
          <p class="sheet-note" style="margin-top:8px">
            <strong>Заблокировано:</strong> {studioLuaError}
          </p>
        {/if}
      {:else if activeSheet === 'packetLab'}
        <p class="sheet-note">
          Проверяет ваши текущие правила на 3 встроенных примерах (YouTube, Discord и обычный сайт)
          полностью офлайн — ваш реальный трафик при этом не перехватывается.
        </p>
        <button type="button" class="pill primary" onclick={() => void runPacketLabReplay()}>
          Запустить проверку правил
        </button>
        {#if labReport}
          <div class="group" style="margin-top:10px">
            <div class="item">
              <div class="spacer">
                <strong>Совпало {labReport.matched_expected} из {labReport.total_fixtures}</strong>
                <small>Хеш теста: {labReport.scenario_sha256.slice(0, 14)}…</small>
              </div>
              <span class="tag good">
                {labReport.matched_expected}/{labReport.total_fixtures}
              </span>
            </div>
            {#each labReport.mismatches as m (m)}
              <div class="item">
                <div class="spacer">
                  <strong>Отличие от эталона</strong>
                  <small>{m}</small>
                </div>
              </div>
            {/each}
          </div>
        {/if}
      {:else if activeSheet === 'memory'}
        <p class="sheet-note">
          Приложение может запоминать локально на вашем компьютере, какая стратегия лучше работала
          в текущей сети. Эти данные никуда не отправляются и автоматически устаревают.
        </p>
        {#if memoryRecords.length === 0}
          <p class="sheet-note">Сохранённых записей пока нет.</p>
        {:else}
          <div class="group">
            {#each memoryRecords as rec (`${rec.network_alias}-${rec.profile_name}`)}
              <div class="item">
                <div class="spacer">
                  <strong>{rec.network_alias} · {rec.profile_name}</strong>
                  <small>Успешно: {rec.success_count} · Ошибок: {rec.failure_count}</small>
                </div>
                <span class="tag">{rec.backend_id}</span>
              </div>
            {/each}
          </div>
        {/if}
        <button type="button" class="pill" onclick={() => void clearAllMemory()}>
          Очистить память сетей
        </button>
      {:else if activeSheet === 'radar'}
        <p class="sheet-note">
          Добровольная анонимная статистика успешности стратегий. По умолчанию <strong>выключена</strong>.
          Никакие IP-адреса, посещённые сайты или идентификаторы ПК никогда не собираются.
        </p>
        <div class="group">
          <div class="item">
            <div class="spacer">
              <strong>Разрешить статистику (Radar)</strong>
              <small>
                Минимум {radarConsent?.min_cohort_size ?? 50} участников · Хранение до
                {radarConsent?.max_retention_days ?? 30} дней · В сеть сейчас не отправляется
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
        <p class="sheet-note">
          Здесь показаны правила безопасности для расширений. Любые непроверенные плагины
          заблокированы по умолчанию, а у разрешённых нет доступа к файлам, интернету и запуску программ.
        </p>
        {#if pluginPolicy}
          <div class="group">
            <div class="item">
              <div class="spacer">
                <strong>Непроверенные плагины</strong>
                <small>Запуск сторонних модулей без подписи</small>
              </div>
              <span class="tag">{pluginPolicy.allow_untrusted ? 'Разрешено' : 'Запрещено'}</span>
            </div>
            <div class="item">
              <div class="spacer">
                <strong>Что разрешено доверенным плагинам</strong>
                <small>Только чтение статуса доступности и обезличенных событий</small>
              </div>
            </div>
            <div class="item">
              <div class="spacer">
                <strong>Ограничения ресурсов</strong>
                <small>
                  Память до {Math.round(pluginPolicy.max_quota.max_memory_bytes / 1024 / 1024)} МБ ·
                  Время до {pluginPolicy.max_quota.max_execution_ms} мс
                </small>
              </div>
            </div>
          </div>
        {/if}
      {:else if activeSheet === 'generator'}
        <div class="gen-mode-tabs" role="tablist" aria-label="Режим генератора">
          <button
            type="button"
            role="tab"
            aria-selected={genMode === 'simple'}
            class="gen-mode-tab"
            class:active={genMode === 'simple'}
            onclick={() => (genMode = 'simple')}
          >
            Упрощённый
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
            Сложный
          </button>
        </div>

        {#if genMode === 'simple'}
          <p class="sheet-note">
            Выберите готовый сценарий под ваши задачи или соберите сразу 3 разных умных варианта в
            один клик — без сложных параметров.
          </p>

          <button
            type="button"
            class="pill primary"
            disabled={genBusy}
            onclick={() => void runSmartPackGenerator()}
          >
            {genBusy ? 'Подбираем варианты…' : 'Подобрать 3 умных варианта'}
          </button>

          {#if smartPack.length > 0}
            <div class="section-head"><b>Готовые варианты (выберите любой)</b></div>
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
                    Применить
                  </button>
                </div>
              {/each}
            </div>
          {/if}

          <div class="section-head"><b>Или выберите цель</b></div>
          <div class="gen-preset-grid" role="group" aria-label="Выбор цели">
            <button
              type="button"
              class="gen-preset-card"
              class:active={genPreset === 'balanced'}
              onclick={() => applyGeneratorPreset('balanced')}
            >
              <strong>Баланс</strong>
              <small>Для YouTube, Discord и всех сайтов</small>
            </button>
            <button
              type="button"
              class="gen-preset-card"
              class:active={genPreset === 'aggressive_tspu'}
              onclick={() => applyGeneratorPreset('aggressive_tspu')}
            >
              <strong>Анти-ТСПУ</strong>
              <small>Усиленный обход при жёстких блоках</small>
            </button>
            <button
              type="button"
              class="gen-preset-card"
              class:active={genPreset === 'sni_shield'}
              onclick={() => applyGeneratorPreset('sni_shield')}
            >
              <strong>SNI-Щит</strong>
              <small>Скрывает имя открываемого сайта</small>
            </button>
            <button
              type="button"
              class="gen-preset-card"
              class:active={genPreset === 'low_latency'}
              onclick={() => applyGeneratorPreset('low_latency')}
            >
              <strong>Мин. пинг</strong>
              <small>Лёгкий режим для игр и звонков</small>
            </button>
          </div>

          <div class="section-head"><b>Что нужно открывать</b></div>
          <div class="log-filters" role="group" aria-label="Сервисы">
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
              Общие сайты
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genGameFilter}
              onclick={() => (genGameFilter = !genGameFilter)}
            >
              Игровые порты
            </button>
          </div>

          <label class="field">
            Свои сайты (необязательно, через запятую)
            <input bind:value={genDomainsText} placeholder="x.com, instagram.com, rutracker.org" />
          </label>

          <button
            type="button"
            class="pill primary"
            style="margin-top:4px"
            disabled={genBusy}
            onclick={() => void saveAndApplyStrategy(buildGeneratorSpec())}
          >
            {genBusy ? 'Создаём…' : 'Создать и применить'}
          </button>
        {:else}
          <p class="sheet-note">
            Полный контроль над флагами <strong>Zapret2 v1.0.7</strong> (`lua-desync`, `split_pos`,
            `seqovl`, QUIC, YouTube WS и пользовательские домены) с проверкой перед запуском.
          </p>

          <div class="log-filters" role="group" aria-label="Базовый пресет">
            <button
              type="button"
              class="log-chip"
              class:active={genPreset === 'balanced'}
              onclick={() => applyGeneratorPreset('balanced')}
            >
              Баланс
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genPreset === 'aggressive_tspu'}
              onclick={() => applyGeneratorPreset('aggressive_tspu')}
            >
              Анти-ТСПУ
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genPreset === 'sni_shield'}
              onclick={() => applyGeneratorPreset('sni_shield')}
            >
              SNI-Щит
            </button>
            <button
              type="button"
              class="log-chip"
              class:active={genPreset === 'low_latency'}
              onclick={() => applyGeneratorPreset('low_latency')}
            >
              Мин. пинг
            </button>
          </div>

          <label class="field">
            Название стратегии
            <input bind:value={genName} placeholder="Моя стратегия" />
          </label>

          <label class="field">
            Метод обхода TLS (`lua-desync`)
            <select
              bind:value={genTls}
              onchange={() => {
                genPreset = 'custom';
                void previewGeneratedStrategy();
              }}
            >
              <option value="multisplit">Multisplit + SeqOvl (универсальный)</option>
              <option value="fake_seq_multisplit">Fake Seq + Multisplit (против жёсткого ТСПУ)</option>
              <option value="host_fake_split">HostFakeSplit (разрыв SNI-хоста)</option>
              <option value="fake_tls">Fake TLS (подмена ClientHello)</option>
              <option value="multidisorder">Multidisorder (перестановка пакетов)</option>
            </select>
          </label>

          <label class="field">
            Обход QUIC (UDP 443)
            <select
              bind:value={genQuic}
              onchange={() => {
                genPreset = 'custom';
                void previewGeneratedStrategy();
              }}
            >
              <option value="standard_fake">Стандартный Fake QUIC</option>
              <option value="dual_fake_udplen">Двойной Fake + UDPLen (усиленный)</option>
              <option value="disabled">Отключить QUIC-блок</option>
            </select>
          </label>

          <label class="field">
            YouTube WS (googlevideo.com)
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
              <option value="disabled">Отключить WS-блок</option>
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
            Свои домены (`--hostlist-domains`, через запятую)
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
              <div class="spacer"><strong>Discord</strong><small>Голос UDP + медиа TCP</small></div>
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
              <div class="spacer"><strong>Общие списки</strong><small>list-general + ipset-all</small></div>
              <button
                type="button"
                role="switch"
                aria-checked={genGeneral}
                aria-label="Общие сайты"
                class="switch"
                class:on={genGeneral}
                onclick={() => {
                  genGeneral = !genGeneral;
                  void previewGeneratedStrategy();
                }}
              ></button>
            </div>
            <div class="item">
              <div class="spacer"><strong>Игровой фильтр</strong><small>TCP/UDP порты 1024–65535</small></div>
              <button
                type="button"
                role="switch"
                aria-checked={genGameFilter}
                aria-label="Игровой фильтр"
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
                  <strong>Предпросмотр: {genPreview.profile.args.length} флагов</strong>
                  <small>{genPreview.blocks_summary.join(' · ')}</small>
                </div>
                <span class="tag">{genShowRawArgs ? 'Скрыть' : 'Флаги'}</span>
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
              Обновить состав
            </button>
            <button
              type="button"
              class="pill primary"
              disabled={genBusy}
              onclick={() => void saveAndApplyStrategy(buildGeneratorSpec())}
            >
              Сохранить и применить
            </button>
          </div>
        {/if}
      {:else if activeSheet === 'tour'}
        <p class="tour-body">{TOUR_STEPS[tourStep].body}</p>
        <p class="tour-hint">{TOUR_STEPS[tourStep].hint}</p>
        <div class="tour-dots" aria-hidden="true">
          {#each TOUR_STEPS as step, idx (step.id)}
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
              Назад
            </button>
          {:else}
            <button type="button" class="pill" onclick={finishTour}>
              Пропустить
            </button>
          {/if}

          {#if tourStep < TOUR_STEPS.length - 1}
            <button
              type="button"
              class="pill primary"
              onclick={() => (tourStep = clampTourStep(tourStep + 1))}
            >
              Далее
            </button>
          {:else}
            <button type="button" class="pill primary" onclick={finishTour}>
              Начать работу
            </button>
          {/if}
        </div>
      {:else}
        <p class="sheet-note">
          <strong>Nexus Core 0.1</strong> (GPL-3.0 · Rust + Tauri 2) — компактное приложение с
          открытым исходным кодом для удобного и безопасного управления обходом блокировок Zapret2 /
          Flowseal 2.0.0 и своими стратегиями. Все настройки и резервные копии хранятся только
          локально на вашем компьютере.
        </p>
      {/if}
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
    scrollbar-width: thin;
    scrollbar-color: var(--md-sys-color-outline-variant) transparent;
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
    overflow: auto;
    padding: 20px;
    box-shadow: var(--md-sys-elevation-floating);
    animation: sheet-in 360ms var(--md-sys-motion-spatial-default) both;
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
    margin-bottom: 12px;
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

  .rev-pill {
    flex: none;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    background: var(--md-sys-color-surface-container);
    border: 1px solid var(--md-sys-color-outline-variant);
    color: var(--md-sys-color-on-surface-variant);
    border-radius: var(--md-sys-shape-corner-full);
    padding: 4px 10px;
    font-size: 11px;
    font-weight: 600;
    margin-top: 4px;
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
</style>
