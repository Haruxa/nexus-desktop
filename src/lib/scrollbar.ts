export const MIN_THUMB_HEIGHT = 36;
const OVERFLOW_EPSILON = 1.5;

export interface ScrollbarInput {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  trackHeight: number;
  minThumbHeight?: number;
}

export interface ScrollbarMetrics {
  visible: boolean;
  thumbHeight: number;
  thumbOffset: number;
  maxScroll: number;
  maxThumbOffset: number;
  progress: number;
  progressPercent: number;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function computeScrollbarMetrics(input: ScrollbarInput): ScrollbarMetrics {
  const scrollHeight = Math.max(0, Number.isFinite(input.scrollHeight) ? input.scrollHeight : 0);
  const clientHeight = Math.max(0, Number.isFinite(input.clientHeight) ? input.clientHeight : 0);
  const trackHeight = Math.max(0, Number.isFinite(input.trackHeight) ? input.trackHeight : 0);
  const minThumb = Math.max(12, input.minThumbHeight ?? MIN_THUMB_HEIGHT);
  const maxScroll = Math.max(0, scrollHeight - clientHeight);

  if (maxScroll <= OVERFLOW_EPSILON || clientHeight <= 0 || trackHeight <= 0) {
    return {
      visible: false,
      thumbHeight: 0,
      thumbOffset: 0,
      maxScroll: 0,
      maxThumbOffset: 0,
      progress: 0,
      progressPercent: 0,
    };
  }

  const ratio = clamp(clientHeight / scrollHeight, 0, 1);
  const rawThumbHeight = ratio * trackHeight;
  const thumbHeight = Math.min(trackHeight, Math.max(minThumb, rawThumbHeight));
  const maxThumbOffset = Math.max(0, trackHeight - thumbHeight);
  const clampedScrollTop = clamp(input.scrollTop, 0, maxScroll);
  const progress = maxScroll > 0 ? clampedScrollTop / maxScroll : 0;
  const thumbOffset = progress * maxThumbOffset;

  return {
    visible: true,
    thumbHeight,
    thumbOffset,
    maxScroll,
    maxThumbOffset,
    progress,
    progressPercent: Math.round(progress * 100),
  };
}

export function scrollTopFromDragDelta(params: {
  startScrollTop: number;
  deltaY: number;
  maxScroll: number;
  maxThumbOffset: number;
}): number {
  const { startScrollTop, deltaY, maxScroll, maxThumbOffset } = params;
  if (maxScroll <= 0 || maxThumbOffset <= 0) return 0;
  const scrollDelta = (deltaY / maxThumbOffset) * maxScroll;
  return clamp(startScrollTop + scrollDelta, 0, maxScroll);
}

export function scrollTopFromTrackClick(params: {
  clickOffsetY: number;
  trackHeight: number;
  thumbHeight: number;
  maxScroll: number;
}): number {
  const { clickOffsetY, trackHeight, thumbHeight, maxScroll } = params;
  const maxThumbOffset = Math.max(0, trackHeight - thumbHeight);
  if (maxScroll <= 0 || maxThumbOffset <= 0) return 0;
  const desiredThumbOffset = clamp(clickOffsetY - thumbHeight / 2, 0, maxThumbOffset);
  return clamp((desiredThumbOffset / maxThumbOffset) * maxScroll, 0, maxScroll);
}
