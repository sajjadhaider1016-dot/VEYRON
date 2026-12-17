"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/content/media";

/**
 * Muted, looping background video.
 * - The poster image paints first, so there is no layout shift or blank frame.
 * - Plays only while on screen and while the tab is visible.
 * - With prefers-reduced-motion, or Save-Data, only the poster is shown.
 */
export function BackgroundVideo({ video, className = "", priority = false }: { video: Video; className?: string; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const update = () => setStill(mq.matches || saveData);
    const id = requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || still) return;
    const play = () => {
      el.play().catch(() => {
        /* Autoplay can be refused (e.g. low-power mode); the poster stays visible. */
      });
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : el.pause()), { threshold: 0.05 });
    io.observe(el);
    const onVis = () => (document.hidden ? el.pause() : play());
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [still]);

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      poster={video.poster}
      muted
      loop
      playsInline
      preload={priority ? "auto" : "metadata"}
      aria-hidden
      tabIndex={-1}
      disablePictureInPicture
    >
      {!still && <source src={video.src} type="video/mp4" />}
    </video>
  );
}
