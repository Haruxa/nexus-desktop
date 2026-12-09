<script lang="ts">
  import { onDestroy } from 'svelte';
  import {
    computeScrollbarMetrics,
    scrollTopFromDragDelta,
    scrollTopFromTrackClick,
    type ScrollbarMetrics,
  } from './scrollbar';

  interface Props {
    target: HTMLElement | null;
    insetTop?: number;
    insetBottom?: number;
    insetRight?: number;
    label?: string;
    controlsId?: string;
    reducedMotion?: boolean;
  }

  let {
    target,
    insetTop = 8,
    insetBottom = 8,
    insetRight = 4,
    label = 'Scroll',
    controlsId,
    reducedMotion = false,
  }: Props = $props();

  let railEl = $state<HTMLDivElement | null>(null);
  let hovering = $state(false);
  let scrolling = $state(false);
  let dragging = $state(false);
  let metrics = $state<ScrollbarMetrics>({
    visible: false,
    thumbHeight: 0,
    thumbOffset: 0,
    maxScroll: 0,
    maxThumbOffset: 0,
    progress: 0,
    progressPercent: 0,
  });

  let scrollIdleTimer: ReturnType<typeof setTimeout> | undefined;
  let rafId = 0;
  let dragPointerId: number | null = null;
  let dragStartY = 0;
  let dragStartScrollTop = 0;

  function measure() {
    if (!target || !railEl) {
      metrics = {
        visible: false,
        thumbHeight: 0,
        thumbOffset: 0,
        maxScroll: 0,
        maxThumbOffset: 0,
        progress: 0,
        progressPercent: 0,
      };
      return;
    }

    const trackHeight = railEl.clientHeight;
    metrics = computeScrollbarMetrics({
      scrollTop: target.scrollTop,
      scrollHeight: target.scrollHeight,
      clientHeight: target.clientHeight,
      trackHeight,
    });
  }

  function scheduleMeasure() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      measure();
    });
  }

  function markScrolling() {
    scrolling = true;
    if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    scrollIdleTimer = setTimeout(() => {
      scrolling = false;
    }, 850);
  }

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    dragPointerId = null;
    document.body.style.userSelect = '';
  }

  function handleThumbPointerDown(e: PointerEvent) {
    if (e.button !== 0 || !target || !metrics.visible) return;
    e.preventDefault();
    e.stopPropagation();
    const thumb = e.currentTarget as HTMLElement;
    thumb.setPointerCapture(e.pointerId);
    dragPointerId = e.pointerId;
    dragStartY = e.clientY;
    dragStartScrollTop = target.scrollTop;
    dragging = true;
    document.body.style.userSelect = 'none';
    markScrolling();
  }

  function handleThumbPointerMove(e: PointerEvent) {
    if (!dragging || dragPointerId !== e.pointerId || !target) return;
    e.preventDefault();
    const nextScrollTop = scrollTopFromDragDelta({
      startScrollTop: dragStartScrollTop,
      deltaY: e.clientY - dragStartY,
      maxScroll: metrics.maxScroll,
      maxThumbOffset: metrics.maxThumbOffset,
    });
    target.scrollTop = nextScrollTop;
    measure();
    markScrolling();
  }

  function handleThumbPointerUp(e: PointerEvent) {
    if (dragPointerId !== e.pointerId) return;
    const thumb = e.currentTarget as HTMLElement;
    if (thumb.hasPointerCapture(e.pointerId)) {
      thumb.releasePointerCapture(e.pointerId);
    }
    endDrag();
  }

  function handleRailPointerDown(e: PointerEvent) {
    if (e.button !== 0 || !target || !railEl || !metrics.visible) return;
    e.preventDefault();
    const rect = railEl.getBoundingClientRect();
    const clickOffsetY = e.clientY - rect.top;
    const nextScrollTop = scrollTopFromTrackClick({
      clickOffsetY,
      trackHeight: rect.height,
      thumbHeight: metrics.thumbHeight,
      maxScroll: metrics.maxScroll,
    });
    const preferReduced =
      reducedMotion ||
      document.body.classList.contains('reduced-motion') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollTo({
      top: nextScrollTop,
      behavior: preferReduced ? 'auto' : 'smooth',
    });
    markScrolling();
  }

  $effect(() => {
    const el = target;
    const rail = railEl;
    if (!el || !rail) return;

    const onScroll = () => {
      measure();
      markScrolling();
    };

    measure();
    el.addEventListener('scroll', onScroll, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      scheduleMeasure();
    });
    resizeObserver.observe(el);
    resizeObserver.observe(rail);

    const mutationObserver = new MutationObserver(() => {
      scheduleMeasure();
    });
    mutationObserver.observe(el, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['open', 'class', 'style', 'hidden'],
    });

    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      el.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleMeasure);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
  });

  onDestroy(() => {
    if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    if (rafId) cancelAnimationFrame(rafId);
    endDrag();
  });
