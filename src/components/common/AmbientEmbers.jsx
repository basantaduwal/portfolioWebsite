'use client';

import { useEffect, useRef } from 'react';

const SPRITE_CONFIGS = [
  // Bright warm portfolio gold ember
  {
    core: 'rgba(255, 240, 185, 1)',
    mid: 'rgba(242, 183, 5, 0.72)',
    outer: 'rgba(242, 183, 5, 0)',
    weight: 0.42,
  },
  // Deeper amber glowing ember
  {
    core: 'rgba(255, 214, 130, 0.95)',
    mid: 'rgba(229, 138, 12, 0.58)',
    outer: 'rgba(229, 138, 12, 0)',
    weight: 0.24,
  },
  // Quiet floating warm dust mote
  {
    core: 'rgba(255, 247, 224, 0.78)',
    mid: 'rgba(255, 232, 170, 0.24)',
    outer: 'rgba(255, 232, 170, 0)',
    weight: 0.34,
  },
];

function buildSprites() {
  const size = 32;
  const half = size / 2;

  return SPRITE_CONFIGS.map(({ core, mid, outer }) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext('2d');
    if (!octx) return offscreen;

    const grad = octx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, core);
    grad.addColorStop(0.28, mid);
    grad.addColorStop(1, outer);
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
    return offscreen;
  });
}

function pickSpriteIndex() {
  const r = Math.random();
  let sum = 0;
  for (let i = 0; i < SPRITE_CONFIGS.length; i += 1) {
    sum += SPRITE_CONFIGS[i].weight;
    if (r <= sum) return i;
  }
  return 0;
}

function createParticle(width, height) {
  const spriteIndex = pickSpriteIndex();
  const isDust = spriteIndex === 2;
  const depth = 0.28 + Math.random() * 0.72;
  const baseRadius = isDust
    ? 1.6 + depth * 2.2
    : 2.2 + depth * 3.8;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * (isDust ? 4 : 7) * depth,
    vy: -(isDust ? 6 + Math.random() * 10 : 12 + Math.random() * 20) * depth,
    radius: baseRadius,
    depth,
    spriteIndex,
    baseAlpha: isDust
      ? 0.14 + Math.random() * 0.24
      : 0.28 + Math.random() * 0.42,
    twinkleSpeed: 0.7 + Math.random() * 1.9,
    twinklePhase: Math.random() * Math.PI * 2,
    swayAmp: (isDust ? 5 : 10) + Math.random() * 10,
    swaySpeed: 0.32 + Math.random() * 0.65,
    swayPhase: Math.random() * Math.PI * 2,
    driftX: 0,
    driftY: 0,
  };
}

export function AmbientEmbers() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    const sprites = buildSprites();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount =
        width < 640 ? 26 : width < 1024 ? 40 : 54;

      if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle(width, height));
        }
      } else if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    };

    resize();

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const drawSize = p.radius * 2;
        ctx.globalAlpha = p.baseAlpha * 0.7;
        ctx.drawImage(
          sprites[p.spriteIndex],
          p.x - p.radius,
          p.y - p.radius,
          drawSize,
          drawSize
        );
      }
      ctx.globalAlpha = 1;
    };

    if (prefersReducedMotion) {
      const handleStaticResize = () => {
        resize();
        drawStatic();
      };
      drawStatic();
      window.addEventListener('resize', handleStaticResize, { passive: true });
      return () => {
        window.removeEventListener('resize', handleStaticResize);
      };
    }

    const pointer = { x: -9999, y: -9999, active: false };
    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    const handlePointerLeave = () => {
      pointer.active = false;
    };

    if (finePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    let rafId = null;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    const pad = 16;

    const tick = (now) => {
      rafId = window.requestAnimationFrame(tick);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now / 1000;

      const currentScrollY = window.scrollY;
      const scrollDelta = Math.max(-90, Math.min(90, currentScrollY - lastScrollY));
      lastScrollY = currentScrollY;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        const swayX = Math.sin(elapsed * p.swaySpeed + p.swayPhase) * p.swayAmp;

        // Gentle cursor air-current displacement
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const influence = 135;
          if (distSq > 1 && distSq < influence * influence) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / influence) * 26 * p.depth * dt;
            p.driftX += (dx / dist) * force;
            p.driftY += (dy / dist) * force;
          }
        }

        // Smooth air damping
        p.driftX *= 0.94;
        p.driftY *= 0.94;

        p.x += (p.vx + swayX * 0.35) * dt + p.driftX;
        p.y += p.vy * dt + p.driftY - scrollDelta * (0.12 + p.depth * 0.24);

        // Wrap softly across viewport edges
        if (p.y < -pad) {
          p.y = height + pad;
          p.x = Math.random() * width;
          p.driftX = 0;
          p.driftY = 0;
        } else if (p.y > height + pad) {
          p.y = -pad;
          p.x = Math.random() * width;
        }

        if (p.x < -pad) {
          p.x = width + pad;
        } else if (p.x > width + pad) {
          p.x = -pad;
        }

        const twinkle =
          0.58 + 0.42 * Math.sin(elapsed * p.twinkleSpeed + p.twinklePhase);
        const alpha = p.baseAlpha * twinkle;
        const drawSize = p.radius * 2;

        ctx.globalAlpha = alpha;
        ctx.drawImage(
          sprites[p.spriteIndex],
          p.x - p.radius,
          p.y - p.radius,
          drawSize,
          drawSize
        );
      }

      ctx.globalAlpha = 1;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (rafId === null) {
        lastTime = performance.now();
        lastScrollY = window.scrollY;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (finePointer) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] h-full w-full mix-blend-screen"
    />
  );
}
