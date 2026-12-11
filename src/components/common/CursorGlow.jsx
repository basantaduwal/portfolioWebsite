'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState([]);

  const visibleRef = useRef(false);
  const interactiveRef = useRef(false);
  const lastTargetRef = useRef(null);

  const rawX = useMotionValue(-999);
  const rawY = useMotionValue(-999);

  // Soft trailing aura orb moved strictly via GPU transform (zero full-viewport repaints)
  const auraX = useSpring(rawX, { stiffness: 120, damping: 26, mass: 0.55 });
  const auraY = useSpring(rawY, { stiffness: 120, damping: 26, mass: 0.55 });

  // Snappy trailing halo ring
  const ringX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.28 });
  const ringY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.28 });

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

    const initFrame = window.requestAnimationFrame(updateEnabled);
    finePointerQuery.addEventListener('change', updateEnabled);
    reducedMotionQuery.addEventListener('change', updateEnabled);

    return () => {
      window.cancelAnimationFrame(initFrame);
      finePointerQuery.removeEventListener('change', updateEnabled);
      reducedMotionQuery.removeEventListener('change', updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (event) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = event.target;
      if (target !== lastTargetRef.current) {
        lastTargetRef.current = target;
        const interactive = Boolean(
          target &&
            typeof target.closest === 'function' &&
            target.closest(
              'a, button, input, textarea, select, [role="button"], article'
            )
        );
        if (interactive !== interactiveRef.current) {
          interactiveRef.current = interactive;
          setIsInteractive(interactive);
        }
      }
    };

    const handleMouseDown = (event) => {
      setIsPressed(true);
      const id = Date.now() + Math.random();
      setRipples((prev) => [
        ...prev.slice(-3),
        { id, x: event.clientX, y: event.clientY },
      ]);
    };

    const handleMouseUp = () => {
      setIsPressed(false);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      interactiveRef.current = false;
      lastTargetRef.current = null;
      setVisible(false);
      setIsInteractive(false);
      setIsPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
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
      {/* Static radial-gradient orb translated via GPU transform instead of repainting the whole screen */}
      <motion.div
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="fixed top-0 left-0 w-[440px] h-[440px] rounded-full will-change-transform bg-[radial-gradient(circle,rgba(242,183,5,0.085)_0%,rgba(255,255,255,0.02)_45%,transparent_72%)]"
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
          scale: isPressed ? 0.78 : isInteractive ? 1.5 : 1,
          borderColor: isInteractive
            ? 'rgba(242, 183, 5, 0.85)'
            : 'rgba(242, 183, 5, 0.35)',
          backgroundColor: isInteractive
            ? 'rgba(242, 183, 5, 0.08)'
            : 'rgba(242, 183, 5, 0)',
        }}
        transition={{
          opacity: { duration: 0.2 },
          scale: { type: 'spring', stiffness: 360, damping: 26 },
          borderColor: { duration: 0.18 },
          backgroundColor: { duration: 0.18 },
        }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border will-change-transform"
      />

      {/* Precision gold dot bound directly to pointer coordinates for zero input lag */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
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
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F2B705] will-change-transform"
      />

      {/* Click pulse ripples */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            initial={{ opacity: 0.65, scale: 0.25 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onAnimationComplete={() => {
              setRipples((prev) => prev.filter((item) => item.id !== ripple.id));
            }}
            style={{
              left: ripple.x,
              top: ripple.y,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="fixed w-10 h-10 rounded-full border border-[#F2B705]/65 will-change-transform"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
