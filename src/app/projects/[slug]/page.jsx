import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CursorGlow } from '../../../components/common/CursorGlow';
import { Navbar } from '../../../components/layout/Navbar';
import { ProjectVisual } from '../../../components/ui/ProjectVisual';
import { PROJECTS } from '../../../data/portfolioData';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.id === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — ${project.subtitle}`,
    description: project.summary,
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      type: 'article',
    },
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((item) => item.id === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="relative min-h-screen w-full bg-[#050505] text-white overflow-x-clip">
      <CursorGlow />
      <Navbar />

      <main className="relative z-10 w-full max-w-[1100px] mx-auto px-5 sm:px-8 md:px-10 pt-28 sm:pt-36 pb-24">
        <div className="mb-10">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.12em] text-white/60 hover:text-[#F2B705] transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Back to all projects</span>
          </Link>
        </div>

        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px] text-white/55 mb-3">
            <span className="tabular-nums text-[#F2B705]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h1 className="font-heading font-bold text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] tracking-[-0.03em] text-white text-balance">
            {project.title}
          </h1>
          <p className="text-[18px] sm:text-[21px] text-[#F2B705] font-medium mt-2">
            {project.subtitle}
          </p>
          <p className="text-[16px] sm:text-[17px] leading-[1.7] text-white/80 max-w-3xl mt-5">
            {project.overview || project.summary}
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-7">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#F2B705] text-[#050505] rounded-full text-[14px] font-semibold px-5 py-2.5 hover:bg-[#f7c83b] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open live site ({project.displayUrl})</span>
              <span aria-hidden="true">↗</span>
            </a>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 border border-white/25 text-white rounded-full text-[14px] font-medium px-5 py-2.5 hover:bg-white hover:text-black hover:border-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>View on GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}

            <Link
              href="/#contact"
              className="inline-flex items-center text-[14px] font-medium text-white/75 hover:text-[#F2B705] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Discuss this project
            </Link>
          </div>
        </header>

        {/* Interactive live preview with Desktop / Mobile switcher */}
        <section aria-label="Live application preview" className="mb-16">
          <ProjectVisual project={project} />
        </section>

        {/* Architecture & Key Contributions */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 border-t border-white/[0.1] mb-14">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-heading font-semibold text-[24px] tracking-[-0.02em] text-white">
              Key Contributions
            </h2>
            <ul className="space-y-3 text-[15px] leading-[1.65] text-white/80">
              {(project.highlights || []).map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="text-[#F2B705] mt-0.5">
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/[0.08]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45 mb-2">
                Tech Stack
              </p>
              <p className="font-mono text-[13px] text-white/75 leading-relaxed">
                {(project.stack || []).join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {Array.isArray(project.architecture) && project.architecture.length > 0 && (
              <>
                <h2 className="font-heading font-semibold text-[24px] tracking-[-0.02em] text-white">
                  System Architecture
                </h2>
                <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {project.architecture.map((layer) => (
                    <div
                      key={layer.label}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline"
                    >
                      <h3 className="sm:col-span-4 font-mono text-[12px] uppercase tracking-[0.1em] text-[#F2B705]">
                        {layer.label}
                      </h3>
                      <p className="sm:col-span-8 text-[15px] leading-[1.65] text-white/80">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {project.challenges && (
              <div className="rounded-2xl border border-white/[0.09] bg-[#0B0B0D] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45 mb-2">
                  Engineering Focus
                </p>
                <p className="text-[15px] leading-[1.7] text-white/80">
                  {project.challenges}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Next Project Navigation */}
        <nav
          aria-label="Next case study"
          className="pt-10 border-t border-white/[0.1] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
              Next Case Study
            </p>
            <p className="font-heading font-semibold text-[22px] text-white mt-1">
              {nextProject.title} — {nextProject.subtitle}
            </p>
          </div>
          <Link
            href={`/projects/${nextProject.id}`}
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#F2B705] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Read {nextProject.title} case study</span>
            <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </main>
    </div>
  );
}
