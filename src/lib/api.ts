export type CoreState =
  | 'stopped'
  | 'starting'
  | 'running'
  | 'degraded'
  | 'stopping'
  | 'faulted';

export type CoreMode = 'classic' | 'smart' | 'hybrid' | 'expert';

export type ServiceHealthState =
  | 'unknown'
  | 'checking'
  | 'healthy'
  | 'degraded'
  | 'unavailable';

export type BackendIdDto = 'nexus_engine' | 'zapret2' | 'mihomo' | 'direct';

export interface BackendStatusDto {
  id: BackendIdDto;
  version: string | null;
  trust: 'UNVERIFIED' | 'VERIFIED' | 'TAMPERED' | 'MISSING';
  available: boolean;
  reason: string | null;
}

export interface NativeEngineStatsDto {
  packets_total: number;
  packets_desynced: number;
  packets_direct: number;
  packets_blocked: number;
  packets_emitted: number;
  tls_handshakes: number;
  quic_initials: number;
  http_requests: number;
  voice_handshakes?: number;
  app_rule_hits: number;
  send_errors?: number;
  active_flows: number;
}

export interface NativeEngineStrategyDto {
  preset_id?: string;
  name: string;
  tls_method: string;
  quic_method: string;
  voice_method?: string;
  fake_repeats: number;
  split_pos: number;
  seqovl: number;
  fake_sni: string;
  discord_voice_desync?: boolean;
}

export interface NativeEngineStatusDto {
  backend_id: 'nexus_engine';
  version: string | null;
  trust: 'UNVERIFIED' | 'VERIFIED' | 'TAMPERED' | 'MISSING';
  available: boolean;
  reason: string | null;
  strategy: NativeEngineStrategyDto;
  stats: NativeEngineStatsDto;
}

export interface ServiceHealthDto {
  service_id: string;
  state: ServiceHealthState;
  observed_at_unix_ms: number | null;
  evidence: string | null;
}

export interface CoreStatusResponse {
  api_version: number;
  state: CoreState;
  active_backend: string | null;
  active_revision: number | null;
  active_profile?: string | null;
  last_error: string | null;
  backends: BackendStatusDto[];
  services: ServiceHealthDto[];
}

export interface DiagnosticItemDto {
  id: string;
  category: string;
  severity: 'ok' | 'warning' | 'error' | 'unknown';
  summary: string;
  evidence: string;
  remediation_hint: string | null;
}

export interface DoctorReportDto {
  generated_at_unix_ms: number;
  privilege_status: 'elevated' | 'standard_user' | 'unknown';
  items: DiagnosticItemDto[];
  services: ServiceHealthDto[];
}

export interface NexusEventDto {
  sequence: number;
  timestamp_unix_ms: number;
  type: string;
  revision: number | null;
  operation_id: string | null;
  payload: Record<string, unknown>;
}

export interface SnapshotSummaryDto {
  id: number;
  revision: number;
  sha256: string;
  created_at_unix_ms: number;
  note: string;
  integrity: 'valid' | 'corrupted';
}

export type RuleAction = 'direct' | 'zapret2' | 'mihomo' | 'block';
export type DnsMode = 'system' | 'plain' | 'doh' | 'dot';

export interface RuleEntryDto {
  id: string;
  action: RuleAction;
  domain?: string | null;
  domain_exact?: string | null;
  domain_keyword?: string | null;
  ip_cidr?: string | null;
  port?: number | null;
  protocol?: string | null;
  app?: string | null;
  geosite?: string | null;
  geoip?: string | null;
}

export interface ActiveConnectionDto {
  id: string;
  proto: string;
  src_port: number;
  dst_ip: string;
  dst_port: number;
  host: string | null;
  process: string | null;
  action: RuleAction;
  matched_rule_id: string | null;
  desynced: boolean;
  packets: number;
  bytes: number;
  age_ms: number;
  idle_ms: number;
}

export interface ConnectionsResponseDto {
  connections: ActiveConnectionDto[];
  total_flows: number;
  engine_running: boolean;
}

export interface BenchmarkSiteDto {
  service_id: string;
  host: string;
  state: ServiceHealthState;
  rtt_ms: number | null;
  evidence: string;
}

export interface AutoSelectCandidateDto {
  preset_id: string;
  name: string;
  healthy_count: number;
  total_count: number;
  avg_rtt_ms: number | null;
}

export interface AutoSelectResponseDto {
  selected_preset: string;
  previous_preset: string;
  changed: boolean;
  candidates: AutoSelectCandidateDto[];
  engine: NativeEngineStatusDto;
}

