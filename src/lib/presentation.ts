import type { CoreMode, CoreState, ServiceHealthState } from './api';
import { TRANSLATIONS, type Locale } from './i18n';

export interface ModeAvailability {
  id: CoreMode;
  title: string;
  description: string;
  available: boolean;
  unavailableReason: string | null;
}

/**
 * Honest mode availability for Milestone 0.1 Foundation (`TASKS.md`):
 * Smart (M0.2) and Hybrid (M0.4) are explicitly marked unavailable until their gates pass.
 */
export const MODE_CATALOG: readonly ModeAvailability[] = [
  {
    id: 'classic',
    title: 'Classic mode',
    description: 'Fixed verified Flowseal 2.0.0 profile',
    available: true,
    unavailableReason: null,
  },
  {
    id: 'smart',
    title: 'Smart mode',
    description: 'Deterministic strategy adaptation',
    available: false,
    unavailableReason: 'Unavailable until M0.2 gate (F02/F03/F11)',
  },
  {
    id: 'hybrid',
    title: 'Hybrid mode',
    description: 'Combined Zapret2 + Mihomo routing',
    available: false,
    unavailableReason: 'Unavailable until M0.4 gate (F04-02)',
  },
];

export function formatCoreStateTitle(
  state: CoreState | 'disconnected',
  locale: Locale = 'ru',
): string {
  const t = TRANSLATIONS[locale];
  switch (state) {
    case 'disconnected':
      return t.stateDisconnected;
    case 'stopped':
      return t.stateStopped;
    case 'starting':
      return t.stateStarting;
    case 'running':
      return t.stateRunning;
    case 'degraded':
      return t.stateDegraded;
    case 'stopping':
      return t.stateStopping;
    case 'faulted':
      return t.stateFaulted;
  }
}

export function formatCoreStateSub(
  state: CoreState | 'disconnected',
  lastError: string | null,
  locale: Locale = 'ru',
): string {
  if (lastError) {
    return lastError;
  }
  const t = TRANSLATIONS[locale];
  switch (state) {
    case 'disconnected':
      return t.subDisconnected;
    case 'stopped':
      return t.subStopped;
    case 'starting':
      return t.subStarting;
    case 'running':
      return t.subRunning;
    case 'degraded':
      return t.subDegraded;
    case 'stopping':
      return t.subStopping;
    case 'faulted':
      return t.subFaulted;
  }
}

export function formatServiceState(state: ServiceHealthState, locale: Locale = 'ru'): string {
  const t = TRANSLATIONS[locale];
  switch (state) {
    case 'unknown':
      return t.svcUnknown;
    case 'checking':
      return t.svcChecking;
    case 'healthy':
      return t.svcHealthy;
    case 'degraded':
      return t.svcDegraded;
    case 'unavailable':
      return t.svcUnavailable;
  }
}
