'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { BackgroundVideo } from '../ui/BackgroundVideo';
import { TypedHeading } from '../ui/TypedHeading';
import { PROFILE } from '../../data/portfolioData';
import { useTypewriter } from '../../hooks/useTypewriter';

const HERO_BIO =
  'Building responsive full-stack web applications with React, Next.js, Node.js, and Express.';

const EASE_OUT = [0.16, 1, 0.3, 1];

export function HeroSection() {
  const sectionRef = useRef(null);
  const { displayed, done } = useTypewriter(HERO_BIO, 24, 520);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 0.45, 0.15]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative z-10 min-h-screen w-full overflow-hidden flex items-center bg-black"
    >
      {/* Full-bleed mouse-scrubbed hero portrait */}
      <motion.div
        style={{ scale: videoScale, y: videoY, opacity: videoOpacity }}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <BackgroundVideo />
      </motion.div>

      {/* Subtle warm gold spotlight behind portrait (radial gradient instead of expensive Gaussian blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[14%] w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(242,183,5,0.09)_0%,rgba(242,183,5,0.025)_42%,transparent_72%)]"
      />

      {/* Left contrast scrim for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505]/92 via-[#050505]/60 to-transparent"
      />

      <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 pt-28 pb-24">
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="max-w-2xl will-change-transform"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.04, ease: EASE_OUT }}
            className="font-mono text-[12px] text-white/55 tracking-[0.12em] uppercase mb-5"
          >
            <span>{PROFILE.location}</span>
            <span aria-hidden="true" className="mx-2 text-white/25">
              /
            </span>
            <span>BSc (Hons) IT</span>
          </motion.p>

          <TypedHeading
            as="h1"
            prefix="Basanta "
            accent="Duwal"
            triggerOnView={false}
            speed={50}
            startDelay={100}
            className="font-heading font-bold text-[clamp(3rem,7.2vw,5.75rem)] leading-[0.95] tracking-[-0.03em] text-white mb-5 text-balance drop-shadow-[0_2px_20px_rgba(0,0,0,0.85)]"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT }}
            className="text-[19px] sm:text-[21px] font-semibold text-[#F2B705] tracking-[-0.01em] mb-5"
          >
            Full-Stack &amp; Frontend Web Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-white/80 mb-9 text-[clamp(16px,1.5vw,19px)] leading-[1.6] max-w-[540px] min-h-[60px] drop-shadow-[0_1px_12px_rgba(0,0,0,0.85)]"
          >
            {displayed}
            {!done && (
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-[1.05em] bg-[#F2B705] align-middle ml-[2px] animate-[blink_1s_step-end_infinite]"
              />
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: EASE_OUT }}
            className="flex flex-col items-start gap-4"
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <motion.a
                href="#work"
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                className="inline-flex items-center justify-center gap-2 bg-[#F2B705] text-[#050505] rounded-full text-[15px] font-semibold px-7 py-3.5 whitespace-nowrap shrink-0 hover:bg-[#ffca2c] transition-colors shadow-[0_12px_30px_-10px_rgba(242,183,5,0.45)]"
              >
                <span>View selected work</span>
                <span aria-hidden="true">→</span>
              </motion.a>

              <motion.a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: EASE_OUT }}
                className="inline-flex items-center justify-center text-white bg-white/[0.06] backdrop-blur-sm border border-white/25 rounded-full text-[15px] font-semibold px-7 py-3.5 whitespace-nowrap shrink-0 hover:bg-white hover:text-[#050505] hover:border-white transition-colors"
              >
                Download CV (PDF)
              </motion.a>
            </div>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileTap={{ scale: 0.96 }}
              aria-label={
                copied
                  ? `Copied ${PROFILE.email} to clipboard`
                  : `Copy email address ${PROFILE.email}`
              }
              className="inline-flex items-center gap-2 text-white/75 hover:text-[#F2B705] text-[14px] px-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer underline underline-offset-4"
            >
              <span>{copied ? 'Copied email' : PROFILE.email}</span>
              {copied && (
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="#F2B705"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 6.5L4.75 9.25L10 3.25" />
                </svg>
              )}
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom-left subtle scroll hint aligned with hero typography */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="pointer-events-none absolute inset-x-0 bottom-7 z-10"
      >
        <div className="w-full px-5 sm:px-8 md:px-12 font-mono text-[11px] uppercase tracking-[0.16em] text-white/45 flex items-center gap-2">
          <span>Scroll to explore</span>
          <span aria-hidden="true" className="text-[#F2B705]">
            ↓
          </span>
        </div>
      </motion.div>
    </section>
  );
}