export interface NexusConfigDto {
  schema_version: number;
  mode: CoreMode;
  startup: { auto_start: boolean };
  backends: {
    nexus_engine?: { enabled: boolean; verified_manifest: string | null };
    zapret2: { enabled: boolean; verified_manifest: string | null };
    mihomo: { enabled: boolean; verified_manifest: string | null };
  };
  rules: {
    default: RuleAction;
    entries: RuleEntryDto[];
  };
  adaptive: { enabled: boolean; manual_override: boolean };
  memory: { local_only: boolean };
  dns: { mode: DnsMode; modify_os_settings: boolean };
  radar: { enabled: boolean };
  plugins: { allow_untrusted: boolean };
  logging: { payloads: boolean; redact_secrets: boolean };
}

export interface ConfigSnapshotDto {
  revision: number;
  sha256: string;
  config: NexusConfigDto;
}

export interface ImportedFlowsealProfileDto {
  name: string;
  source_relative_path: string;
  source_sha256: string;
  executable: string;
  working_dir: string;
  args: string[];
  warnings: string[];
}

export interface BinaryHashCheckDto {
  relative_path: string;
  expected_sha256: string;
  actual_sha256: string | null;
  matched: boolean;
}

export interface FlowsealSyncReportDto {
  synced: boolean;
  release_tag: string;
  root_dir: string;
  archive_sha256_verified: boolean;
  imported_count: number;
  profiles: ImportedFlowsealProfileDto[];
  rejected: Array<{ file: string; error: string }>;
  binary_checks: BinaryHashCheckDto[];
}

export interface ImportProfilesResponse {
  root_dir: string;
  imported_count: number;
  profiles: ImportedFlowsealProfileDto[];
  rejected: Array<{ file: string; error: string }>;
}

export interface RuleExplanationDto {
  action: string;
  matched_rule_id: string | null;
  fallback_used: boolean;
  trace: Array<{ rule_id: string; matched: boolean; reason: string }>;
}

export interface HybridActivationPlanDto {
  zapret2: {
    enabled: boolean;
    windivert_tcp_ports: number[];
    windivert_udp_ports: number[];
  };
  mihomo: {
    enabled: boolean;
    tun_enabled: boolean;
    local_proxy_port: number | null;
  };
  vm_verified: boolean;
}

export interface HybridValidationResultDto {
  safe_to_activate: boolean;
  mode_summary: string;
  warnings: string[];
}

export interface StrategyDiffDto {
  from_name: string;
  to_name: string;
  added_args: string[];
  removed_args: string[];
  added_files: string[];
  removed_files: string[];
}

export interface LuaValidationDto {
  valid: boolean;
  bytes: number;
  note: string;
}

export interface ReplayReportDto {
  scenario_name: string;
  scenario_sha256: string;
  total_fixtures: number;
  matched_expected: number;
  mismatches: string[];
}

export interface GamingExclusionDto {
  id: string;
  domain: string | null;
  ip_cidr: string | null;
  port: number | null;
  protocol: string | null;
  app: string | null;
}

export interface CompiledGamingGuardDto {
  active: boolean;
  direct_rules: RuleEntryDto[];
  warnings: Array<{ exclusion_id: string; code: string; message: string }>;
}

export interface NetworkMemoryRecordDto {
  network_alias: string;
  profile_name: string;
  backend_id: string;
  config_revision: number;
  success_count: number;
  failure_count: number;
  median_rtt_ms: number | null;
  updated_at_unix_ms: number;
  expires_at_unix_ms: number;
}

export interface RadarConsentDto {
  opted_in: boolean;
  updated_at_unix_secs: number;
  min_cohort_size: number;
  max_retention_days: number;
  outbound_active: boolean;
}

export interface PluginPolicyDto {
  allow_untrusted: boolean;
  allowed_capabilities: string[];
  max_quota: {
    max_memory_bytes: number;
    max_execution_ms: number;
    max_fuel: number;
  };
}

export interface AppLogEntryDto {
  id: number;
  timestamp_unix_ms: number;
  level: string;
  source: string;
  message: string;
}

export interface LogsResponseDto {
  app_logs: AppLogEntryDto[];
  backend_stdout: string[];
  backend_stderr: string[];
  log_file_path: string | null;
}

export interface TgWsStatusDto {
  running: boolean;
  listen_addr: string;
  port: number;
  secret_dd: string;
  tg_link: string;
  tme_link: string;
  tcp_fallback: boolean;
  cf_proxy_enabled: boolean;
  cf_proxy_domains: string[];
  dc_redirects: Record<string, string>;
  connections_total: number;
  connections_active: number;
  connections_ws: number;
  connections_cf: number;
  connections_tcp_fallback: number;
  bytes_up: number;
  bytes_down: number;
  last_error: string | null;
}

