'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { TypedHeading } from '../ui/TypedHeading';

import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const EASE_OUT = [0.16, 1, 0.3, 1];

export function SkillsEducationSection() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(null);

  const skillsRef = useRef(null);
  const skillsIntroRef = useRef(null);
  const skillsLineRef = useRef(null);
  const spineRef = useRef(null);
  const educationRef = useRef(null);
  const eduHeaderRef = useRef(null);
  const eduLineRef = useRef(null);
  const cvStripRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (skillsRef.current) {
        const skillsTl = gsap.timeline({
          scrollTrigger: {
            trigger: skillsRef.current,
            start: 'top 90%',
            end: 'center 46%',
            scrub: true,
          },
        });

        skillsTl.fromTo(
          skillsLineRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', duration: 0.45 },
          0
        );

        if (skillsIntroRef.current) {
          skillsTl.fromTo(
            skillsIntroRef.current,
            { y: 48, opacity: 0.1 },
            { y: 0, opacity: 1, ease: 'none', duration: 0.5 },
            0
          );
        }

        skillsTl.fromTo(
          spineRef.current,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', duration: 0.88 },
          0.12
        );

        const rows = gsap.utils.toArray('[data-skill-row]', skillsRef.current);
        rows.forEach((row, idx) => {
          skillsTl.fromTo(
            row,
            { x: -58, scale: 0.96, opacity: 0 },
            { x: 0, scale: 1, opacity: 1, ease: 'none', duration: 0.44 },
            0.12 + idx * 0.18
          );
        });
      }

      if (educationRef.current) {
        const eduTl = gsap.timeline({
          scrollTrigger: {
            trigger: educationRef.current,
            start: 'top 92%',
            end: 'center 52%',
            scrub: true,
          },
        });

        eduTl.fromTo(
          eduLineRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', duration: 0.4 },
          0
        );

        if (eduHeaderRef.current) {
          eduTl.fromTo(
            eduHeaderRef.current,
            { y: 40, opacity: 0.1 },
            { y: 0, opacity: 1, ease: 'none', duration: 0.4 },
            0
          );
        }

        const cards = gsap.utils.toArray('[data-edu-card]', educationRef.current);
        cards.forEach((card, idx) => {
          const isLeft = idx === 0;
          eduTl.fromTo(
            card,
            {
              x: isLeft ? -88 : 88,
              y: 48,
              rotateY: isLeft ? 16 : -16,
              rotateZ: isLeft ? -1.8 : 1.8,
              scale: 0.91,
              opacity: 0.08,
            },
            {
              x: 0,
              y: 0,
              rotateY: 0,
              rotateZ: 0,
              scale: 1,
              opacity: 1,
              ease: 'none',
              duration: 0.78,
            },
            0.14
          );
        });

        if (cvStripRef.current) {
          gsap.fromTo(
            cvStripRef.current,
            {
              clipPath: 'inset(100% 0% 0% 0% round 16px)',
              y: 44,
              opacity: 0.25,
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 16px)',
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: cvStripRef.current,
                start: 'top 96%',
                end: 'top 68%',
                scrub: true,
              },
            }
          );
        }
      }
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!cvModalOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setCvModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cvModalOpen]);

  const matchingProjects = activeSkill
    ? PROJECTS.filter((project) => project.relatedSkills?.includes(activeSkill))
    : [];

  return (
    <>
      {/* Skills & Summary */}
      <section
        ref={skillsRef}
        id="skills"
        className="relative w-full max-w-[1200px] mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-24"
      >
        {/* Scroll-drawn architectural hairline */}
        <div
          ref={skillsLineRef}
          aria-hidden="true"
          className="absolute top-0 left-5 right-5 sm:left-8 sm:right-8 md:left-10 md:right-10 h-px bg-gradient-to-r from-[#F2B705]/70 via-white/25 to-white/[0.08] origin-left will-change-transform"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <div
            ref={skillsIntroRef}
            className="lg:col-span-5 lg:sticky lg:top-28 self-start will-change-transform"
          >
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/50 mb-2.5">
              <span className="text-[#F2B705]">02.</span> Profile &amp; Skills
            </p>
            <TypedHeading
              as="h2"
              prefix="Practical full-stack "
              accent="foundation"
              speed={36}
              className="font-heading font-semibold text-[clamp(1.95rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-white text-balance mb-5"
            />
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-white/75 mb-7">
              {PROFILE.summary}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-[14px] font-medium">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#F2B705] transition-colors whitespace-nowrap shrink-0"
              >
                {PROFILE.githubDisplay} ↗
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white underline underline-offset-4 hover:text-[#F2B705] transition-colors whitespace-nowrap shrink-0"
              >
                {PROFILE.linkedinDisplay} ↗
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 self-start">
            <div className="relative pl-5 sm:pl-6 divide-y divide-white/[0.08] border-y border-white/[0.08] overflow-hidden">
              {/* Scroll-drawn vertical gold spine */}
              <div
                ref={spineRef}
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#F2B705] via-[#F2B705]/75 to-transparent origin-top will-change-transform"
              />

              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  data-skill-row
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline group will-change-transform"
                >
                  <h3 className="sm:col-span-4 font-mono text-[12px] uppercase tracking-[0.1em] text-white/45 transition-colors duration-200 group-hover:text-[#F2B705]">
                    {group.category}
                  </h3>
                  <div className="sm:col-span-8 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[17px] sm:text-[19px] font-medium leading-relaxed">
                    {group.items.map((skill, skillIdx) => {
                      const isActive = activeSkill === skill;
                      return (
                        <span key={skill} className="inline-flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveSkill((prev) => (prev === skill ? null : skill))
                            }
                            aria-pressed={isActive}
                            className={`transition-colors duration-150 cursor-pointer underline-offset-4 ${
                              isActive
                                ? 'text-[#F2B705] underline'
                                : 'text-white hover:text-[#F2B705]'
                            }`}
                          >
                            {skill}
                          </button>
                          {skillIdx < group.items.length - 1 && (
                            <span aria-hidden="true" className="text-white/30">
                              ·
                            </span>
                          )}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive skill-to-project spotlight */}
            <div className="pt-4 min-h-[54px] flex flex-wrap items-center justify-between gap-3">
              {activeSkill ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F2B705]">
                    Used in ({activeSkill}):
                  </span>
                  {matchingProjects.length > 0 ? (
                    matchingProjects.map((project, idx) => (
                      <span key={project.id} className="inline-flex items-center gap-4">
                        <Link
                          href={`/projects/${project.id}`}
                          className="text-white hover:text-[#F2B705] underline underline-offset-4 transition-colors"
                        >
                          {project.title} →
                        </Link>
                        {idx < matchingProjects.length - 1 && (
                          <span aria-hidden="true" className="text-white/25">
                            ·
                          </span>
                        )}
                      </span>
                    ))
                  ) : (
                    <span className="text-white/65">
                      {activeSkill === 'Next.js'
                        ? 'Powers this portfolio (App Router & SSR).'
                        : 'Applied across academic coursework and tooling.'}
                    </span>
                  )}
                </div>
              ) : (
                <p className="font-mono text-[11px] tracking-[0.06em] text-white/40">
                  Tip: Click any skill above to highlight matching projects.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Education & CV Document */}
      <section
        ref={educationRef}
        id="education"
        className="relative w-full max-w-[1200px] mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-24 overflow-x-clip"
      >
        {/* Scroll-drawn architectural hairline */}
        <div
          ref={eduLineRef}
          aria-hidden="true"
          className="absolute top-0 left-5 right-5 sm:left-8 sm:right-8 md:left-10 md:right-10 h-px bg-gradient-to-r from-[#F2B705]/70 via-white/25 to-white/[0.08] origin-left will-change-transform"
        />

        <div ref={eduHeaderRef} className="mb-10 will-change-transform">
          <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/50 mb-2.5">
            <span className="text-[#F2B705]">03.</span> Education &amp; Curriculum Vitae
          </p>
          <TypedHeading
            as="h2"
            prefix="Academic "
            accent="background"
            speed={42}
            className="font-heading font-semibold text-[clamp(1.95rem,3.4vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-white text-balance"
          />
        </div>

        <div
          style={{ perspective: '1200px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        >
          {EDUCATION.map((item) => (
            <div
              key={item.degree}
              data-edu-card
              style={{ transformStyle: 'preserve-3d' }}
              className="rounded-2xl border border-white/[0.09] bg-[#0B0B0D] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-6 sm:p-8 flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-white/25 will-change-transform"
            >
              <div>
                <p className="font-mono text-[12px] tracking-[0.08em] text-[#F2B705] tabular-nums mb-2.5">
                  {item.period}
                </p>
                <h3 className="font-heading font-semibold text-[22px] sm:text-[25px] tracking-[-0.015em] text-white leading-snug">
                  {item.degree}
                </h3>
              </div>
              <p className="text-[15px] text-white/70 leading-relaxed">
                {item.institution}
              </p>
            </div>
          ))}
        </div>

        {/* Embedded CV action strip with scrubbed curtain reveal */}
        <div
          ref={cvStripRef}
          className="rounded-2xl border border-white/[0.09] bg-[#0B0B0D] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 will-change-transform"
        >
          <div>
            <h3 className="font-heading font-semibold text-[21px] tracking-[-0.015em] text-white">
              Junior Developer CV
            </h3>
            <p className="font-mono text-[12px] text-white/50 mt-1.5">
              Basanta_Duwal_Junior_Developer_CV.pdf · Updated 2026
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              onClick={() => setCvModalOpen(true)}
              className="inline-flex items-center justify-center border border-white/25 text-white rounded-full text-[14px] font-medium px-5 py-2.5 hover:bg-white hover:text-black hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Preview CV
            </motion.button>
            <motion.a
              href={PROFILE.cvUrl}
              download="Basanta_Duwal_Junior_Developer_CV.pdf"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="inline-flex items-center justify-center bg-[#F2B705] text-[#050505] rounded-full text-[14px] font-semibold px-5 py-2.5 hover:bg-[#f7c83b] transition-colors whitespace-nowrap shrink-0"
            >
              Download PDF
            </motion.a>
          </div>
        </div>
      </section>

      {/* In-page CV Preview Modal */}
      <AnimatePresence>
        {cvModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-sm"
            onClick={() => setCvModalOpen(false)}
          >
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="w-full max-w-4xl h-[85vh] rounded-2xl bg-[#0B0B0D] border border-white/15 flex flex-col overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/10">
                <h3
                  id="cv-modal-title"
                  className="font-heading font-semibold text-[18px] text-white"
                >
                  Basanta Duwal — Curriculum Vitae
                </h3>
                <div className="flex items-center gap-4">
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-[#F2B705] hover:text-white underline underline-offset-4 whitespace-nowrap"
                  >
                    Open in new tab ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => setCvModalOpen(false)}
                    className="text-[14px] text-white/75 hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
              <iframe
                src={PROFILE.cvUrl}
                title="Basanta Duwal CV PDF"
                className="w-full flex-1 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
