import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { useEffect, useState } from 'react';

interface ClickRipple {
  id: number;
  x: number;
  y: number;
}

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<ClickRipple[]>([]);

  // Raw pointer coordinates
  const rawX = useMotionValue(-999);
  const rawY = useMotionValue(-999);

  // Soft wide ambient glow (lagged spring for fluid light trail)
  const auraX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.6 });
  const auraY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.6 });

  // Snappy trailing halo ring
  const ringX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.3 });
  const ringY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.3 });

  // Immediate core dot
  const dotX = useSpring(rawX, { stiffness: 900, damping: 45, mass: 0.15 });
  const dotY = useSpring(rawY, { stiffness: 900, damping: 45, mass: 0.15 });

  const ambientBackground = useMotionTemplate`radial-gradient(540px circle at ${auraX}px ${auraY}px, rgba(242, 183, 5, 0.11), rgba(255, 255, 255, 0.035) 38%, transparent 72%)`;

  useEffect(() => {
    const finePointerQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    );
    const reducedMotionQuery = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const updateEnabled = () => {
      setEnabled(finePointerQuery.matches && !reducedMotionQuery.matches);
    };

    updateEnabled();
    finePointerQuery.addEventListener('change', updateEnabled);
    reducedMotionQuery.addEventListener('change', updateEnabled);

    return () => {
      finePointerQuery.removeEventListener('change', updateEnabled);
      reducedMotionQuery.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest(
          'a, button, input, textarea, select, [role="button"], article'
        )
      );
      setIsInteractive(interactive);
    };

    const handleMouseDown = (event: MouseEvent) => {
      setIsPressed(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [
        ...prev.slice(-4),
        { id, x: event.clientX, y: event.clientY },
      ]);
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setIsInteractive(false);
      setIsPressed(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
    >
      {/* Wide ambient radial glow bathing the page wherever the cursor moves */}
      <motion.div
        style={{ background: ambientBackground }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 mix-blend-screen"
      />

      {/* Trailing reactive halo ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 0.78 : isInteractive ? 1.55 : 1,
          borderColor: isInteractive
            ? 'rgba(242, 183, 5, 0.8)'
            : 'rgba(242, 183, 5, 0.4)',
          backgroundColor: isInteractive
            ? 'rgba(242, 183, 5, 0.1)'
            : 'rgba(242, 183, 5, 0)',
        }}
        transition={{
          opacity: { duration: 0.2 },
          scale: { type: 'spring', stiffness: 360, damping: 26 },
          borderColor: { duration: 0.18 },
          backgroundColor: { duration: 0.18 },
        }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border"
      />

      {/* Precision golden core spark */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isPressed ? 1.6 : isInteractive ? 0.65 : 1,
        }}
        transition={{
          opacity: { duration: 0.15 },
          scale: { type: 'spring', stiffness: 500, damping: 28 },
        }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F2B705] shadow-[0_0_12px_2px_rgba(242,183,5,0.8)]"
      />

      {/* Click pulse ripples */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.75, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() => {
              setRipples((prev) => prev.filter((item) => item.id !== ripple.id));
            }}
            style={{
              left: ripple.x,
              top: ripple.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="fixed w-10 h-10 rounded-full border border-[#F2B705]/70"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
