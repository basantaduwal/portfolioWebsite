import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import { BackgroundVideo } from './BackgroundVideo';

const HERO_BIO =
  'Building responsive full-stack web applications with React, Next.js, Node.js, and Express.';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { displayed, done } = useTypewriter(HERO_BIO, 26, 250);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  // Cinematic camera push-in on the portrait as user scrolls into the portfolio
  const videoScale = useTransform(smoothProgress, [0, 1], [1, 1.12]);
  const videoX = useTransform(smoothProgress, [0, 1], [0, 42]);
  const videoY = useTransform(smoothProgress, [0, 1], [0, 90]);
  const videoOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.28]);

  const contentY = useTransform(smoothProgress, [0, 1], [0, -64]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.7], [1, 0]);
  const scrollHintOpacity = useTransform(smoothProgress, [0, 0.22], [1, 0]);

  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(242,183,5,0.075), transparent 72%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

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
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex flex-col justify-end pb-14 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden bg-black"
    >
      {/* Cinematic scroll-zoom parallax wrapper for the mouse-scrubbed hero video */}
      <motion.div
        style={{
          scale: videoScale,
          x: videoX,
          y: videoY,
          opacity: videoOpacity,
        }}
        className="absolute inset-0 z-0 pointer-events-none origin-center"
      >
        <BackgroundVideo />
      </motion.div>

      {/* Subtle spring-smoothed ambient cursor spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="absolute inset-0 z-[1] pointer-events-none"
      />

      {/* Left-side gradient scrim for clean contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-black/90 via-black/40 to-transparent md:bg-gradient-to-r md:from-black/80 md:via-black/30 md:to-transparent pointer-events-none"
      />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-xl w-full pt-24 md:pt-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT }}
          className="font-mono text-[12px] text-white/60 tracking-[0.12em] uppercase mb-3 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
        >
          <span>{PROFILE.location}</span>
          <span aria-hidden="true" className="mx-2 text-white/35">
            /
          </span>
          <span>BSc (Hons) IT</span>
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
          className="font-heading font-bold text-[clamp(2.85rem,6vw,4.85rem)] leading-[0.98] tracking-[-0.03em] text-white mb-2.5 text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]"
        >
          {PROFILE.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT }}
          className="text-[15px] sm:text-[17px] font-medium text-[#F2B705] tracking-[-0.01em] mb-4 drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
        >
          Full-Stack &amp; Frontend Web Developer
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="text-white/80 mb-8 text-[clamp(16px,2vw,20px)] leading-[1.55] font-normal min-h-[62px] drop-shadow-[0_1px_8px_rgba(0,0,0,0.9)]"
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
          transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT }}
          className="flex flex-wrap items-center gap-3"
        >
          <motion.a
            href="#work"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="inline-flex items-center justify-center bg-[#F2B705] text-[#050505] rounded-full text-[14px] sm:text-[15px] font-semibold px-5 py-2.5 whitespace-nowrap shrink-0 hover:bg-[#f7c83b] transition-colors duration-200"
          >
            View selected work
          </motion.a>

          <motion.a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: EASE_OUT }}
            className="inline-flex items-center justify-center text-white bg-white/[0.04] border border-white/30 rounded-full text-[14px] sm:text-[15px] font-medium px-5 py-2.5 whitespace-nowrap shrink-0 hover:bg-white hover:text-black hover:border-white transition-colors duration-200"
          >
            Download CV (PDF)
          </motion.a>

          <motion.button
            type="button"
            onClick={handleCopyEmail}
            whileTap={{ scale: 0.96 }}
            aria-label={
              copied
                ? `Copied ${PROFILE.email} to clipboard`
                : `Copy email address ${PROFILE.email}`
            }
            className="inline-flex items-center gap-2 text-white/75 hover:text-white text-[14px] px-2 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <span className="underline underline-offset-4">
              {copied ? 'Copied email' : PROFILE.email}
            </span>
            {copied ? (
              <svg
                width="13"
                height="13"
                viewBox="0 0 12 12"
                fill="none"
                stroke="#F2B705"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2 6.5L4.75 9.25L10 3.25" />
              </svg>
            ) : (
              <svg
                width="13"
                height="13"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <rect x="3.75" y="3.75" width="6.75" height="6.75" rx="1" />
                <path d="M8.25 3.75V2.5a1 1 0 0 0-1-1h-4.75a1 1 0 0 0-1 1v4.75a1 1 0 0 0 1 1h1.25" />
              </svg>
            )}
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.a
        href="#work"
        style={{ opacity: scrollHintOpacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="hidden md:inline-flex items-center gap-2 absolute bottom-8 left-10 z-10 font-mono text-[12px] tracking-wider uppercase text-white/50 hover:text-white transition-colors"
      >
        <span>Scroll to explore</span>
        <motion.span
          aria-hidden="true"
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[#F2B705]"
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  );
}
