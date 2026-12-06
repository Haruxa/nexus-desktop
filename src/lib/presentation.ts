import type { CoreMode, CoreState, ServiceHealthState } from './api';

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
    title: 'Классический режим',
    description: 'Фиксированный проверенный профиль Flowseal 2.0.0',
    available: true,
    unavailableReason: null,
  },
  {
    id: 'smart',
    title: 'Умный режим',
    description: 'Детерминированная адаптация стратегий',
    available: false,
    unavailableReason: 'Недоступно до закрытия gate M0.2 (F02/F03/F11)',
  },
  {
    id: 'hybrid',
    title: 'Гибридный режим',
    description: 'Совместная маршрутизация Zapret2 + Mihomo',
    available: false,
    unavailableReason: 'Недоступно до закрытия gate M0.4 (F04-02)',
  },
];

export function formatCoreStateTitle(state: CoreState | 'disconnected'): string {
  switch (state) {
    case 'disconnected':
      return 'Нет связи';
    case 'stopped':
      return 'Отключено';
    case 'starting':
      return 'Запуск…';
    case 'running':
      return 'Подключено';
    case 'degraded':
      return 'Деградация';
    case 'stopping':
      return 'Остановка…';
    case 'faulted':
      return 'Ошибка ядра';
  }
}

export function formatCoreStateSub(
  state: CoreState | 'disconnected',
  lastError: string | null,
): string {
  if (lastError) {
    return lastError;
  }
  switch (state) {
    case 'disconnected':
      return 'Локальный API ядра не запущен';
    case 'stopped':
      return 'Ядро остановлено';
    case 'starting':
      return 'Проверка манифеста и запуск backend…';
    case 'running':
      return 'Проверенный backend активен';
    case 'degraded':
      return 'Backend активен с предупреждениями';
    case 'stopping':
      return 'Завершение процессов Nexus…';
    case 'faulted':
      return 'Требуется диагностика';
  }
}

export function formatServiceState(state: ServiceHealthState): string {
  switch (state) {
    case 'unknown':
      return 'Не проверен';
    case 'checking':
      return 'Проверка…';
    case 'healthy':
      return 'Доступен';
    case 'degraded':
      return 'Нестабилен';
    case 'unavailable':
      return 'Недоступен';
  }
}
