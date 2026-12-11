'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export function EditorialRibbon() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const skewTo = gsap.quickTo(trackRef.current, 'skewX', {
        duration: 0.42,
        ease: 'power3.out',
      });
      const clampSkew = gsap.utils.clamp(-10, 10);
      let resetTimer = null;

      gsap.fromTo(
        trackRef.current,
        { x: 0 },
        {
          x: -580,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              skewTo(clampSkew(self.getVelocity() / -240));
              if (resetTimer) window.clearTimeout(resetTimer);
              resetTimer = window.setTimeout(() => skewTo(0), 110);
            },
          },
        }
      );

      return () => {
        if (resetTimer) window.clearTimeout(resetTimer);
      };
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden border-y border-white/[0.08] bg-[#08080A] py-4 select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max font-mono text-[11px] tracking-[0.22em] uppercase text-white/65 will-change-transform"
      >
        <span className="pr-8">
          selected works · full-stack web · react &amp; next.js · node.js &amp; express · mongodb · basanta duwal ·
        </span>
        <span className="pr-8">
          selected works · full-stack web · react &amp; next.js · node.js &amp; express · mongodb · basanta duwal ·
        </span>
        <span className="pr-8">
          selected works · full-stack web · react &amp; next.js · node.js &amp; express · mongodb · basanta duwal ·
        </span>
      </div>
    </div>
  );
}
