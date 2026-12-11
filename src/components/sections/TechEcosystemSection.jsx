'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from 'motion/react';
import { useEffect, useRef } from 'react';
import { TypedHeading } from '../ui/TypedHeading';

gsap.registerPlugin(ScrollTrigger);

const ROW_ONE = [
  {
    name: 'React.js',
    role: 'FRONTEND',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    role: 'LANGUAGE',
    icon: (
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] bg-[#F7DF1E] text-[#050505] font-mono text-[10px] font-bold leading-none">
        JS
      </span>
    ),
  },
  {
    name: 'Node.js',
    role: 'RUNTIME',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z"
          stroke="#5FA04E"
          strokeWidth="1.7"
          fill="#5FA04E"
          fillOpacity="0.14"
        />
        <path d="M9.5 14.5V9.5L14.5 14.5V9.5" stroke="#5FA04E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Express.js',
    role: 'BACKEND',
    icon: (
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] border border-white/25 bg-white/10 text-white font-mono text-[9px] font-medium leading-none">
        ex
      </span>
    ),
  },
  {
    name: 'MongoDB',
    role: 'DATABASE',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3C12 3 7.5 8.2 7.5 13.4C7.5 16.9 9.7 19.3 12 20.8C14.3 19.3 16.5 16.9 16.5 13.4C16.5 8.2 12 3 12 3Z"
          fill="#47A248"
        />
        <path d="M12 10V21.5" stroke="#050505" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Git & GitHub',
    role: 'VERSIONING',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M21.2 11.2L12.8 2.8C12.35 2.35 11.65 2.35 11.2 2.8L9.3 4.7L11.7 7.1C12.25 6.9 12.9 7.05 13.35 7.5C13.8 7.95 13.95 8.6 13.75 9.15L16.05 11.45C16.6 11.25 17.25 11.4 17.7 11.85C18.35 12.5 18.35 13.55 17.7 14.2C17.05 14.85 16 14.85 15.35 14.2C14.88 13.73 14.74 13.05 14.95 12.47L12.8 10.32V16C12.96 16.08 13.1 16.19 13.23 16.32C13.88 16.97 13.88 18.02 13.23 18.67C12.58 19.32 11.53 19.32 10.88 18.67C10.23 18.02 10.23 16.97 10.88 16.32C11.05 16.15 11.25 16.02 11.46 15.93V10.19C11.25 10.1 11.05 9.97 10.88 9.8C10.4 9.32 10.27 8.62 10.5 8.03L8.14 5.67L2.8 11C2.35 11.45 2.35 12.15 2.8 12.6L11.2 21C11.65 21.45 12.35 21.45 12.8 21L21.2 12.6C21.65 12.15 21.65 11.45 21.2 11.2Z"
          fill="#F05032"
        />
      </svg>
    ),
  },
];

