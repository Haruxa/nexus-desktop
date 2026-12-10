import { describe, expect, it, vi } from 'vitest';
import { AddonRuntime, type AddonHostBridge, type AddonHostState, type InstalledAddonDto } from './addonRuntime';

function mkState(overrides: Partial<AddonHostState> = {}): AddonHostState {
  return {
    connected: true,
    coreState: 'running',
    selectedEngine: 'nexus_engine',
    presetId: 'balanced',
    fakeSni: 'vkplay.ru',
    mode: 'classic',
    rulesCount: 2,
    activeFlows: 5,
    services: [],
    stats: null,
    themeLight: false,
    themeAccent: 'sakura',
    lang: 'ru',
    ...overrides,
  };
}

function mkBridge(stateRef: { current: AddonHostState }): AddonHostBridge {
  return {
    getState: () => stateRef.current,
    toast: vi.fn(),
    setTheme: vi.fn(),
    togglePower: vi.fn().mockResolvedValue(undefined),
    setStrategy: vi.fn().mockResolvedValue(undefined),
    setMaskSni: vi.fn().mockResolvedValue(undefined),
    probeHealth: vi.fn().mockResolvedValue(undefined),
    runBenchmark: vi.fn().mockResolvedValue([]),
    getConnections: vi.fn().mockResolvedValue([]),
    addRule: vi.fn().mockResolvedValue(true),
    onUiChange: vi.fn(),
  };
}

function mkAddon(overrides: Partial<InstalledAddonDto> = {}): InstalledAddonDto {
  return {
    id: 'test-addon',
    name: 'Test Addon',
    version: '1.0.0',
    author: 'Tester',
    category: 'functional',
    description: 'Unit test addon',
    permissions: ['ui:widgets'],
    styles: '',
    script: '',
    enabled: true,
    file_name: 'test-addon.nexus',
    sha256: 'abc123',
    bytes: 128,
    ...overrides,
  };
}

describe('AddonRuntime', () => {
  it('loads enabled addon widgets/buttons and cleans up completely on disable', () => {
    const stateRef = { current: mkState() };
    const bridge = mkBridge(stateRef);
    const rt = new AddonRuntime(bridge);

    const addon = mkAddon({
      id: 'hud',
      script: `
        nexus.ui.addButton({ id: 'b1', slot: 'topbar', label: '★', onClick() { nexus.ui.toast('hi'); } });
        nexus.ui.addWidget({ id: 'w1', slot: 'home', title: 'HUD', subtitle: 'init', badges: [], actions: [] });
        nexus.state.subscribe((s) => nexus.ui.updateWidget('w1', { subtitle: 'flows=' + s.activeFlows }));
      `,
    });

    rt.syncAddons([addon]);
    expect(rt.getButtons('topbar')).toHaveLength(1);
    expect(rt.getWidgets('home')).toHaveLength(1);
    expect(rt.getWidgets('home')[0].subtitle).toBe('init');

    stateRef.current = mkState({ activeFlows: 42 });
    rt.notifyState(stateRef.current);
    expect(rt.getWidgets('home')[0].subtitle).toBe('flows=42');

    // Disable -> widgets and buttons must vanish cleanly
    rt.syncAddons([{ ...addon, enabled: false }]);
    expect(rt.getButtons('topbar')).toHaveLength(0);
    expect(rt.getWidgets('home')).toHaveLength(0);
    expect(rt.getError('hud')).toBeNull();
  });

  it('isolates broken addon scripts without crashing host', () => {
    const stateRef = { current: mkState() };
    const bridge = mkBridge(stateRef);
    const rt = new AddonRuntime(bridge);

    rt.syncAddons([
      mkAddon({
        id: 'broken',
        script: 'throw new Error("boom");',
      }),
    ]);

    expect(rt.getError('broken')).toContain('boom');
  });
});
