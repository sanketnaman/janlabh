'use client';

import React, { useEffect, useRef } from 'react';

interface AutoScrollStripProps {
  /** Cards to show. The strip renders them twice to make the loop seamless. */
  items: React.ReactNode;
  /** Accessible label for the scroll region. */
  ariaLabel: string;
  /** Auto-scroll speed in pixels per second (desktop only). */
  speed?: number;
}

/**
 * Horizontal card strip. On desktop (>= 768px) it scrolls slowly by itself
 * and pauses on hover, focus or touch. On mobile and for users who prefer
 * reduced motion, it stays still and the user swipes manually.
 */
export default function AutoScrollStrip({ items, ariaLabel, speed = 32 }: AutoScrollStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 768px)');

    let rafId = 0;
    let lastTime = 0;
    // Fractional position is kept here because some browsers round scrollLeft
    // to whole pixels, which would stop a slow scroll from moving at all.
    let pos = el.scrollLeft;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      // Check media queries and pause state on every frame, so viewport
      // resizes and tab switches need no extra listeners.
      if (!desktop.matches || reducedMotion.matches || pausedRef.current) {
        lastTime = 0;
        pos = el.scrollLeft;
        return;
      }
      if (!lastTime) {
        lastTime = now;
        return;
      }
      const dt = Math.min(now - lastTime, 100);
      lastTime = now;

      const half = el.scrollWidth / 2;
      if (half <= 0) return;

      // If the user dragged or swiped the strip, continue from there.
      if (Math.abs(el.scrollLeft - Math.floor(pos)) > 2) {
        pos = el.scrollLeft;
      }
      pos += (speed * dt) / 1000;
      if (pos >= half) pos -= half;
      el.scrollLeft = pos;
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [speed]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pause = () => {
    pausedRef.current = true;
  };

  const resume = () => {
    pausedRef.current = false;
  };

  const pauseForTouch = () => {
    pausedRef.current = true;
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, 2500);
  };

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-6 sm:w-10 z-10 bg-linear-to-r from-slate-50 dark:from-slate-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-6 sm:w-10 z-10 bg-linear-to-l from-slate-50 dark:from-slate-950 to-transparent" />
      <div
        ref={scrollRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
        onTouchStart={pauseForTouch}
        onPointerDown={pauseForTouch}
        className="overflow-x-auto overscroll-x-contain py-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden focus:outline-none"
      >
        <div className="flex w-max gap-5">
          {items}
          <div className="flex gap-5" aria-hidden="true">
            {items}
          </div>
        </div>
      </div>
    </div>
  );
}