const ROW_TWO = [
  {
    name: 'Next.js',
    role: 'FRAMEWORK',
    icon: (
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[#050505] font-heading text-[11px] font-bold leading-none">
        N
      </span>
    ),
  },
  {
    name: 'HTML5',
    role: 'MARKUP',
    icon: (
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] bg-[#E34F26] text-white font-mono text-[9px] font-bold leading-none">
        H5
      </span>
    ),
  },
  {
    name: 'CSS3',
    role: 'STYLING',
    icon: (
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] bg-[#1572B6] text-white font-mono text-[9px] font-bold leading-none">
        C3
      </span>
    ),
  },
  {
    name: '.NET',
    role: 'PLATFORM',
    icon: (
      <span className="inline-flex items-center justify-center w-5 h-5 rounded-[4px] bg-[#512BD4] text-white font-mono text-[8px] font-bold leading-none">
        .NET
      </span>
    ),
  },
  {
    name: 'Figma',
    role: 'DESIGN',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M8.5 3H12V9H8.5C6.84 9 5.5 7.66 5.5 6C5.5 4.34 6.84 3 8.5 3Z" fill="#F24E1E" />
        <path d="M12 3H15.5C17.16 3 18.5 4.34 18.5 6C18.5 7.66 17.16 9 15.5 9H12V3Z" fill="#FF7262" />
        <path d="M12 9H15.5C17.16 9 18.5 10.34 18.5 12C18.5 13.66 17.16 15 15.5 15C13.84 15 12.5 13.66 12.5 12V9H12Z" fill="#1ABCFE" />
        <path d="M8.5 9H12V15H8.5C6.84 15 5.5 13.66 5.5 12C5.5 10.34 6.84 9 8.5 9Z" fill="#A259FF" />
        <path d="M8.5 15H12V18C12 19.66 10.66 21 9 21C7.34 21 6 19.66 6 18C6 16.34 7.34 15 8.5 15Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    name: 'REST APIs',
    role: 'ARCHITECTURE',
    icon: (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 8L3 12L7 16" stroke="#F2B705" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 8L21 12L17 16" stroke="#F2B705" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.5 6L10.5 18" stroke="#F2B705" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

function TechCard({ item }) {
  return (
    <div className="inline-flex items-center gap-3.5 rounded-xl border border-white/[0.09] bg-[#0B0B0E] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)] px-5 py-3.5 shrink-0 transition-colors duration-200 hover:border-white/25 hover:bg-[#101015]">
      <span className="shrink-0 flex items-center justify-center">
        {item.icon}
      </span>
      <span className="font-medium text-[15px] text-white whitespace-nowrap">
        {item.name}
      </span>
      <span aria-hidden="true" className="h-4 w-px bg-white/15 shrink-0" />
      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-white/45 whitespace-nowrap">
        {item.role}
      </span>
    </div>
  );
}

export function TechEcosystemSection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const rowOneRef = useRef(null);
  const rowTwoRef = useRef(null);
  const inView = useInView(sectionRef, { margin: '120px 0px' });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    let resetTimer = null;
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: 42, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 92%',
              end: 'top 56%',
              scrub: true,
            },
          }
        );
      }

      const skewOne = gsap.quickTo(rowOneRef.current, 'skewX', {
        duration: 0.45,
        ease: 'power3.out',
      });
      const skewTwo = gsap.quickTo(rowTwoRef.current, 'skewX', {
        duration: 0.45,
        ease: 'power3.out',
      });
      const clampSkew = gsap.utils.clamp(-6, 6);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            const tilt = clampSkew(self.getVelocity() / -360);
            skewOne(tilt);
            skewTwo(-tilt);
            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
              skewOne(0);
              skewTwo(0);
            }, 110);
          },
        },
      });

      tl.fromTo(rowOneRef.current, { x: 150 }, { x: -170, ease: 'none' }, 0)
        .fromTo(rowTwoRef.current, { x: -170 }, { x: 150, ease: 'none' }, 0);
    }, sectionRef);

    return () => {
      if (resetTimer) window.clearTimeout(resetTimer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Technologies and Ecosystem"
      className="relative w-full py-20 sm:py-24 overflow-hidden"
    >
      <div ref={headerRef} className="text-center px-5 mb-12 will-change-transform">
        <p className="font-mono text-[11px] sm:text-[12px] tracking-[0.22em] uppercase text-[#F2B705] mb-3">
          Technologies &amp; Ecosystem
        </p>
        <TypedHeading
          as="h2"
          prefix="Built with Modern "
          accent="Foundations"
          speed={38}
          className="font-heading font-semibold text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.1] tracking-[-0.025em] text-white text-balance"
        />
      </div>

      {/* Dual counter-scrolling marquee tracks with compositor-friendly edge fades (paused offscreen) */}
      <div className="relative space-y-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#050505] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#050505] to-transparent"
        />

        <div ref={rowOneRef} className="group will-change-transform">
          <div
            className={`flex w-max animate-[marquee_38s_linear_infinite] will-change-transform group-hover:[animation-play-state:paused] ${
              inView ? '' : '[animation-play-state:paused]'
            }`}
          >
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center gap-4 pr-4">
                {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
                  <TechCard key={`${item.name}-r1-${half}-${idx}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div ref={rowTwoRef} className="group will-change-transform">
          <div
            className={`flex w-max animate-[marquee-reverse_42s_linear_infinite] will-change-transform group-hover:[animation-play-state:paused] ${
              inView ? '' : '[animation-play-state:paused]'
            }`}
          >
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center gap-4 pr-4">
                {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
                  <TechCard key={`${item.name}-r2-${half}-${idx}`} item={item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
