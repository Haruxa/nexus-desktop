import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_API_BASE, NexusApiClient, NexusApiError } from './api';
import {
  MODE_CATALOG,
  formatCoreStateSub,
  formatCoreStateTitle,
  formatServiceState,
} from './presentation';
import { TOUR_STEPS, clampTourStep, getTourSteps } from './tour';
import { LANGUAGES, TRANSLATIONS, normalizeLocale } from './i18n';

describe('NexusApiClient', () => {
  it('throws BACKEND_UNAVAILABLE when local API is unreachable (no fake connected state)', async () => {
    const failingFetch = vi.fn().mockRejectedValue(new Error('ECONNREFUSED'));
    const client = new NexusApiClient(DEFAULT_API_BASE, 'test-token-12345678', failingFetch);

    await expect(client.getStatus()).rejects.toMatchObject({
      code: 'BACKEND_UNAVAILABLE',
      httpStatus: 503,
    });
  });

  it('propagates typed UNAUTHORIZED error envelope from API', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          error: {
            code: 'UNAUTHORIZED',
            message: 'invalid API token',
            request_id: 'req-1',
            details: {},
          },
        }),
        { status: 401, headers: { 'Content-Type': 'application/json' } },
      ),
    );
    const client = new NexusApiClient(DEFAULT_API_BASE, 'wrong-token-123456', mockFetch);

    try {
      await client.startCore('zapret2');
      expect.unreachable('startCore must throw on 401');
    } catch (err) {
      expect(err).toBeInstanceOf(NexusApiError);
      expect(err).toMatchObject({
        code: 'UNAUTHORIZED',
        httpStatus: 401,
      });
    }
  });

  it('sends Bearer token in Authorization header and never in URL', async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          api_version: 1,
          state: 'stopped',
          active_backend: null,
          active_revision: null,
          last_error: null,
          backends: [],
          services: [],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const token = 'secret-session-token-9999';
    const client = new NexusApiClient(DEFAULT_API_BASE, token, mockFetch);
    const status = await client.getStatus();

    expect(status.state).toBe('stopped');
    expect(mockFetch).toHaveBeenCalledTimes(1);
    const [calledUrl, calledInit] = mockFetch.mock.calls[0];
    expect(String(calledUrl)).not.toContain(token);
    expect((calledInit?.headers as Record<string, string>).Authorization).toBe(`Bearer ${token}`);
  });
});

describe('Expressive Motion truthful presentation rules', () => {
  it('marks Smart and Hybrid modes unavailable until M0.2/M0.4 gates', () => {
    const classic = MODE_CATALOG.find((m) => m.id === 'classic');
    const smart = MODE_CATALOG.find((m) => m.id === 'smart');
    const hybrid = MODE_CATALOG.find((m) => m.id === 'hybrid');

    expect(classic?.available).toBe(true);
    expect(smart?.available).toBe(false);
    expect(hybrid?.available).toBe(false);
  });

  it('formats disconnected, pending, faulted, and unknown health states truthfully', () => {
    expect(formatCoreStateTitle('disconnected')).toBe('Нет связи');
    expect(formatCoreStateTitle('starting')).toBe('Запуск…');
    expect(formatCoreStateTitle('faulted')).toBe('Ошибка ядра');
    expect(formatCoreStateSub('disconnected', null)).toContain('API');
    expect(formatServiceState('unknown')).toBe('Не проверен');
  });

  it('provides 4 onboarding tour steps with safe clamping', () => {
    expect(TOUR_STEPS.length).toBe(4);
    expect(clampTourStep(-5)).toBe(0);
    expect(clampTourStep(99)).toBe(3);
    expect(clampTourStep(2)).toBe(2);
  });

  it('provides complete translations and tour steps for all 6 supported languages', () => {
    expect(LANGUAGES.length).toBe(6);
    for (const lang of LANGUAGES) {
      const bundle = TRANSLATIONS[lang.code];
      expect(bundle.navHome.length).toBeGreaterThan(0);
      expect(bundle.navRules.length).toBeGreaterThan(0);
      expect(bundle.navSettings.length).toBeGreaterThan(0);
      expect(bundle.aboutTitle).toContain('Nexus.');
      expect(getTourSteps(lang.code).length).toBe(4);
    }
    expect(normalizeLocale('ru-RU')).toBe('ru');
    expect(normalizeLocale('zh-CN')).toBe('zh');
    expect(normalizeLocale('fr-FR')).toBe('en');
  });
});
