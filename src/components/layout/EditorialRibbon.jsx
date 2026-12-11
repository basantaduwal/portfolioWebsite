'use client';

import { motion, useScroll, useTransform } from 'motion/react';

export function EditorialRibbon() {
  const { scrollY } = useScroll();
  const marqueeShift = useTransform(scrollY, [0, 2400], [0, -320]);

  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden border-y border-white/[0.08] bg-[#08080A] py-4 select-none"
    >
      <motion.div
        style={{ x: marqueeShift }}
        className="flex w-max font-mono text-[11px] tracking-[0.22em] uppercase text-white/45 will-change-transform"
      >
        <span className="pr-8">
          selected works · full-stack web · react &amp; next.js · node.js &amp; express · mongodb · basanta duwal ·
        </span>
        <span className="pr-8">
          selected works · full-stack web · react &amp; next.js · node.js &amp; express · mongodb · basanta duwal ·
        </span>
        <span className="pr-8">
          selected works · full-stack web · react &amp; next.js · node.js &amp; express · mongodb · basanta duwal ·
        </span>
      </motion.div>
    </div>
  );
}
