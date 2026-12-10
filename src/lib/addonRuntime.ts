import type {
  ActiveConnectionDto,
  BenchmarkSiteDto,
  CoreMode,
  CoreState,
  NativeEngineStatsDto,
  RuleEntryDto,
  ServiceHealthDto,
} from './api';

export interface InstalledAddonDto {
  id: string;
  name: string;
  version: string;
  author: string;
  category: string;
  description: string;
  permissions: string[];
  styles: string;
  script: string;
  enabled: boolean;
  file_name: string;
  sha256: string;
  bytes: number;
}

export interface AddonsSnapshotDto {
  addons_dir: string;
  marketplace_repo: string;
  addons: InstalledAddonDto[];
  warnings: string[];
}

export interface MarketplaceAddonEntryDto {
  id: string;
  name: string;
  version: string;
  author: string;
  category: string;
  description: string;
  permissions: string[];
  file: string;
  sha256?: string | null;
}

export interface MarketplaceCatalogDto {
  repo: string;
  index_url: string;
  items: MarketplaceAddonEntryDto[];
}

export type AddonSlot = 'home' | 'rules' | 'topbar';
export type AddonWidgetSlot = 'home' | 'rules';

export interface AddonButtonSpec {
  addonId: string;
  id: string;
  slot: AddonSlot;
  label: string;
  subtitle?: string;
  tone?: 'primary' | 'tonal' | 'surface';
  onClick: () => void | Promise<void>;
}

export interface AddonWidgetBadge {
  label: string;
  tone?: 'ok' | 'warn' | 'accent' | 'neutral';
}

export interface AddonWidgetAction {
  label: string;
  onClick: () => void | Promise<void>;
}

export interface AddonWidgetSpec {
  addonId: string;
  id: string;
  slot: AddonWidgetSlot;
  title: string;
  subtitle?: string;
  badges: AddonWidgetBadge[];
  actions: AddonWidgetAction[];
}

export interface AddonHostState {
  connected: boolean;
  coreState: CoreState | 'disconnected';
  selectedEngine: 'nexus_engine' | 'zapret2';
  presetId: string;
  fakeSni: string;
  mode: CoreMode;
  rulesCount: number;
  activeFlows: number;
  services: ServiceHealthDto[];
  stats: NativeEngineStatsDto | null;
  themeLight: boolean;
  themeAccent: string;
  lang: string;
}

export interface AddonHostBridge {
  getState: () => AddonHostState;
  toast: (msg: string) => void;
  setTheme: (opts: { light?: boolean; accent?: string }) => void;
  togglePower: () => Promise<void>;
  setStrategy: (presetId: string) => Promise<void>;
  setMaskSni: (domain: string) => Promise<void>;
  probeHealth: () => Promise<void>;
  runBenchmark: () => Promise<BenchmarkSiteDto[]>;
  getConnections: () => Promise<ActiveConnectionDto[]>;
  addRule: (rule: RuleEntryDto) => Promise<boolean>;
  onUiChange: () => void;
}

interface LoadedAddonHandle {
  addon: InstalledAddonDto;
  styleEl: HTMLStyleElement | null;
  cleanups: Array<() => void>;
  timers: Set<ReturnType<typeof setInterval>>;
  timeouts: Set<ReturnType<typeof setTimeout>>;
  subscribers: Set<(state: AddonHostState) => void>;
}

export class AddonRuntime {
  private loaded = new Map<string, LoadedAddonHandle>();
  private buttons: AddonButtonSpec[] = [];
  private widgets: AddonWidgetSpec[] = [];
  private errors = new Map<string, string>();
  private bridge: AddonHostBridge;

  constructor(bridge: AddonHostBridge) {
    this.bridge = bridge;
  }

  getButtons(slot: AddonSlot): AddonButtonSpec[] {
    return this.buttons.filter((b) => b.slot === slot);
  }

  getWidgets(slot: AddonWidgetSlot): AddonWidgetSpec[] {
    return this.widgets.filter((w) => w.slot === slot);
  }

  getError(addonId: string): string | null {
    return this.errors.get(addonId) ?? null;
  }

  syncAddons(addons: InstalledAddonDto[]): void {
    const desired = new Map<string, InstalledAddonDto>();
    for (const addon of addons) {
      if (addon.enabled) {
        desired.set(addon.id, addon);
      }
    }

    // Unload disabled or changed addons
    for (const [id, handle] of [...this.loaded.entries()]) {
      const next = desired.get(id);
      if (!next || next.sha256 !== handle.addon.sha256) {
        this.unloadAddon(id);
      }
    }

    // Load newly enabled addons
    for (const [id, addon] of desired.entries()) {
      if (!this.loaded.has(id)) {
        this.loadAddon(addon);
      }
    }

    this.bridge.onUiChange();
  }

  notifyState(state: AddonHostState): void {
    for (const handle of this.loaded.values()) {
      for (const fn of handle.subscribers) {
        try {
          fn(state);
        } catch (err) {
          this.errors.set(handle.addon.id, err instanceof Error ? err.message : String(err));
        }
      }
    }
  }

  disposeAll(): void {
    for (const id of [...this.loaded.keys()]) {
      this.unloadAddon(id);
    }
    this.bridge.onUiChange();
  }

