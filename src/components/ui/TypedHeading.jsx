'use client';

import { useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function TypedHeading({
  as = 'h2',
  prefix,
  accent,
  className = '',
  speed = 42,
  startDelay = 80,
  triggerOnView = true,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const shouldStart = triggerOnView ? inView : true;

  const fullText = `${prefix}${accent}`;
  const totalLength = fullText.length;
  const [typedCount, setTypedCount] = useState(0);
  const [showCaret, setShowCaret] = useState(true);

  useEffect(() => {
    if (!shouldStart) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      const frame = window.requestAnimationFrame(() => {
        setTypedCount(totalLength);
        setShowCaret(false);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    let count = 0;
    let intervalId;
    let hideCaretTimer;

    const delayTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        count += 1;
        setTypedCount(count);

        if (count >= totalLength) {
          if (intervalId !== undefined) {
            window.clearInterval(intervalId);
          }
          hideCaretTimer = window.setTimeout(() => {
            setShowCaret(false);
          }, 900);
        }
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(delayTimer);
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
      if (hideCaretTimer !== undefined) {
        window.clearTimeout(hideCaretTimer);
      }
    };
  }, [shouldStart, totalLength, speed, startDelay]);

  const shownPrefix = prefix.slice(0, Math.min(typedCount, prefix.length));
  const shownAccent =
    typedCount > prefix.length
      ? accent.slice(0, typedCount - prefix.length)
      : '';

  const Tag = as === 'h1' ? 'h1' : 'h2';

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true" className="relative block">
        {/* Invisible full text reserves exact height & line breaks with zero layout shift */}
        <span className="invisible select-none">
          <span>{prefix}</span>
          <span className="italic font-semibold">{accent}</span>
        </span>

        {/* Visible live-typed overlay */}
        <span className="absolute inset-0">
          <span>{shownPrefix}</span>
          {shownAccent && (
            <span className="italic text-[#F2B705]">{shownAccent}</span>
          )}
          {shouldStart && showCaret && (
            <span
              aria-hidden="true"
              className="inline-block w-[0.065em] h-[0.82em] bg-[#F2B705] align-baseline ml-[0.1em] rounded-[1px] animate-[blink_0.9s_step-end_infinite]"
            />
          )}
        </span>
      </span>
    </Tag>
  );
}
