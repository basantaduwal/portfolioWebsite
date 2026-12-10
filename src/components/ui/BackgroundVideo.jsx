'use client';

import { useEffect, useRef, useState } from 'react';

const VIDEO_URL = '/assets/aistudio/animate_9fc49663_bbdeb3b9.mp4';

export function BackgroundVideo() {
  const videoRef = useRef(null);
  const targetTimeRef = useRef(0);
  const lastSeekAtRef = useRef(0);
  const rafIdRef = useRef(null);
  const userInteractedRef = useRef(false);
  const [videoSrc, setVideoSrc] = useState(VIDEO_URL);

  useEffect(() => {
    let active = true;
    let objectUrl = null;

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
        // Fallback smoothly to direct URL if fetch is unavailable
      });

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, []);

  useEffect(() => {
    const syncVideoFrame = () => {
      rafIdRef.current = null;
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;

      if (video.readyState < 2) return;

      const now = performance.now();
      const canSeek = !video.seeking || now - lastSeekAtRef.current > 240;

      if (canSeek && Math.abs(targetTimeRef.current - video.currentTime) > 0.015) {
        lastSeekAtRef.current = now;
        video.currentTime = targetTimeRef.current;
      }
    };

    const scheduleSeek = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(syncVideoFrame);
      }
    };

    const updateTargetFromX = (clientX) => {
      userInteractedRef.current = true;
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;

      const width = window.innerWidth || 1;
      const ratio = Math.max(0, Math.min(1, clientX / width));
      const safeDuration = Math.max(0, video.duration - 0.04);

      targetTimeRef.current = ratio * safeDuration;
      scheduleSeek();
    };

    const handlePointerMove = (event) => {
      updateTargetFromX(event.clientX);
    };

    const handleMouseMove = (event) => {
      updateTargetFromX(event.clientX);
    };

    const handleTouchMove = (event) => {
      if (event.touches.length > 0) {
        updateTargetFromX(event.touches[0].clientX);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    const isTouchOnly = window.matchMedia('(hover: none)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let idleTimerId;
    if (isTouchOnly && !prefersReducedMotion) {
      const startAt = performance.now();
      idleTimerId = window.setInterval(() => {
        if (userInteractedRef.current) return;
        const video = videoRef.current;
        if (!video || !video.duration || Number.isNaN(video.duration)) return;

        const elapsed = (performance.now() - startAt) / 1000;
        const ratio = 0.5 + 0.25 * Math.sin(elapsed * 0.7);
        const safeDuration = Math.max(0, video.duration - 0.04);
        targetTimeRef.current = ratio * safeDuration;
        scheduleSeek();
      }, 90);
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handleMouseMove);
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
      targetTimeRef.current = video.duration * 0.45;
      video.currentTime = targetTimeRef.current;
    }
  };

  const handleSeeked = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;

    if (Math.abs(targetTimeRef.current - video.currentTime) > 0.02) {
      lastSeekAtRef.current = performance.now();
      video.currentTime = targetTimeRef.current;
    }
  };

  const handleCanPlay = () => {
    const video = videoRef.current;
    if (!video || !video.duration || Number.isNaN(video.duration)) return;

    if (Math.abs(targetTimeRef.current - video.currentTime) > 0.02) {
      lastSeekAtRef.current = performance.now();
      video.currentTime = targetTimeRef.current;
    }
  };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden bg-black pointer-events-none"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onSeeked={handleSeeked}
        onCanPlay={handleCanPlay}
        className="w-full h-full object-cover object-center origin-bottom md:scale-[0.86] md:translate-x-[18%] lg:translate-x-[20%]"
      />
      <div
        className="hidden md:block absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black via-black/60 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
    </div>
  );
}