  private loadAddon(addon: InstalledAddonDto): void {
    this.errors.delete(addon.id);
    const handle: LoadedAddonHandle = {
      addon,
      styleEl: null,
      cleanups: [],
      timers: new Set(),
      timeouts: new Set(),
      subscribers: new Set(),
    };

    // Inject scoped stylesheet when present
    if (addon.styles.trim() && typeof document !== 'undefined') {
      const style = document.createElement('style');
      style.dataset.nexusAddon = addon.id;
      style.textContent = addon.styles;
      document.head.appendChild(style);
      handle.styleEl = style;
    }

    this.loaded.set(addon.id, handle);

    if (!addon.script.trim()) {
      return;
    }

    const storagePrefix = `nexus.addon.${addon.id}.`;
    const sdk = {
      addon: {
        id: addon.id,
        name: addon.name,
        version: addon.version,
      },
      ui: {
        injectCSS: (css: string) => {
          if (typeof document === 'undefined' || !css.trim()) return;
          const extra = document.createElement('style');
          extra.dataset.nexusAddon = addon.id;
          extra.textContent = css;
          document.head.appendChild(extra);
          handle.cleanups.push(() => extra.remove());
        },
        addButton: (spec: Omit<AddonButtonSpec, 'addonId'>) => {
          this.buttons = this.buttons.filter(
            (b) => !(b.addonId === addon.id && b.id === spec.id),
          );
          this.buttons = [...this.buttons, { ...spec, addonId: addon.id }];
          this.bridge.onUiChange();
        },
        removeButton: (id: string) => {
          this.buttons = this.buttons.filter((b) => !(b.addonId === addon.id && b.id === id));
          this.bridge.onUiChange();
        },
        addWidget: (spec: Omit<AddonWidgetSpec, 'addonId'>) => {
          this.widgets = this.widgets.filter(
            (w) => !(w.addonId === addon.id && w.id === spec.id),
          );
          this.widgets = [
            ...this.widgets,
            {
              addonId: addon.id,
              id: spec.id,
              slot: spec.slot,
              title: spec.title,
              subtitle: spec.subtitle,
              badges: spec.badges ?? [],
              actions: spec.actions ?? [],
            },
          ];
          this.bridge.onUiChange();
        },
        updateWidget: (
          id: string,
          patch: Partial<Pick<AddonWidgetSpec, 'title' | 'subtitle' | 'badges' | 'actions'>>,
        ) => {
          this.widgets = this.widgets.map((w) =>
            w.addonId === addon.id && w.id === id ? { ...w, ...patch } : w,
          );
          this.bridge.onUiChange();
        },
        removeWidget: (id: string) => {
          this.widgets = this.widgets.filter((w) => !(w.addonId === addon.id && w.id === id));
          this.bridge.onUiChange();
        },
        toast: (msg: string) => this.bridge.toast(String(msg)),
        setTheme: (opts: { light?: boolean; accent?: string }) => this.bridge.setTheme(opts),
      },
      state: {
        get: () => this.bridge.getState(),
        subscribe: (fn: (s: AddonHostState) => void) => {
          handle.subscribers.add(fn);
          return () => {
            handle.subscribers.delete(fn);
          };
        },
      },
      core: {
        togglePower: () => this.bridge.togglePower(),
        setStrategy: (presetId: string) => this.bridge.setStrategy(presetId),
        setMaskSni: (domain: string) => this.bridge.setMaskSni(domain),
        probeHealth: () => this.bridge.probeHealth(),
        runBenchmark: () => this.bridge.runBenchmark(),
        getConnections: () => this.bridge.getConnections(),
        addRule: (rule: RuleEntryDto) => this.bridge.addRule(rule),
      },
      storage: {
        get: <T>(key: string, fallback: T): T => {
          try {
            const raw = localStorage.getItem(storagePrefix + key);
            return raw === null ? fallback : (JSON.parse(raw) as T);
          } catch {
            return fallback;
          }
        },
        set: (key: string, value: unknown) => {
          try {
            localStorage.setItem(storagePrefix + key, JSON.stringify(value));
          } catch {
            // ignore storage errors
          }
        },
        remove: (key: string) => {
          try {
            localStorage.removeItem(storagePrefix + key);
          } catch {
            // ignore storage errors
          }
        },
      },
      timers: {
        setInterval: (fn: () => void, ms: number) => {
          const id = setInterval(() => {
            try {
              fn();
            } catch (err) {
              this.errors.set(addon.id, err instanceof Error ? err.message : String(err));
            }
          }, Math.max(250, ms));
          handle.timers.add(id);
          return id;
        },
        clearInterval: (id: ReturnType<typeof setInterval>) => {
          clearInterval(id);
          handle.timers.delete(id);
        },
        setTimeout: (fn: () => void, ms: number) => {
          const id = setTimeout(() => {
            handle.timeouts.delete(id);
            try {
              fn();
            } catch (err) {
              this.errors.set(addon.id, err instanceof Error ? err.message : String(err));
            }
          }, Math.max(0, ms));
          handle.timeouts.add(id);
          return id;
        },
        clearTimeout: (id: ReturnType<typeof setTimeout>) => {
          clearTimeout(id);
          handle.timeouts.delete(id);
        },
      },
      onUnload: (fn: () => void) => {
        handle.cleanups.push(fn);
      },
    };

    try {
      // Execute addon module with scoped `nexus` SDK facade (never exposes raw API token).
      const runner = new Function('nexus', `'use strict';\n${addon.script}`);
      runner(sdk);
    } catch (err) {
      this.errors.set(addon.id, err instanceof Error ? err.message : String(err));
    }
  }

  private unloadAddon(id: string): void {
    const handle = this.loaded.get(id);
    if (!handle) return;
    this.loaded.delete(id);

    for (const timer of handle.timers) clearInterval(timer);
    for (const timeout of handle.timeouts) clearTimeout(timeout);
    handle.subscribers.clear();

    for (const fn of handle.cleanups) {
      try {
        fn();
      } catch {
        // ignore cleanup errors
      }
    }
    handle.styleEl?.remove();

    this.buttons = this.buttons.filter((b) => b.addonId !== id);
    this.widgets = this.widgets.filter((w) => w.addonId !== id);
    this.errors.delete(id);
  }
}
