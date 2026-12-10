'use client';

import { useEffect } from 'react';

export function ScrollReset() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const navEntry = performance.getEntriesByType?.('navigation')?.[0];
    const isReload = navEntry?.type === 'reload';

    if (!isReload && window.location.hash) {
      return;
    }

    if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }

    const root = document.documentElement;
    const prevBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';

    let userInteracted = false;
    const markUserInteracted = () => {
      userInteracted = true;
    };

    window.addEventListener('wheel', markUserInteracted, { passive: true, once: true });
    window.addEventListener('touchstart', markUserInteracted, { passive: true, once: true });
    window.addEventListener('pointerdown', markUserInteracted, { passive: true, once: true });
    window.addEventListener('keydown', markUserInteracted, { passive: true, once: true });

    const enforceTop = () => {
      if (!userInteracted && window.scrollY !== 0) {
        window.scrollTo(0, 0);
      }
    };

    window.scrollTo(0, 0);
    const rafId = window.requestAnimationFrame(enforceTop);
    const t1 = window.setTimeout(enforceTop, 120);
    const t2 = window.setTimeout(() => {
      enforceTop();
      root.style.scrollBehavior = prevBehavior;
    }, 450);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('wheel', markUserInteracted);
      window.removeEventListener('touchstart', markUserInteracted);
      window.removeEventListener('pointerdown', markUserInteracted);
      window.removeEventListener('keydown', markUserInteracted);
      root.style.scrollBehavior = prevBehavior;
    };
  }, []);

  return null;
}
