'use client';

import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/portfolioData';

const MIN_DURATION_MS = 720;
const MAX_WAIT_MS = 1600;
const CURTAIN_EASE = [0.76, 0, 0.24, 1];

export function Preloader() {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'exiting' | 'done'
  const counterRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      const id = window.requestAnimationFrame(() => setPhase('done'));
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = null;
    let exitTimerId = null;
    let unmounted = false;
    let isReady = document.readyState === 'complete';
    let completed = false;
    const startTime = performance.now();

    const fontsPromise =
      document.fonts && typeof document.fonts.ready?.then === 'function'
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    let onLoadHandler = null;
    const loadPromise = isReady
      ? Promise.resolve()
      : new Promise((resolve) => {
          onLoadHandler = resolve;
          window.addEventListener('load', resolve, { once: true });
        });

    Promise.all([fontsPromise, loadPromise]).then(() => {
      if (!unmounted) {
        isReady = true;
      }
    });

    const safetyTimer = window.setTimeout(() => {
      isReady = true;
    }, MAX_WAIT_MS);

    const tick = (now) => {
      if (unmounted) return;
      const elapsed = now - startTime;
      const minRatio = Math.min(1, elapsed / MIN_DURATION_MS);

      // Ease cleanly up to ~0.88 while waiting on assets, then lock cleanly to 1.0 once ready
      const targetProgress = isReady
        ? minRatio
        : Math.min(0.88, 1 - Math.pow(1 - minRatio * 0.88, 2.2));

      const eased =
        targetProgress < 1
          ? 1 - Math.pow(1 - targetProgress, 2.4)
          : 1;

      const pct = Math.min(100, Math.round(eased * 100));

      if (counterRef.current) {
        counterRef.current.textContent = String(pct).padStart(2, '0');
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }

      if (isReady && minRatio >= 1 && !completed) {
        completed = true;
        if (counterRef.current) counterRef.current.textContent = '100';
        if (barRef.current) barRef.current.style.transform = 'scaleX(1)';
        exitTimerId = window.setTimeout(() => {
          if (!unmounted) setPhase('exiting');
        }, 120);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      unmounted = true;
      window.clearTimeout(safetyTimer);
      if (exitTimerId !== null) {
        window.clearTimeout(exitTimerId);
      }
      if (onLoadHandler) {
        window.removeEventListener('load', onLoadHandler);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  if (phase === 'done') {
    return null;
  }

  const isExiting = phase === 'exiting';

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      initial={{ y: '0%' }}
      animate={{ y: isExiting ? '-100%' : '0%' }}
      transition={{ duration: 0.72, ease: CURTAIN_EASE }}
      onAnimationComplete={() => {
        if (isExiting) {
          setPhase('done');
        }
      }}
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#050505] text-white px-5 sm:px-8 md:px-12 py-6 sm:py-8 select-none will-change-transform ${
        isExiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Subtle warm gold ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(242,183,5,0.075)_0%,rgba(242,183,5,0.02)_38%,transparent_70%)]"
      />

      {/* Hairline bottom edge visible as curtain lifts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#F2B705]/40 to-transparent"
      />

      {/* Top row */}
      <motion.div
        animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -10 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-center justify-between gap-4"
      >
        <span className="font-heading text-[16px] font-bold tracking-[-0.03em] text-white/90 whitespace-nowrap">
          {PROFILE.name}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50 whitespace-nowrap">
          {PROFILE.location}
        </span>
      </motion.div>

      {/* Centerpiece masked wordmark + hairline progress bar */}
      <motion.div
        animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? -22 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <div className="overflow-hidden px-3 py-1">
          <motion.p
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-bold text-[clamp(2.25rem,5.4vw,4.5rem)] leading-[1.02] tracking-[-0.03em]"
          >
            <span className="text-white">Basanta </span>
            <span className="italic text-[#F2B705] pr-1">Duwal</span>
          </motion.p>
        </div>

        <div className="mt-6 w-48 sm:w-64 h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div
            ref={barRef}
            className="h-full w-full bg-[#F2B705] origin-left will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </motion.div>

      {/* Bottom row */}
      <motion.div
        animate={{ opacity: isExiting ? 0 : 1, y: isExiting ? 10 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex items-end justify-between gap-4"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50 whitespace-nowrap">
          Portfolio
        </span>

        <div className="font-mono text-[clamp(2.1rem,4.5vw,3.5rem)] font-medium tabular-nums leading-none tracking-[-0.03em] text-[#F2B705]">
          <span ref={counterRef}>00</span>
          <span className="text-[14px] text-white/45 ml-1 font-normal">%</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
