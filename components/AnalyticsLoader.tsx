'use client';

import { useEffect } from 'react';

const GTM_ID = 'GTM-NM3KWCTG';

/**
 * Google Tag Manager is analytics, not content. Loading it in the first moment
 * competes with the page. This waits for the browser to be idle, or for the
 * first user action, whichever comes first.
 */
export default function AnalyticsLoader() {
  useEffect(() => {
    if (document.querySelector(`script[src*="${GTM_ID}"]`)) return;

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      document.head.appendChild(script);
      removeListeners();
    };

    const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    const removeListeners = () => {
      events.forEach((event) => window.removeEventListener(event, start));
    };

    events.forEach((event) => window.addEventListener(event, start, { once: true, passive: true }));

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
    };
    if (typeof idleWindow.requestIdleCallback === 'function') {
      idleWindow.requestIdleCallback(start, { timeout: 3000 });
    } else {
      window.setTimeout(start, 2500);
    }

    return () => {
      removeListeners();
    };
  }, []);

  return null;
}
