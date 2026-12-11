'use client';

import { useEffect, useRef, useState } from 'react';

export function ProjectVisual({ project }) {
  const viewportRef = useRef(null);
  const [viewportMode, setViewportMode] = useState('desktop');
  const [containerWidth, setContainerWidth] = useState(520);
  const [loaded, setLoaded] = useState(false);
  const [slowLoad, setSlowLoad] = useState(false);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateSize = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setContainerWidth(width);
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (loaded) return;
    const timer = window.setTimeout(() => {
      setSlowLoad(true);
    }, 6500);
    return () => window.clearTimeout(timer);
  }, [loaded]);

  const isMobile = viewportMode === 'mobile';
  const desktopScale = containerWidth / 1280;
  // Fit 390x690 mobile frame cleanly inside the 16:9 viewport height
  const containerHeight = (containerWidth * 9) / 16;
  const mobileScale = Math.min(0.45, Math.max(0.24, (containerHeight - 24) / 760));

  return (
    <div className="group/preview relative w-full rounded-xl border border-white/[0.1] bg-[#07070A] overflow-hidden shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85)] hover:border-[#F2B705]/60 transition-colors duration-200">
      {/* Sleek browser chrome with Desktop / Mobile preview toggle */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/[0.08] bg-[#0D0D12]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/85" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/85" />
        </div>

        <span className="font-mono text-[11px] text-white/60 px-3 py-0.5 rounded-md border border-white/[0.08] bg-white/[0.03] truncate max-w-[42%] sm:max-w-[50%]">
          {project.displayUrl}
        </span>

        {/* Interactive Viewport Toggle */}
        <div
          role="group"
          aria-label={`Preview viewport for ${project.title}`}
          className="inline-flex items-center gap-0.5 p-0.5 rounded-md border border-white/[0.1] bg-[#060608] shrink-0"
        >
          <button
            type="button"
            onClick={() => setViewportMode('desktop')}
            aria-pressed={!isMobile}
            className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
              !isMobile
                ? 'bg-[#F2B705] text-[#050505] font-semibold'
                : 'text-white/55 hover:text-white'
            }`}
          >
            Desktop
          </button>
          <button
            type="button"
            onClick={() => setViewportMode('mobile')}
            aria-pressed={isMobile}
            className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider rounded-[4px] transition-colors cursor-pointer whitespace-nowrap ${
              isMobile
                ? 'bg-[#F2B705] text-[#050505] font-semibold'
                : 'text-white/55 hover:text-white'
            }`}
          >
            Mobile
          </button>
        </div>
      </div>

      {/* Clickable live preview surface */}
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live website (${project.displayUrl})`}
        className="block relative aspect-[16/9] w-full overflow-hidden bg-[#060608] cursor-pointer [contain:strict]"
      >
        <div ref={viewportRef} className="relative w-full h-full">
          {/* Styled fallback card visible while live site renders or wakes up */}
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
            <span className="font-mono text-[11px] text-white/50 mt-1">
              {slowLoad
                ? `Waking ${project.displayUrl} — click to open directly ↗`
                : `Loading ${project.displayUrl}...`}
            </span>
          </div>

          {isMobile ? (
            <div className="relative w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(242,183,5,0.08),transparent_68%)]">
              <div
                style={{
                  width: `${390 * mobileScale}px`,
                  height: `${740 * mobileScale}px`,
                }}
                className="relative rounded-xl border border-white/20 bg-white overflow-hidden shadow-[0_12px_36px_rgba(0,0,0,0.8)]"
              >
                <iframe
                  src={project.liveUrl}
                  title={`${project.title} mobile website preview`}
                  loading="lazy"
                  tabIndex={-1}
                  onLoad={() => setLoaded(true)}
                  style={{
                    width: '390px',
                    height: '740px',
                    transform: `scale(${mobileScale})`,
                    transformOrigin: 'top left',
                  }}
                  className={`border-0 pointer-events-none select-none bg-white transition-opacity duration-500 ${
                    loaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </div>
            </div>
          ) : (
            <iframe
              src={project.liveUrl}
              title={`${project.title} live website preview`}
              loading="lazy"
              tabIndex={-1}
              onLoad={() => setLoaded(true)}
              style={{
                width: '1280px',
                height: '720px',
                transform: `scale(${desktopScale})`,
                transformOrigin: 'top left',
              }}
              className={`border-0 pointer-events-none select-none bg-white transition-opacity duration-500 ${
                loaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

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
    </div>
  );
}