export interface ClashExternalProviderDto {
  name: string;
  behavior: string | null;
  format: string | null;
  url: string | null;
}

export interface ClashImportReportDto {
  rules: RuleEntryDto[];
  default_action: RuleAction | null;
  suggested_dns_mode: DnsMode | null;
  total_input_lines: number;
  converted_count: number;
  deduplicated_count: number;
  skipped_process_count: number;
  skipped_rule_set_count: number;
  skipped_other_count: number;
  external_providers: ClashExternalProviderDto[];
  warnings: string[];
}

export interface ImportClashRulesResponseDto {
  report: ClashImportReportDto;
  applied: boolean;
  revision: number | null;
  config_snapshot: ConfigSnapshotDto | null;
}

export type GeneratorPreset =
  | 'balanced'
  | 'aggressive_tspu'
  | 'sni_shield'
  | 'low_latency'
  | 'custom';

export type TlsDesyncMethod =
  | 'multisplit'
  | 'fake_tls'
  | 'fake_seq_multisplit'
  | 'host_fake_split'
  | 'multidisorder';

export type QuicDesyncMethod = 'standard_fake' | 'dual_fake_udplen' | 'disabled';

export type YoutubeWsMode = 'disabled' | 'ws-fake' | 'ws-disorder' | 'ws-disorder2';

export interface StrategyGeneratorSpecDto {
  name: string;
  preset: GeneratorPreset;
  tls_method: TlsDesyncMethod;
  quic_method: QuicDesyncMethod;
  youtube_ws: YoutubeWsMode;
  include_youtube: boolean;
  include_discord: boolean;
  include_general: boolean;
  include_game_filter: boolean;
  fake_repeats: number;
  split_pos: number;
  seqovl: number;
  custom_domains: string[];
}

export interface GeneratedStrategyDto {
  profile: ImportedFlowsealProfileDto;
  spec: StrategyGeneratorSpecDto;
  summary_badge: string;
  blocks_summary: string[];
}

export interface SaveCustomStrategyResponseDto {
  slug: string;
  strategy: GeneratedStrategyDto;
  activated: boolean;
  activation_note: string | null;
}

export interface ApiErrorBody {
  code: string;
  message: string;
  request_id: string;
  details: Record<string, unknown>;
}

export class NexusApiError extends Error {
  readonly code: string;
  readonly httpStatus: number;

