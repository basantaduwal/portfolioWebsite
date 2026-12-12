'use client';

import { useEffect, useRef, useState } from 'react';

// All-intra (every frame is a keyframe, 0 B-frames, muted) for instant O(1) cursor scrubbing
const VIDEO_URL = '/assets/videos/hero-character.mp4';
const POSTER_URL = '/assets/videos/hero-poster.webp';

export function BackgroundVideo() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const targetTimeRef = useRef(0);
  const currentLerpRef = useRef(0);
  const initializedRef = useRef(false);
  const rafIdRef = useRef(null);
  const isVisibleRef = useRef(true);
  const userInteractedRef = useRef(false);
  const [videoSrc, setVideoSrc] = useState(undefined);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl = null;

    // Start single blob fetch right after first paint so the 31KB LCP poster and fonts load unimpeded
    const startFetch = () => {
      fetch(VIDEO_URL)
        .then((res) => {
          if (!res.ok) throw new Error('Failed to preload video');
          return res.blob();
        })
        .then((blob) => {
          if (!active) return;
          objectUrl = URL.createObjectURL(blob);
          setVideoSrc(objectUrl);
        })
        .catch(() => {
          if (active) setVideoSrc(VIDEO_URL);
        });
    };

    const timerId = window.setTimeout(startFetch, 120);

    return () => {
      active = false;
      window.clearTimeout(timerId);
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Pause hero video scrubbing once scrolled past the hero section
    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const step = () => {
      rafIdRef.current = null;
      if (!isVisibleRef.current) return;

      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;
      if (video.readyState < 2) return;

      const target = targetTimeRef.current;
      const diff = target - currentLerpRef.current;

      // Smoothly glide toward cursor target; snap once close so the loop sleeps when idle
      if (Math.abs(diff) < 0.008) {
        currentLerpRef.current = target;
      } else {
        currentLerpRef.current += diff * 0.24;
      }

      if (!video.seeking && Math.abs(currentLerpRef.current - video.currentTime) > 0.006) {
        video.currentTime = currentLerpRef.current;
      }

      if (
        Math.abs(target - currentLerpRef.current) >= 0.008 ||
        (video.seeking && Math.abs(target - video.currentTime) >= 0.012)
      ) {
        rafIdRef.current = window.requestAnimationFrame(step);
      }
    };

    const startLoop = () => {
      if (isVisibleRef.current && rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(step);
      }
    };

    const updateTargetFromX = (clientX) => {
      if (!isVisibleRef.current) return;
      userInteractedRef.current = true;
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;

      const width = window.innerWidth || 1;
      const ratio = Math.max(0, Math.min(1, clientX / width));
      const safeDuration = Math.max(0, video.duration - 0.04);

      if (!initializedRef.current) {
        currentLerpRef.current = video.currentTime || safeDuration * 0.45;
        initializedRef.current = true;
      }

      targetTimeRef.current = ratio * safeDuration;
      startLoop();
    };

    const handlePointerMove = (event) => {
      updateTargetFromX(event.clientX);
    };

    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        updateTargetFromX(event.touches[0].clientX);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    const isTouchOnly = window.matchMedia('(hover: none)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let idleTimerId;
    if (isTouchOnly && !prefersReducedMotion) {
      const startAt = performance.now();
      idleTimerId = window.setInterval(() => {
        if (userInteractedRef.current || !isVisibleRef.current) return;
        const video = videoRef.current;
        if (!video || !video.duration || Number.isNaN(video.duration)) return;

        const elapsed = (performance.now() - startAt) / 1000;
        const ratio = 0.5 + 0.25 * Math.sin(elapsed * 0.7);
        const safeDuration = Math.max(0, video.duration - 0.04);
        targetTimeRef.current = ratio * safeDuration;
        startLoop();
      }, 60);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (idleTimerId !== undefined) {
        window.clearInterval(idleTimerId);
      }
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;
    if (!userInteractedRef.current) {
      const initial = video.duration * 0.45;
      targetTimeRef.current = initial;
      currentLerpRef.current = initial;
      initializedRef.current = true;
      video.currentTime = initial;
    } else {
      video.currentTime = currentLerpRef.current;
    }
  };

  const handleVideoFrameReady = () => {
    if (!videoReady) {
      setVideoReady(true);
    }
  };

  const handleLoadedData = () => {
    const video = videoRef.current;
    if (video && Math.abs(video.currentTime - targetTimeRef.current) < 0.25) {
      handleVideoFrameReady();
    }
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden bg-black pointer-events-none"
    >
      <div className="relative w-full h-full origin-bottom md:scale-[0.86] md:translate-x-[23%] lg:translate-x-[26%] will-change-transform">
        {/* High-priority resting frame (t = 1.80s) for instant first paint without sacrificing video quality */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={POSTER_URL}
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="async"
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,calc(100vh*16/9))] min-h-full h-auto aspect-video max-w-none object-cover object-center transition-opacity duration-300 ${
            videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <video
          ref={videoRef}
          src={videoSrc}
          poster={POSTER_URL}
          muted
          playsInline
          preload="none"
          onLoadedMetadata={handleLoadedMetadata}
          onSeeked={handleVideoFrameReady}
          onLoadedData={handleLoadedData}
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,calc(100vh*16/9))] min-h-full h-auto aspect-video max-w-none object-cover object-center transition-opacity duration-300 ${
            videoReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
      <div className="hidden md:block absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black via-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
    </div>
  );
}
