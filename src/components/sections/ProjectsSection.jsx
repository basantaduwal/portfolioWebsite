'use client';

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ProjectVisual } from '../ui/ProjectVisual';
import { TypedHeading } from '../ui/TypedHeading';
import { PROJECTS } from '../../data/portfolioData';

const FILTERS = ['All', 'Full-Stack', 'Frontend'];
const EASE_OUT = [0.16, 1, 0.3, 1];

const CARD_SURFACES = [
  'bg-[#0B0B0E] border-white/[0.12]',
  'bg-[#101016] border-white/[0.15]',
  'bg-[#15151D] border-white/[0.18]',
];

function StackingProjectCard({
  project,
  index,
  totalVisible,
  stackProgress,
  onSelect,
}) {
  const cardRef = useRef(null);
  const { scrollYProgress: entryProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start 22%'],
  });
  const smoothEntry = useSpring(entryProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  // Subtle tilt on the preview frame as the card glides into stack position
  const previewRotate = useTransform(
    smoothEntry,
    [0, 1],
    [index % 2 === 1 ? -2.2 : 1.6, 0]
  );
  const previewY = useTransform(smoothEntry, [0, 1], [18, 0]);

  // Scale down & darken behind an internal scrim only AFTER the next card climbs over this one
  const isLast = index === totalVisible - 1;
  const segments = Math.max(1, totalVisible - 1);
  const stepStart = isLast ? 0 : index / segments;
  const stepEnd = isLast ? 1 : (index + 1) / segments;

  const targetScale = isLast ? 1 : 1 - (totalVisible - 1 - index) * 0.032;
  const cardScale = useTransform(
    stackProgress,
    [stepStart, stepEnd],
    [1, targetScale]
  );
  const coveredScrimOpacity = useTransform(
    stackProgress,
    [stepStart, stepEnd],
    [0, isLast ? 0 : 0.45]
  );

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardGlow = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(242,183,5,0.08), transparent 70%)`;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const stickyTopPx = 92 + index * 24;
  const surfaceClass = CARD_SURFACES[index % CARD_SURFACES.length];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.32, ease: EASE_OUT }}
      style={{
        top: `${stickyTopPx}px`,
        zIndex: 10 + index,
      }}
      className="md:sticky"
    >
      <motion.article
        style={{
          scale: cardScale,
          transformOrigin: 'top center',
        }}
        onMouseMove={handleMouseMove}
        className={`group relative overflow-hidden rounded-[28px] border ${surfaceClass} shadow-[0_-28px_72px_-12px_rgba(0,0,0,0.98),inset_0_1px_0_0_rgba(255,255,255,0.08)] p-7 sm:p-10 lg:p-12 transition-colors duration-200 hover:border-white/30`}
      >
        {/* Solid internal shadow scrim that dims covered cards without making the card itself transparent */}
        {!isLast && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: coveredScrimOpacity }}
            className="pointer-events-none absolute inset-0 z-20 bg-[#050505]"
          />
        )}

        {/* Subtle interactive cursor sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: cardGlow }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Large top-right editorial index matching stacked showcase cards */}
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-6 right-8 font-heading font-medium text-[34px] lg:text-[42px] leading-none tabular-nums text-white/15 group-hover:text-[#F2B705]/45 transition-colors duration-300"
        >
          {project.index}
        </span>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column: Typography, summary, and actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-[12px] text-white/55 mb-4">
                <span className="sm:hidden tabular-nums text-[#F2B705]">
                  {project.index}
                </span>
                <span aria-hidden="true" className="sm:hidden">
                  ·
                </span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{project.displayUrl}</span>
              </div>

              <h3 className="font-heading font-semibold text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.08] tracking-[-0.025em] text-white text-balance">
                {project.title}
              </h3>

              <p className="text-[15px] font-medium text-[#F2B705] mt-2">
                {project.subtitle}
              </p>

              <p className="text-[15px] sm:text-[16px] leading-[1.68] text-white/75 mt-4">
                {project.summary}
              </p>

              <p className="font-mono text-[12px] text-white/45 mt-5 leading-relaxed">
                {(project.stack || []).join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/projects/${project.id}`}
                className="inline-flex items-center justify-center gap-2 bg-[#F2B705] text-[#050505] rounded-full text-[14px] font-semibold px-5 py-2.5 hover:bg-[#f7c83b] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore project</span>
                <span aria-hidden="true">→</span>
              </Link>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white/85 hover:text-[#F2B705] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Visit live app</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center text-[13px] text-white/55 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Details
              </button>
            </div>
          </div>

          {/* Right column: Elevated live website preview with gentle scroll tilt */}
          <motion.div
            style={{ rotate: previewRotate, y: previewY }}
            className="lg:col-span-7 shadow-[0_24px_64px_-18px_rgba(0,0,0,0.9)] rounded-xl"
          >
            <ProjectVisual project={project} />
          </motion.div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const sectionHeaderRef = useRef(null);
  const stackContainerRef = useRef(null);

  const { scrollYProgress: headerProgress } = useScroll({
    target: sectionHeaderRef,
    offset: ['start 90%', 'start 55%'],
  });
  const lineScale = useTransform(headerProgress, [0, 0.7], [0, 1]);

  const { scrollYProgress: stackProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });
  const smoothStack = useSpring(stackProgress, {
    stiffness: 150,
    damping: 28,
    restDelta: 0.001,
  });

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <>
      <section
        id="work"
        className="relative w-full max-w-[1200px] mx-auto px-5 sm:px-8 md:px-10 py-20 sm:py-28"
      >
        {/* Scroll-drawn architectural hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: lineScale }}
          className="absolute top-0 left-5 right-5 sm:left-8 sm:right-8 md:left-10 md:right-10 h-px bg-white/[0.12] origin-left"
        />

        <div
          ref={sectionHeaderRef}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/50 mb-2.5">
              <span className="text-[#F2B705]">01.</span> Selected Work
            </p>
            <TypedHeading
              as="h2"
              prefix="Featured "
              accent="Projects"
              speed={46}
              className="font-heading font-semibold text-[clamp(2.1rem,3.8vw,3.15rem)] leading-[1.06] tracking-[-0.025em] text-white text-balance"
            />
          </div>

          {/* Interactive filter controls with shared layout pill */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1 bg-[#0B0B0D] border border-white/[0.09] rounded-lg self-start sm:self-auto"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`relative px-3.5 py-1.5 text-[13px] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#050505] font-semibold' : 'text-white/65 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[#F2B705]"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sticky-stacking showcase deck */}
        <div
          ref={stackContainerRef}
          className="relative flex flex-col gap-8 md:gap-[16vh] pb-6"
        >
          <AnimatePresence initial={false}>
            {visibleProjects.map((project, index) => (
              <StackingProjectCard
                key={project.id}
                project={project}
                index={index}
                totalVisible={visibleProjects.length}
                stackProgress={smoothStack}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex items-center justify-center p-5 sm:p-8 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="w-full max-w-xl rounded-2xl bg-[#0B0B0D] text-white border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[12px] text-white/50 mb-1.5">
                    <span className="tabular-nums text-[#F2B705]">
                      {selectedProject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.category}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-heading font-semibold text-[26px] sm:text-[30px] leading-tight tracking-[-0.02em]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-[15px] text-white/60 mt-0.5">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="text-[14px] text-white/65 hover:text-white underline underline-offset-4 cursor-pointer py-1 px-2 -mr-2"
                >
                  Close
                </button>
              </div>

              <ProjectVisual project={selectedProject} />

              <div className="mt-6 space-y-4">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                  Key Contributions
                </h4>
                <ul className="space-y-2.5 text-[15px] leading-relaxed text-white/85">
                  {(selectedProject.highlights || []).map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-[#F2B705] mt-0.5">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="font-mono text-[12px] text-white/45 mb-4">
                  Stack: {(selectedProject.stack || []).join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#F2B705] text-[#050505] rounded-full text-[14px] font-semibold px-5 py-2.5 hover:bg-[#f7c83b] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open {selectedProject.displayUrl}</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <Link
                    href={`/projects/${selectedProject.id}`}
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white hover:text-[#F2B705] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Full case study</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
