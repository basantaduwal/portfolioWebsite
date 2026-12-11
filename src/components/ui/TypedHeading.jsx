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

  const prefixCount = Math.min(typedCount, prefix.length);
  const accentCount = Math.max(0, typedCount - prefix.length);

  const shownPrefix = prefix.slice(0, prefixCount);
  const hiddenPrefix = prefix.slice(prefixCount);
  const shownAccent = accent.slice(0, accentCount);
  const hiddenAccent = accent.slice(accentCount);

  const caretInPrefix = typedCount < prefix.length;

  // Non-atomic, zero-width inline caret so typing never widens the line or wraps words
  const caret =
    shouldStart && showCaret ? (
      <span aria-hidden="true" className="relative inline">
        <span className="pointer-events-none absolute left-[0.06em] top-[0.14em] bottom-[0.08em] w-[0.065em] bg-[#F2B705] rounded-[1px] animate-[blink_0.9s_step-end_infinite]" />
      </span>
    ) : null;

  const Tag = as === 'h1' ? 'h1' : 'h2';

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true" className="inline-block pr-[0.16em]">
        <span>
          {shownPrefix}
          {caretInPrefix && caret}
          {hiddenPrefix && (
            <span className="invisible select-none">{hiddenPrefix}</span>
          )}
        </span>
        <span className="italic text-[#F2B705]">
          {shownAccent}
          {!caretInPrefix && caret}
          {hiddenAccent && (
            <span className="invisible select-none">{hiddenAccent}</span>
          )}
        </span>
      </span>
    </Tag>
  );
}