</script>

<div
  bind:this={railEl}
  class="m3-sb"
  class:visible={metrics.visible}
  class:hovering
  class:scrolling
  class:dragging
  role="scrollbar"
  tabindex="-1"
  aria-label={label}
  aria-controls={controlsId}
  aria-orientation="vertical"
  aria-valuemin={0}
  aria-valuemax={100}
  aria-valuenow={metrics.progressPercent}
  aria-hidden={!metrics.visible}
  style={`--sb-top:${insetTop}px;--sb-bottom:${insetBottom}px;--sb-right:${insetRight}px;`}
  onpointerenter={() => (hovering = true)}
  onpointerleave={() => (hovering = false)}
  onpointerdown={handleRailPointerDown}
>
  <div class="m3-sb-track" aria-hidden="true"></div>
  <div
    class="m3-sb-thumb"
    role="presentation"
    style={`--sb-h:${metrics.thumbHeight}px;--sb-y:${metrics.thumbOffset}px;`}
    onpointerdown={handleThumbPointerDown}
    onpointermove={handleThumbPointerMove}
    onpointerup={handleThumbPointerUp}
    onpointercancel={handleThumbPointerUp}
  >
    <span class="m3-sb-pill" aria-hidden="true">
      <span class="m3-sb-grip"></span>
    </span>
  </div>
</div>

<style>
  .m3-sb {
    position: absolute;
    top: var(--sb-top, 8px);
    bottom: var(--sb-bottom, 8px);
    right: var(--sb-right, 4px);
    width: 16px;
    z-index: 6;
    opacity: 0;
    pointer-events: none;
    touch-action: none;
    user-select: none;
    display: flex;
    justify-content: center;
    transition: opacity 200ms var(--md-sys-motion-effects-default);
  }

  .m3-sb.visible {
    opacity: 1;
    pointer-events: auto;
  }

  .m3-sb-track {
    position: absolute;
    inset-block: 0;
    width: 10px;
    border-radius: var(--md-sys-shape-corner-full);
    background: color-mix(in srgb, var(--md-sys-color-surface-container-highest) 74%, transparent);
    border: 1px solid color-mix(in srgb, var(--md-sys-color-outline-variant) 68%, transparent);
    opacity: 0;
    transform: scaleX(0.42);
    transform-origin: center;
    pointer-events: none;
    transition:
      opacity 180ms var(--md-sys-motion-effects-fast),
      transform 240ms var(--md-sys-motion-spatial-fast);
  }

  .m3-sb.hovering .m3-sb-track,
  .m3-sb.dragging .m3-sb-track {
    opacity: 1;
    transform: scaleX(1);
  }

  .m3-sb-thumb {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: var(--sb-h, 36px);
    transform: translate3d(0, var(--sb-y, 0px), 0);
    display: flex;
    align-items: stretch;
    justify-content: center;
    padding-block: 1px;
    cursor: grab;
    will-change: transform;
  }

  .m3-sb.dragging .m3-sb-thumb {
    cursor: grabbing;
  }

  .m3-sb-pill {
    position: relative;
    width: 4px;
    height: 100%;
    border-radius: var(--md-sys-shape-corner-full);
    background: color-mix(in srgb, var(--md-sys-color-on-surface-variant) 42%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    transition:
      width 240ms var(--md-sys-motion-spatial-fast),
      border-radius 200ms var(--md-sys-motion-spatial-fast),
      background-color 160ms var(--md-sys-motion-effects-fast),
      box-shadow 180ms var(--md-sys-motion-effects-fast);
  }

  .m3-sb.scrolling .m3-sb-pill {
    width: 5px;
    background: color-mix(in srgb, var(--md-sys-color-primary) 72%, var(--md-sys-color-on-surface-variant));
  }

  .m3-sb.hovering .m3-sb-pill {
    width: 6.5px;
    background: var(--md-sys-color-primary);
  }

  .m3-sb.dragging .m3-sb-pill {
    width: 8px;
    border-radius: 5px;
    background: var(--md-sys-color-primary);
    box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--md-sys-color-primary) 26%, transparent);
  }

  /* Tactile M3 Expressive micro-grip inside pill (reveals only on hover/drag) */
  .m3-sb-grip {
    width: 2.5px;
    height: 10px;
    border-radius: var(--md-sys-shape-corner-full);
    background: var(--md-sys-color-on-primary);
    opacity: 0;
    transform: scaleY(0.4);
    transition:
      opacity 160ms var(--md-sys-motion-effects-fast),
      transform 220ms var(--md-sys-motion-spatial-fast);
  }

  .m3-sb.hovering .m3-sb-grip {
    opacity: 0.45;
    transform: scaleY(0.85);
  }

  .m3-sb.dragging .m3-sb-grip {
    opacity: 0.85;
    transform: scaleY(1);
  }
</style>
