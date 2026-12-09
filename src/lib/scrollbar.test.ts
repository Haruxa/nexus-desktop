import { describe, expect, it } from 'vitest';
import {
  MIN_THUMB_HEIGHT,
  computeScrollbarMetrics,
  scrollTopFromDragDelta,
  scrollTopFromTrackClick,
} from './scrollbar';

describe('ExpressiveScrollbar math', () => {
  it('hides scrollbar cleanly when content does not overflow', () => {
    const metrics = computeScrollbarMetrics({
      scrollTop: 0,
      scrollHeight: 400,
      clientHeight: 400,
      trackHeight: 360,
    });
    expect(metrics.visible).toBe(false);
    expect(metrics.thumbHeight).toBe(0);
    expect(metrics.progressPercent).toBe(0);
  });

  it('computes proportional thumb height and offset for overflowing content', () => {
    const metrics = computeScrollbarMetrics({
      scrollTop: 200,
      scrollHeight: 800,
      clientHeight: 400,
      trackHeight: 360,
    });
    expect(metrics.visible).toBe(true);
    expect(metrics.thumbHeight).toBe(180);
    expect(metrics.maxScroll).toBe(400);
    expect(metrics.maxThumbOffset).toBe(180);
    expect(metrics.thumbOffset).toBe(90);
    expect(metrics.progressPercent).toBe(50);
  });

  it('enforces minimum grab target thumb height for very long documents', () => {
    const metrics = computeScrollbarMetrics({
      scrollTop: 9600,
      scrollHeight: 10000,
      clientHeight: 400,
      trackHeight: 300,
    });
    expect(metrics.visible).toBe(true);
    expect(metrics.thumbHeight).toBe(MIN_THUMB_HEIGHT);
    expect(metrics.thumbOffset).toBeCloseTo(300 - MIN_THUMB_HEIGHT, 5);
    expect(metrics.progressPercent).toBe(100);
  });

  it('maps drag delta proportionally and clamps to scroll bounds', () => {
    expect(
      scrollTopFromDragDelta({
        startScrollTop: 100,
        deltaY: 45,
        maxScroll: 400,
        maxThumbOffset: 180,
      }),
    ).toBe(200);

    expect(
      scrollTopFromDragDelta({
        startScrollTop: 100,
        deltaY: -500,
        maxScroll: 400,
        maxThumbOffset: 180,
      }),
    ).toBe(0);

    expect(
      scrollTopFromDragDelta({
        startScrollTop: 350,
        deltaY: 500,
        maxScroll: 400,
        maxThumbOffset: 180,
      }),
    ).toBe(400);
  });

  it('centers thumb on track click and clamps ends', () => {
    expect(
      scrollTopFromTrackClick({
        clickOffsetY: 180,
        trackHeight: 360,
        thumbHeight: 180,
        maxScroll: 400,
      }),
    ).toBe(200);

    expect(
      scrollTopFromTrackClick({
        clickOffsetY: 10,
        trackHeight: 360,
        thumbHeight: 180,
        maxScroll: 400,
      }),
    ).toBe(0);

    expect(
      scrollTopFromTrackClick({
        clickOffsetY: 355,
        trackHeight: 360,
        thumbHeight: 180,
        maxScroll: 400,
      }),
    ).toBe(400);
  });
});
