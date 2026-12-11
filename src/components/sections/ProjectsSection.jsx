'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion, useMotionValue } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ProjectVisual } from '../ui/ProjectVisual';
import { TypedHeading } from '../ui/TypedHeading';
import { PROJECTS } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'Full-Stack', 'Frontend'];
const EASE_OUT = [0.16, 1, 0.3, 1];

const CARD_SURFACES = [
  'bg-[#0A0A0D] border-white/[0.11]',
  'bg-[#0D0D12] border-white/[0.13]',
  'bg-[#101017] border-white/[0.15]',
  'bg-[#13131B] border-white/[0.17]',
  'bg-[#161620] border-white/[0.19]',
];

function StackingProjectCard({
  project,
  index,
  totalVisible,
  onSelect,
}) {
  const isLast = index === totalVisible - 1;
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const stickyStep = totalVisible > 3 ? 16 : 24;
  const stickyTopPx = 86 + index * stickyStep;
  const surfaceClass = CARD_SURFACES[index % CARD_SURFACES.length];

  return (
    <motion.div
      data-stack-item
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
      <div
        data-stack-enter
        style={{ transformOrigin: 'center bottom' }}
        className="will-change-transform"
      >
      <article
        data-stack-card
        style={{ transformOrigin: 'top center' }}
        onMouseMove={handleMouseMove}
        className={`group relative overflow-hidden rounded-[28px] border ${surfaceClass} shadow-[0_-18px_40px_-10px_rgba(0,0,0,0.92),inset_0_1px_0_0_rgba(255,255,255,0.08)] px-7 pt-6 pb-7 sm:px-10 sm:pt-7 sm:pb-10 lg:px-12 lg:pt-8 lg:pb-11 transition-colors duration-200 hover:border-white/30 will-change-transform [contain:layout_paint]`}
      >
        {/* Solid internal shadow scrim that dims covered cards without making the card itself transparent */}
        {!isLast && (
          <div
            data-stack-scrim
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-20 bg-[#050505] will-change-[opacity]"
          />
        )}

        {/* GPU-translated cursor sheen orb (avoids repainting the full card on mouse move) */}
        <motion.div
          aria-hidden="true"
          style={{
            x: mouseX,
            y: mouseY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="pointer-events-none absolute top-0 left-0 w-[420px] h-[420px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 will-change-transform bg-[radial-gradient(circle,rgba(242,183,5,0.08)_0%,transparent_70%)]"
        />

        {/* In-flow card meta header so 01 / 02 / 03 never overlaps the preview frame */}
        <div className="relative z-10 flex items-center justify-between gap-4 mb-5 sm:mb-6">
          <div className="flex items-center gap-2 font-mono text-[12px] text-white/65 min-w-0">
            <span className="shrink-0">{project.category}</span>
            <span aria-hidden="true" className="shrink-0">
              ·
            </span>
            <span className="truncate">{project.displayUrl}</span>
          </div>

          <span
            data-card-index
            aria-hidden="true"
            className="shrink-0 font-heading font-semibold text-[24px] sm:text-[30px] lg:text-[34px] leading-none tabular-nums text-white/55 group-hover:text-[#F2B705]/80 transition-colors duration-300 will-change-transform"
          >
            {project.index}
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column: Typography, summary, and actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <h3
                data-card-copy
                className="font-heading font-semibold text-[clamp(1.75rem,3vw,2.6rem)] leading-[1.08] tracking-[-0.025em] text-white text-balance will-change-transform"
              >
                {project.title}
              </h3>

              <p
                data-card-copy
                className="text-[15px] font-medium text-[#F2B705] mt-2 will-change-transform"
              >
                {project.subtitle}
              </p>

              <p
                data-card-copy
                className="text-[15px] sm:text-[16px] leading-[1.68] text-white/75 mt-4 will-change-transform"
              >
                {project.summary}
              </p>

              <p
                data-card-copy
                className="font-mono text-[12px] text-white/65 mt-5 leading-relaxed will-change-transform"
              >
                {(project.stack || []).join(' · ')}
              </p>
            </div>

            <div data-card-copy className="flex flex-wrap items-center gap-4 pt-2 will-change-transform">
              <Link
                href={`/projects/${project.id}`}
                aria-label={`Explore ${project.title} case study`}
                className="inline-flex items-center justify-center gap-2 bg-[#F2B705] text-[#050505] rounded-full text-[14px] font-semibold px-5 py-2.5 hover:bg-[#f7c83b] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore project</span>
                <span aria-hidden="true">→</span>
              </Link>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live site`}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-white/85 hover:text-[#F2B705] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Live site</span>
                <span aria-hidden="true">↗</span>
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-white/70 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`View details for ${project.title}`}
                className="inline-flex items-center text-[13px] text-white/70 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Details
              </button>
            </div>
          </div>

          {/* Right column: Elevated live website preview (unrotated to avoid iframe re-rasterization jank) */}
          <div className="lg:col-span-7 shadow-[0_16px_38px_-14px_rgba(0,0,0,0.85)] rounded-xl">
            <ProjectVisual project={project} />
          </div>
        </div>
      </article>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const sectionHeaderRef = useRef(null);
  const hairlineRef = useRef(null);
  const stackContainerRef = useRef(null);

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (hairlineRef.current && sectionHeaderRef.current) {
        gsap.fromTo(
          hairlineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionHeaderRef.current,
              start: 'top 92%',
              end: 'top 52%',
              scrub: true,
            },
          }
        );

        gsap.fromTo(
          sectionHeaderRef.current,
          { y: 40 },
          {
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionHeaderRef.current,
              start: 'top 92%',
              end: 'top 58%',
              scrub: true,
            },
          }
        );
      }

      const container = stackContainerRef.current;
      if (!container) return;

      const items = gsap.utils.toArray('[data-stack-item]', container);
      items.forEach((item, idx) => {
        const enterWrap = item.querySelector('[data-stack-enter]');
        const card = item.querySelector('[data-stack-card]');
        const scrim = item.querySelector('[data-stack-scrim]');
        const indexNum = item.querySelector('[data-card-index]');
        const copyNodes = item.querySelectorAll('[data-card-copy]');
        if (!card) return;

        // Scrubbed rise + scale settle as each card enters the viewport (separate wrapper prevents exit conflict)
        if (enterWrap) {
          gsap.fromTo(
            enterWrap,
            { y: 68, scale: 0.93 },
            {
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: item,
                start: 'top 98%',
                end: 'top 58%',
                scrub: true,
              },
            }
          );
        }

        // Crisp staggered beat for title, subtitle, summary, stack, and buttons
        if (copyNodes.length > 0) {
          gsap.fromTo(
            copyNodes,
            { y: 24 },
            {
              y: 0,
              duration: 0.65,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 84%',
                toggleActions: 'play none none none',
              },
            }
          );
        }

        gsap.set(card, { scale: 1, y: 0 });
        if (scrim) gsap.set(scrim, { opacity: 0 });

        const nextItem = items[idx + 1];
        if (!nextItem) return;

        const depth = items.length - 1 - idx;
        const scaleStep = items.length > 3 ? 0.036 : 0.065;
        const liftStep = items.length > 3 ? -10 : -16;
        const stickyStep = items.length > 3 ? 16 : 24;
        const targetScale = 1 - depth * scaleStep;
        const targetLift = liftStep * depth;
        const nextStickyTop = 86 + (idx + 1) * stickyStep;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: nextItem,
            start: 'top 94%',
            end: `top ${nextStickyTop}px`,
            scrub: true,
          },
        });

        tl.to(card, { scale: targetScale, y: targetLift, ease: 'none' }, 0);
        if (indexNum) {
          tl.to(indexNum, { y: -8, scale: 0.88, ease: 'none' }, 0);
        }
        if (scrim) {
          tl.to(scrim, { opacity: 0.62, ease: 'none' }, 0);
        }
      });
    });

    const refreshId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, [filter]);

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
        <div
          ref={hairlineRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
          className="absolute top-0 left-5 right-5 sm:left-8 sm:right-8 md:left-10 md:right-10 h-px bg-gradient-to-r from-[#F2B705]/70 via-white/25 to-white/[0.08] origin-left will-change-transform"
        />

        <div
          ref={sectionHeaderRef}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-white/65 mb-2.5">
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
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              className="w-full max-w-xl rounded-2xl bg-[#0B0B0D] text-white border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[12px] text-white/65 mb-1.5">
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
                <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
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
                <p className="font-mono text-[12px] text-white/65 mb-4">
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

                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[14px] font-medium text-white/80 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Source code</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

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
