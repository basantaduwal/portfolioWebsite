import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-30 w-full px-5 sm:px-8 md:px-10 py-4 sm:py-5 flex justify-between items-center gap-8 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-heading font-semibold text-[20px] sm:text-[22px] tracking-[-0.02em] text-white whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium tracking-[0.01em] text-white/70"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative py-0.5 hover:text-white transition-colors whitespace-nowrap shrink-0 group"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px bg-[#F2B705] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href="#contact"
            className="text-[14px] font-medium text-[#F2B705] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Get in touch
          </a>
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

        {/* Scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-px bg-[#F2B705] origin-left pointer-events-none"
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
            {NAV_LINKS.map((item, idx) => (
              <motion.a
                key={item.label}
                href={item.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.3,
                  delay: 0.05 + idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setMenuOpen(false)}
                className="font-heading font-semibold text-[34px] tracking-tight text-white hover:text-[#F2B705] transition-colors"
              >
                {item.label}
              </motion.a>
            ))}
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
              className="font-heading font-semibold text-[34px] tracking-tight text-[#F2B705] underline underline-offset-4 hover:text-white transition-colors"
            >
              Resume PDF
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