  constructor(code: string, message: string, httpStatus: number) {
    super(message);
    this.name = 'NexusApiError';
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

export const DEFAULT_API_BASE = 'http://127.0.0.1:17777';

/**
 * Unprivileged local loopback client for Nexus Core API v1.
 * Never fabricates success or healthy states when the backend API is unreachable.
 */
export class NexusApiClient {
  private readonly baseUrl: string;
  private readonly token: string;
  private readonly fetchImpl: typeof fetch;

  constructor(
    baseUrl: string,
    token: string,
    fetchImpl: typeof fetch = (input, init) => globalThis.fetch(input, init),
  ) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
    this.token = token;
    this.fetchImpl = fetchImpl;
  }

  private async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.token}`,
    };
    if (body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }

    let resp: Response;
    try {
      resp = await this.fetchImpl(`${this.baseUrl}${path}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
    } catch (err) {
      throw new NexusApiError(
        'BACKEND_UNAVAILABLE',
        `Локальный API ядра недоступен: ${err instanceof Error ? err.message : String(err)}`,
        503,
      );
    }

    const json = (await resp.json().catch(() => null)) as
      | (T & { error?: ApiErrorBody })
      | null;

    if (!resp.ok) {
      const code = json?.error?.code ?? 'INTERNAL';
      const message = json?.error?.message ?? `HTTP ${resp.status}`;
      throw new NexusApiError(code, message, resp.status);
    }

    if (json === null) {
      throw new NexusApiError('INTERNAL', 'Пустой ответ от локального API', resp.status);
    }
    return json;
  }

  getStatus(): Promise<CoreStatusResponse> {
    return this.request<CoreStatusResponse>('GET', '/v1/status');
  }

  getConfig(): Promise<ConfigSnapshotDto> {
    return this.request<ConfigSnapshotDto>('GET', '/v1/config');
  }

  putConfig(
    expectedRevision: number,
    config: NexusConfigDto,
    note: string,
  ): Promise<ConfigSnapshotDto> {
    return this.request<ConfigSnapshotDto>('PUT', '/v1/config', {
      expected_revision: expectedRevision,
      config,
      note,
    });
  }

  createSnapshot(note: string): Promise<ConfigSnapshotDto> {
    return this.request<ConfigSnapshotDto>('POST', '/v1/snapshots', { note });
  }

  getProfiles(): Promise<FlowsealSyncReportDto> {
    return this.request<FlowsealSyncReportDto>('GET', '/v1/profiles');
  }

  syncFlowseal(): Promise<FlowsealSyncReportDto> {
    return this.request<FlowsealSyncReportDto>('POST', '/v1/profiles/sync');
  }

  selectProfile(profileName: string): Promise<{
    selected_profile: string;
    backend_status: BackendStatusDto;
  }> {
    return this.request('POST', '/v1/profiles/select', { profile_name: profileName });
  }

  importProfiles(rootDir: string): Promise<ImportProfilesResponse> {
    return this.request<ImportProfilesResponse>('POST', '/v1/profiles/import', {
      root_dir: rootDir,
    });
  }

  startCore(backend: BackendIdDto = 'nexus_engine'): Promise<{ operation_id: string }> {
    return this.request<{ operation_id: string }>('POST', '/v1/core/start', { backend });
  }

  getEngineStatus(): Promise<NativeEngineStatusDto> {
    return this.request<NativeEngineStatusDto>('GET', '/v1/engine/status');
  }

  getEngineConnections(): Promise<ConnectionsResponseDto> {
    return this.request<ConnectionsResponseDto>('GET', '/v1/engine/connections');
  }

  clearEngineConnections(): Promise<{ cleared: boolean }> {
    return this.request<{ cleared: boolean }>('DELETE', '/v1/engine/connections');
  }

  autoSelectStrategy(forceAll = false): Promise<AutoSelectResponseDto> {
    return this.request<AutoSelectResponseDto>('POST', '/v1/engine/auto-select', {
      force_all: forceAll,
    });
  }

  runHealthBenchmark(): Promise<{ results: BenchmarkSiteDto[] }> {
    return this.request<{ results: BenchmarkSiteDto[] }>('POST', '/v1/health/benchmark');
  }

  setEngineStrategy(preset?: string, fakeSni?: string): Promise<NativeEngineStatusDto> {
    const body: Record<string, string> = {};
    if (preset) body.preset = preset;
    if (fakeSni) body.fake_sni = fakeSni;
    return this.request<NativeEngineStatusDto>('POST', '/v1/engine/strategy', body);
  }

  syncNativeDriver(): Promise<{
    sync: { version: string; dir: string; already_installed: boolean };
    engine: NativeEngineStatusDto;
  }> {
    return this.request('POST', '/v1/engine/sync-driver');
  }

  stopCore(): Promise<{ operation_id: string }> {
    return this.request<{ operation_id: string }>('POST', '/v1/core/stop');
  }

  runDoctor(): Promise<DoctorReportDto> {
    return this.request<DoctorReportDto>('POST', '/v1/doctor/run');
  }

  getHealth(): Promise<{ services: ServiceHealthDto[] }> {
    return this.request<{ services: ServiceHealthDto[] }>('GET', '/v1/health');
  }

  probeHealth(): Promise<{ services: ServiceHealthDto[] }> {
    return this.request<{ services: ServiceHealthDto[] }>('POST', '/v1/health/probe');
  }

  validateHybrid(plan: HybridActivationPlanDto): Promise<HybridValidationResultDto> {
    return this.request<HybridValidationResultDto>('POST', '/v1/hybrid/validate', plan);
  }

  studioDiff(baseProfile: string, targetProfile: string): Promise<StrategyDiffDto> {
    return this.request<StrategyDiffDto>('POST', '/v1/studio/diff', {
      base_profile: baseProfile,
      target_profile: targetProfile,
    });
  }

  validateLua(source: string): Promise<LuaValidationDto> {
    return this.request<LuaValidationDto>('POST', '/v1/studio/validate-lua', { source });
  }

  runLabReplay(): Promise<ReplayReportDto> {
    return this.request<ReplayReportDto>('POST', '/v1/lab/replay');
  }

  previewGamingGuard(cfg: {
    enabled: boolean;
    exclusions: GamingExclusionDto[];
  }): Promise<CompiledGamingGuardDto> {
    return this.request<CompiledGamingGuardDto>('POST', '/v1/gaming/preview', cfg);
  }

  getNetworkMemory(): Promise<{ records: NetworkMemoryRecordDto[] }> {
    return this.request<{ records: NetworkMemoryRecordDto[] }>('GET', '/v1/memory');
  }

  clearNetworkMemory(): Promise<{ deleted: number }> {
    return this.request<{ deleted: number }>('DELETE', '/v1/memory');
  }

  getRadarConsent(): Promise<RadarConsentDto> {
    return this.request<RadarConsentDto>('GET', '/v1/radar/consent');
  }

  setRadarConsent(optedIn: boolean): Promise<RadarConsentDto> {
    return this.request<RadarConsentDto>('POST', '/v1/radar/consent', { opted_in: optedIn });
  }

  getPluginPolicy(): Promise<PluginPolicyDto> {
    return this.request<PluginPolicyDto>('GET', '/v1/plugins/policy');
  }

  getLogs(): Promise<LogsResponseDto> {
    return this.request<LogsResponseDto>('GET', '/v1/logs');
  }

  clearLogs(): Promise<{ cleared: boolean }> {
    return this.request<{ cleared: boolean }>('DELETE', '/v1/logs');
  }

  getTgWsStatus(): Promise<TgWsStatusDto> {
    return this.request<TgWsStatusDto>('GET', '/v1/tgws/status');
  }

  startTgWs(opts?: {
    port?: number;
    tcp_fallback?: boolean;
    cf_proxy_enabled?: boolean;
    cf_proxy_domains?: string[];
  }): Promise<TgWsStatusDto> {
    return this.request<TgWsStatusDto>('POST', '/v1/tgws/start', opts ?? {});
  }

  stopTgWs(): Promise<TgWsStatusDto> {
    return this.request<TgWsStatusDto>('POST', '/v1/tgws/stop');
  }

  regenerateTgWsSecret(): Promise<TgWsStatusDto> {
    return this.request<TgWsStatusDto>('POST', '/v1/tgws/regenerate-secret');
  }

  generateStrategy(spec: StrategyGeneratorSpecDto): Promise<GeneratedStrategyDto> {
    return this.request<GeneratedStrategyDto>('POST', '/v1/strategies/generate', spec);
  }

  generateSmartPack(
    customDomains: string[],
    includeGameFilter: boolean,
  ): Promise<{ strategies: GeneratedStrategyDto[] }> {
    return this.request<{ strategies: GeneratedStrategyDto[] }>('POST', '/v1/strategies/smart-pack', {
      custom_domains: customDomains,
      include_game_filter: includeGameFilter,
    });
  }

  getCustomStrategies(): Promise<{ strategies: GeneratedStrategyDto[] }> {
    return this.request<{ strategies: GeneratedStrategyDto[] }>('GET', '/v1/strategies/custom');
  }

  saveCustomStrategy(
    spec: StrategyGeneratorSpecDto,
    activate: boolean,
  ): Promise<SaveCustomStrategyResponseDto> {
    return this.request<SaveCustomStrategyResponseDto>('POST', '/v1/strategies/custom', {
      spec,
      activate,
    });
  }

  activateCustomStrategy(
    name: string,
  ): Promise<{ selected_profile: string; backend_status: BackendStatusDto }> {
    return this.request(
      'POST',
      `/v1/strategies/custom/${encodeURIComponent(name)}/activate`,
    );
  }

  deleteCustomStrategy(name: string): Promise<{ deleted: boolean }> {
    return this.request<{ deleted: boolean }>(
      'DELETE',
      `/v1/strategies/custom/${encodeURIComponent(name)}`,
    );
  }

  getSnapshots(): Promise<{ snapshots: SnapshotSummaryDto[] }> {
    return this.request<{ snapshots: SnapshotSummaryDto[] }>('GET', '/v1/snapshots');
  }

  restoreSnapshot(id: number): Promise<{ revision: number; sha256: string }> {
    return this.request<{ revision: number; sha256: string }>('POST', `/v1/snapshots/${id}/restore`);
  }

  explainRule(flow: {
    domain?: string;
    port?: number;
    protocol?: string;
    app?: string;
  }): Promise<RuleExplanationDto> {
    return this.request<RuleExplanationDto>('POST', '/v1/rules/explain', flow);
  }

  importClashYaml(req: {
    yaml: string;
    proxy_action?: RuleAction;
    include_process_rules?: boolean;
    mode?: 'replace' | 'merge';
    apply_dns?: boolean;
    apply?: boolean;
  }): Promise<ImportClashRulesResponseDto> {
    return this.request<ImportClashRulesResponseDto>('POST', '/v1/rules/import-clash', req);
  }

  eventsWsUrl(): string {
    return `${this.baseUrl.replace(/^http/, 'ws')}/v1/events`;
  }
}
