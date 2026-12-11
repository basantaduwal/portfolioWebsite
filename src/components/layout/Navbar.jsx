'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useSmoothScroll } from '../common/SmoothScrollProvider';
import { PROFILE } from '../../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'education', label: 'Education', href: '/#education' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { scrollTo } = useSmoothScroll();
  const progressBarRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        gsap.set(bar, { scaleX: self.progress });
      },
    });

    gsap.set(bar, { scaleX: trigger.progress || 0 });
    return () => trigger.kill();
  }, [pathname]);

  useEffect(() => {
    const sectionIds = ['work', 'skills', 'education', 'contact'];
    let rafId = null;

    const updateNavState = () => {
      rafId = null;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 24);

      if (!isHome) return;

      const atBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      // Single reference line just beneath the fixed navbar
      const triggerY = Math.min(180, window.innerHeight * 0.22);
      let current = '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const currentSection =
    !isHome && pathname.startsWith('/projects') ? 'work' : activeSection;

  const handleSectionClick = (event, id) => {
    setMenuOpen(false);
    if (!isHome) return;
    event.preventDefault();
    if (id === 'top') {
      setActiveSection('');
      scrollTo(0);
      return;
    }
    setActiveSection(id);
    scrollTo(`#${id}`, { offset: -72 });
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-30 w-full px-5 sm:px-8 md:px-12 py-4 sm:py-5 flex justify-between items-center gap-8 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent border-b border-transparent'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href={isHome ? '#top' : '/'}
          onClick={(event) => handleSectionClick(event, 'top')}
          className="font-heading font-bold text-[20px] tracking-[-0.03em] text-white whitespace-nowrap shrink-0 hover:text-[#F2B705] transition-colors"
        >
          {PROFILE.name}
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-9 text-[14px] font-medium tracking-[0.005em]"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <Link
                key={item.label}
                href={isHome ? `#${item.id}` : item.href}
                onClick={(event) => handleSectionClick(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-0.5 transition-colors whitespace-nowrap shrink-0 group rounded-sm focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F2B705]/70 ${
                  isActive
                    ? 'text-[#F2B705] font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#F2B705] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href={isHome ? '#contact' : '/#contact'}
            onClick={(event) => handleSectionClick(event, 'contact')}
            className="text-[14px] font-semibold text-[#F2B705] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Get in touch
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer min-w-[44px] min-h-[44px]"
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 origin-center ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 origin-center ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>

        {/* Scroll progress hairline synced with Lenis + GSAP ScrollTrigger */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#F2B705] origin-left pointer-events-none will-change-transform"
        />
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-20 bg-[#050505]/95 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-7 md:hidden"
          >
            {NAV_LINKS.map((item, idx) => {
              const isActive = currentSection === item.id;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.05 + idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={isHome ? `#${item.id}` : item.href}
                    onClick={(event) => handleSectionClick(event, item.id)}
                    className={`font-heading font-bold text-[34px] tracking-tight transition-colors ${
                      isActive
                        ? 'text-[#F2B705]'
                        : 'text-white hover:text-[#F2B705]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
            <motion.a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => setMenuOpen(false)}
              className="font-heading font-bold text-[34px] tracking-tight text-[#F2B705] underline underline-offset-4 hover:text-white transition-colors"
            >
              Resume PDF
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
