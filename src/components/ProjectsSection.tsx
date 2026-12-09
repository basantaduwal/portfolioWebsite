import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';

type FilterValue = 'All' | ProjectCategory;

const FILTERS: FilterValue[] = ['All', 'Full-Stack', 'Frontend'];
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

function ProjectVisual({ project }: { project: ProjectItem }) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.4);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1280);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} live website (${project.displayUrl})`}
      className="group/preview relative block w-full rounded-xl border border-white/[0.1] bg-[#07070A] overflow-hidden shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85)] hover:border-[#F2B705]/60 transition-colors duration-200 cursor-pointer"
    >
      {/* Sleek macOS browser chrome */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/[0.08] bg-[#0D0D12]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/85" />
        </div>

        <span className="font-mono text-[11px] text-white/60 px-3 py-0.5 rounded-md border border-white/[0.08] bg-white/[0.03] truncate max-w-[60%]">
          {project.displayUrl}
        </span>

        <span className="font-mono text-[10px] tracking-wider uppercase text-[#F2B705] shrink-0">
          {project.featured ? 'Featured' : project.category}
        </span>
      </div>

      {/* Live scaled 1280x720 viewport of the user's actual deployed website */}
      <div
        ref={viewportRef}
        className="relative aspect-[16/9] w-full overflow-hidden bg-[#060608]"
      >
        {/* Minimal loading state shown until the live site finishes rendering */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#121218] to-[#07070A] text-center transition-opacity duration-300 ${
            loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <span className="font-mono text-[11px] text-[#F2B705] uppercase tracking-widest mb-1">
            {project.category}
          </span>
          <span className="font-heading text-[20px] text-white">
            {project.title}
          </span>
          <span className="font-mono text-[11px] text-white/45 mt-1">
            Loading {project.displayUrl}...
          </span>
        </div>

        <iframe
          src={project.liveUrl}
          title={`${project.title} live website preview`}
          loading="lazy"
          tabIndex={-1}
          onLoad={() => setLoaded(true)}
          style={{
            width: '1280px',
            height: '720px',
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className={`border-0 pointer-events-none select-none bg-white transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle hover overlay indicating click-through to live URL */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover/preview:opacity-100 transition-opacity duration-200 flex items-end justify-end p-3.5"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2B705] text-[#050505] font-mono text-[11px] font-semibold px-3 py-1 shadow-lg">
            <span>Open live site</span>
            <span>↗</span>
          </span>
        </div>
      </div>
    </a>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  isFeatured: boolean;
  onSelect: (project: ProjectItem) => void;
}

function ProjectCard({ project, isFeatured, onSelect }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center 62%'],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  // 3D perspective unfold + multi-plane inner parallax driven directly by scroll
  const rotateX = useTransform(smoothScroll, [0, 1], [12, 0]);
  const cardScale = useTransform(smoothScroll, [0, 1], [0.92, 1]);
  const cardY = useTransform(smoothScroll, [0, 1], [44, 0]);
  const cardOpacity = useTransform(smoothScroll, [0, 0.55], [0.25, 1]);

  // Counter-depth parallax between mockup and copy column
  const visualParallaxY = useTransform(smoothScroll, [0, 1], [20, 0]);
  const copyParallaxY = useTransform(smoothScroll, [0, 1], [10, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const cardGlow = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(242,183,5,0.08), transparent 70%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <div
      ref={cardRef}
      style={{ perspective: '1200px' }}
      className={isFeatured ? 'lg:col-span-2' : ''}
    >
      <motion.article
        layout
        style={{
          rotateX,
          scale: cardScale,
          y: cardY,
          opacity: cardOpacity,
          transformStyle: 'preserve-3d',
        }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ layout: { duration: 0.35, ease: EASE_OUT } }}
        onMouseMove={handleMouseMove}
        className={`group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B0B0D] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-white/25 ${
          isFeatured ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-8' : 'h-full'
        }`}
      >
        {/* Subtle interactive cursor sheen */}
        <motion.div
          aria-hidden="true"
          style={{ background: cardGlow }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        <motion.div
          style={{ y: visualParallaxY }}
          className={`relative z-10 ${isFeatured ? 'lg:col-span-6' : ''}`}
        >
          <ProjectVisual project={project} />
        </motion.div>

        <motion.div
          style={{ y: copyParallaxY }}
          className={`relative z-10 flex flex-col justify-between gap-5 ${
            isFeatured ? 'lg:col-span-6' : 'flex-1'
          }`}
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-[12px] text-white/50 mb-2.5">
              <span className="tabular-nums text-[#F2B705]">{project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{project.displayUrl}</span>
            </div>

            <h3 className="font-heading font-semibold text-[25px] sm:text-[30px] leading-[1.1] tracking-[-0.02em] text-white">
              {project.title}
            </h3>
            <p className="text-[15px] text-white/60 mt-1">{project.subtitle}</p>

            <p className="text-[15px] leading-[1.65] text-white/75 mt-4">
              {project.summary}
            </p>

            <p className="font-mono text-[12px] text-white/45 mt-4 leading-relaxed">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-white/[0.08]">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#F2B705] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Visit live app</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center text-[14px] text-white/65 hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Project details
            </button>
          </div>
        </motion.div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterValue>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const sectionHeaderRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: headerProgress } = useScroll({
    target: sectionHeaderRef,
    offset: ['start 90%', 'start 55%'],
  });
  const headerClip = useTransform(
    headerProgress,
    [0, 1],
    ['inset(0 0 100% 0)', 'inset(0 0 0% 0)']
  );
  const headerY = useTransform(headerProgress, [0, 1], [28, 0]);
  const lineScale = useTransform(headerProgress, [0, 0.7], [0, 1]);

  const visibleProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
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
            <motion.h2
              style={{ clipPath: headerClip, y: headerY }}
              className="font-heading font-semibold text-[clamp(2.1rem,3.8vw,3.15rem)] leading-[1.06] tracking-[-0.025em] text-white text-balance"
            >
              Built &amp; shipped web applications
            </motion.h2>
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

        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isFeatured={filter === 'All' && Boolean(project.featured)}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>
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
                  {selectedProject.highlights.map((bullet) => (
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
                  Stack: {selectedProject.stack.join(' · ')}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#F2B705] text-[#050505] rounded-full text-[14px] font-semibold px-5 py-2.5 hover:bg-[#f7c83b] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open {selectedProject.displayUrl}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
