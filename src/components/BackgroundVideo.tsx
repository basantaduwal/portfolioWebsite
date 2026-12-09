import { useEffect, useRef, useState } from 'react';

const VIDEO_URL = '/assets/aistudio/animate_9fc49663_bbdeb3b9.mp4';

export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const targetTimeRef = useRef<number>(0);
  const lastSeekAtRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const [videoSrc, setVideoSrc] = useState<string>(VIDEO_URL);

  // Preload the compact MP4 into an in-memory Blob URL so frame scrubbing
  // works instantaneously on published hosts without HTTP byte-range stalls.
  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;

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

    const updateTargetFromX = (clientX: number) => {
      const video = videoRef.current;
      if (!video || !video.duration || Number.isNaN(video.duration)) return;

      const width = window.innerWidth || 1;
      const ratio = Math.max(0, Math.min(1, clientX / width));
      const safeDuration = Math.max(0, video.duration - 0.04);

      targetTimeRef.current = ratio * safeDuration;
      scheduleSeek();
    };

    const handlePointerMove = (event: PointerEvent) => {
      updateTargetFromX(event.clientX);
    };

    const handleMouseMove = (event: MouseEvent) => {
      updateTargetFromX(event.clientX);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        updateTargetFromX(event.touches[0].clientX);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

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
      className="absolute inset-0 z-0 bg-black overflow-hidden pointer-events-none"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
        onCanPlay={handleCanPlay}
        className="w-full h-full object-cover object-center origin-bottom md:scale-[0.86] md:translate-x-[18%] lg:translate-x-[20%] md:[mask-image:linear-gradient(to_right,transparent_0%,black_18%),linear-gradient(to_bottom,transparent_0%,black_12%)] md:[mask-composite:intersect] md:[-webkit-mask-composite:source-in]"
      />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] to-transparent" />
    </div>
  );
}
