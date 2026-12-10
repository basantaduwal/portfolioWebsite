'use client';

import { motion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';

export function EditorialRibbon() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 42,
    stiffness: 320,
  });
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 1800], [-6, 6]);
  const marqueeShift = useTransform(scrollY, [0, 2400], [0, -320]);

  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden border-y border-white/[0.08] bg-[#08080A] py-4 select-none"
    >
      <motion.div
        style={{ skewX: marqueeSkew, x: marqueeShift }}
        className="flex w-max font-mono text-[11px] tracking-[0.22em] uppercase text-white/45"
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
