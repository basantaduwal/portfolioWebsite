'use client';

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { TypedHeading } from '@/components/ui/TypedHeading';
import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '@/data/portfolioData';

const EASE_OUT = [0.16, 1, 0.3, 1];

export function SkillsEducationSection() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(null);

  const skillsRef = useRef(null);
  const { scrollYProgress: skillsProgress } = useScroll({
    target: skillsRef,
    offset: ['start 88%', 'center 52%'],
  });
  const smoothSkills = useSpring(skillsProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const skillsLineScale = useTransform(smoothSkills, [0, 0.45], [0, 1]);
  const spineScaleY = useTransform(smoothSkills, [0.15, 1], [0, 1]);
  const row0X = useTransform(smoothSkills, [0.1, 0.6], [-28, 0]);
  const row1X = useTransform(smoothSkills, [0.22, 0.75], [-28, 0]);
  const row2X = useTransform(smoothSkills, [0.35, 0.9], [-28, 0]);
  const row0Opacity = useTransform(smoothSkills, [0.1, 0.5], [0, 1]);
  const row1Opacity = useTransform(smoothSkills, [0.22, 0.65], [0, 1]);
  const row2Opacity = useTransform(smoothSkills, [0.35, 0.8], [0, 1]);

  const rowAnimations = [
    { x: row0X, opacity: row0Opacity },
    { x: row1X, opacity: row1Opacity },
    { x: row2X, opacity: row2Opacity },
  ];

  const educationRef = useRef(null);
  const { scrollYProgress: eduProgress } = useScroll({
    target: educationRef,
    offset: ['start 90%', 'center 58%'],
  });
  const smoothEdu = useSpring(eduProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const eduLineScale = useTransform(smoothEdu, [0, 0.45], [0, 1]);
  const leftCardX = useTransform(smoothEdu, [0.15, 0.85], [-32, 0]);
  const rightCardX = useTransform(smoothEdu, [0.15, 0.85], [32, 0]);
  const leftRotateY = useTransform(smoothEdu, [0.15, 0.85], [7, 0]);
  const rightRotateY = useTransform(smoothEdu, [0.15, 0.85], [-7, 0]);
  const cardsOpacity = useTransform(smoothEdu, [0.15, 0.6], [0.15, 1]);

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
    ? PROJECTS.filter((project) => project.relatedSkills.includes(activeSkill))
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
        <motion.div
          aria-hidden="true"
          style={{ scaleX: skillsLineScale }}
          className="absolute top-0 left-5 right-5 sm:left-8 sm:right-8 md:left-10 md:right-10 h-px bg-white/[0.12] origin-left"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="lg:col-span-5"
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
          </motion.div>

          <div className="lg:col-span-7 self-start">
            <div className="relative pl-5 sm:pl-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {/* Scroll-drawn vertical gold spine */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: spineScaleY }}
                className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#F2B705] via-[#F2B705]/60 to-transparent origin-top"
              />

              {SKILL_GROUPS.map((group, idx) => (
                <motion.div
                  key={group.category}
                  style={rowAnimations[idx]}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline group"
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
                </motion.div>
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
        className="relative w-full max-w-[1200px] mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-24"
      >
        {/* Scroll-drawn architectural hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: eduLineScale }}
          className="absolute top-0 left-5 right-5 sm:left-8 sm:right-8 md:left-10 md:right-10 h-px bg-white/[0.12] origin-left"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mb-10"
        >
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
        </motion.div>

        <div
          style={{ perspective: '1000px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        >
          {EDUCATION.map((item, idx) => {
            const isLeft = idx === 0;
            return (
              <motion.div
                key={item.degree}
                style={{
                  x: isLeft ? leftCardX : rightCardX,
                  rotateY: isLeft ? leftRotateY : rightRotateY,
                  opacity: cardsOpacity,
                  transformStyle: 'preserve-3d',
                }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-white/[0.09] bg-[#0B0B0D] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-6 sm:p-8 flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-white/25"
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
              </motion.div>
            );
          })}
        </div>

        {/* Embedded CV action strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
          className="rounded-2xl border border-white/[0.09] bg-[#0B0B0D] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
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
        </motion.div>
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
