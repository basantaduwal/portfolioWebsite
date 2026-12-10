'use client';

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { TypedHeading } from '@/components/ui/TypedHeading';
import { PROFILE } from '@/data/portfolioData';

const EASE_OUT = [0.16, 1, 0.3, 1];
const CONTACT_BG_VIDEO_URL =
  '/assets/aistudio/Touching_fingers_to_end_video_6b8bea73_1d6084ca.mp4';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [submitMode, setSubmitMode] = useState(null);
  const [copied, setCopied] = useState(false);

  const footerRef = useRef(null);
  const videoRef = useRef(null);
  const targetTimeRef = useRef(0);
  const lastSeekAtRef = useRef(0);
  const rafIdRef = useRef(null);
  const [videoSrc, setVideoSrc] = useState(CONTACT_BG_VIDEO_URL);

  // Preload the video into an in-memory Blob URL for instant scroll scrubbing
  useEffect(() => {
    let active = true;
    let objectUrl = null;

    fetch(CONTACT_BG_VIDEO_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to preload contact video');
        return res.blob();
      })
      .then((blob) => {
        if (!active) return;
        objectUrl = URL.createObjectURL(blob);
        setVideoSrc(objectUrl);
      })
      .catch(() => {
        // Fallback smoothly to direct URL
      });

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start 95%', 'end end'],
  });
  const smoothFooter = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const lineScale = useTransform(smoothFooter, [0, 0.35], [0, 1]);
  const videoOpacity = useTransform(smoothFooter, [0, 0.35], [0.38, 0.62]);
  const glowOpacity = useTransform(smoothFooter, [0.5, 1], [0, 0.6]);
  const glowScale = useTransform(smoothFooter, [0.55, 1], [0.6, 1.25]);
  const riseY = useTransform(smoothFooter, [0, 0.7], [28, 0]);
  const riseScale = useTransform(smoothFooter, [0, 0.7], [0.97, 1]);

  useEffect(() => {
    const syncVideo = () => {
      rafIdRef.current = null;
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;
      if (video.readyState < 2) return;

      const now = performance.now();
      const canSeek = !video.seeking || now - lastSeekAtRef.current > 240;

      if (canSeek && Math.abs(targetTimeRef.current - video.currentTime) > 0.015) {
        lastSeekAtRef.current = now;
        video.currentTime = targetTimeRef.current;
      }
    };

    const unsubscribe = smoothFooter.on('change', (latest) => {
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;

      const clamped = Math.max(0, Math.min(1, latest));
      const safeDuration = Math.max(0, video.duration - 0.04);
      targetTimeRef.current = clamped * safeDuration;

      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(syncVideo);
      }
    });

    return () => {
      unsubscribe();
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [smoothFooter]);

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;

    if (Math.abs(targetTimeRef.current - video.currentTime) > 0.02) {
      lastSeekAtRef.current = performance.now();
      video.currentTime = targetTimeRef.current;
    }
  };

  const handleCanPlay = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;

    if (Math.abs(targetTimeRef.current - video.currentTime) > 0.02) {
      lastSeekAtRef.current = performance.now();
      video.currentTime = targetTimeRef.current;
    }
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please include a brief message.');
      return;
    }

    setError('');
    setSending(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
        }),
      });
      const data = await response.json();

      if (response.ok && data.ok) {
        setSubmitMode('delivered');
      } else if (data?.fallback === 'mailto') {
        setSubmitMode('mailto');
      } else {
        setError(data?.error || 'Could not send message. Please try again.');
      }
    } catch {
      setSubmitMode('mailto');
    } finally {
      setSending(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${name.trim() || 'a visitor'}`
  )}&body=${encodeURIComponent(message.trim())}`;

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative w-full bg-[#050505] overflow-hidden"
    >
      {/* Scroll-scrubbed background video of reaching robotic & human hands */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: videoOpacity }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <video
          ref={videoRef}
          src={videoSrc}
          muted
          playsInline
          preload="auto"
          onSeeked={handleSeeked}
          onCanPlay={handleCanPlay}
          className="w-full h-full object-cover object-center invert brightness-[0.94] contrast-[1.42] mix-blend-screen"
        />
      </motion.div>

      {/* Gold electric spark glow at fingertip contact point */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: glowOpacity, scale: glowScale }}
        className="pointer-events-none absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] w-[270px] h-[270px] rounded-full bg-[#F2B705]/40 blur-[85px] mix-blend-screen"
      />

      {/* Balanced edge scrims to preserve text readability while keeping the hands visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#050505]/90 via-transparent to-[#050505]/90"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#050505]/75 via-[#050505]/15 to-[#050505]/55"
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 md:px-10 pt-28 sm:pt-32 pb-14">
        {/* Scroll-drawn architectural hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: lineScale }}
          className="absolute top-0 left-5 right-5 sm:left-8 sm:right-8 md:left-10 md:right-10 h-px bg-white/[0.12] origin-left"
        />

        <motion.div
          style={{ y: riseY, scale: riseScale }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-16"
        >
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/55 mb-2.5">
                <span className="text-[#F2B705]">04.</span> Contact
              </p>
              <TypedHeading
                as="h2"
                prefix="Let's build something "
                accent="together"
                speed={36}
                className="font-heading font-semibold text-[clamp(1.95rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-white text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
              />
              <p className="text-[15px] text-white/75 leading-relaxed mt-3.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                Open to junior developer roles, internships, and collaborative web projects.
              </p>
            </div>

            <div className="space-y-3.5 pt-2 text-[15px]">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-white font-medium underline underline-offset-4 hover:text-[#F2B705] transition-colors"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="font-mono text-[12px] text-white/60 hover:text-[#F2B705] transition-colors cursor-pointer"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="text-white/85 hover:text-white transition-colors font-mono tabular-nums text-[14px]"
                >
                  {PROFILE.phone}
                </a>
              </div>

              <p className="text-white/60 text-[14px]">{PROFILE.location}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitMode ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="rounded-2xl border border-white/15 bg-[#0B0B0D]/74 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-6 sm:p-8 space-y-4"
                >
                  <h3 className="font-heading font-semibold text-[24px] tracking-tight text-white">
                    {submitMode === 'delivered'
                      ? 'Message sent'
                      : 'Message ready'}
                  </h3>
                  <p className="text-[15px] text-white/75 leading-relaxed">
                    {submitMode === 'delivered' ? (
                      <>
                        Thanks, {name.trim()}. Your message has been delivered to{' '}
                        <span className="text-white">{PROFILE.email}</span> and
                        I&apos;ll reply shortly.
                      </>
                    ) : (
                      <>
                        Thanks, {name.trim()}. Send this note directly via your
                        email app, or reach me anytime at{' '}
                        <a
                          href={`mailto:${PROFILE.email}`}
                          className="text-[#F2B705] underline underline-offset-4"
                        >
                          {PROFILE.email}
                        </a>
                        .
                      </>
                    )}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    {submitMode === 'mailto' && (
                      <motion.a
                        href={mailtoHref}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.16, ease: EASE_OUT }}
                        className="inline-flex items-center justify-center bg-[#F2B705] text-[#050505] rounded-full text-[14px] font-semibold px-5 py-2.5 hover:bg-[#f7c83b] transition-colors whitespace-nowrap"
                      >
                        Open in Email App ↗
                      </motion.a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitMode(null);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="text-[14px] text-white/65 hover:text-white underline underline-offset-4 px-2 py-2 cursor-pointer"
                    >
                      Write another message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-white/[0.12] bg-[#0B0B0D]/74 backdrop-blur-md shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-6 sm:p-8 space-y-5"
                >
                  {/* Hidden honeypot field against automated spam */}
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-white/60 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-lg bg-[#050505]/85 border border-white/15 px-3.5 py-2.5 text-[15px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#F2B705]/70 transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.1em] text-white/60 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg bg-[#050505]/85 border border-white/15 px-3.5 py-2.5 text-[15px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#F2B705]/70 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.1em] text-white/60 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role or project..."
                      className="w-full rounded-lg bg-[#050505]/85 border border-white/15 px-3.5 py-2.5 text-[15px] text-white placeholder:text-white/30 focus:outline-none focus:border-[#F2B705]/70 transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[13px] text-red-400">
                      {error}
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[12px] text-white/45">
                      Reply within 24–48h
                    </span>
                    <motion.button
                      type="submit"
                      disabled={sending}
                      whileHover={sending ? undefined : { y: -2 }}
                      whileTap={sending ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.16, ease: EASE_OUT }}
                      className="inline-flex items-center justify-center bg-[#F2B705] text-[#050505] rounded-full text-[14px] font-semibold px-6 py-2.5 hover:bg-[#f7c83b] disabled:opacity-65 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {sending ? 'Sending...' : 'Send message'}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Quiet Footer */}
        <div className="pt-8 border-t border-white/[0.1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/55">
          <div className="flex flex-wrap items-center gap-2">
            <span>© 2026 {PROFILE.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Resume PDF
            </a>
            <a href="#top" className="hover:text-[#F2B705] transition-colors">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
