"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { SceneQuality } from "./HeroScene";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

type Mode = "pending" | "webgl" | "poster";

function supportsWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Loads the 3D hero only when it can run well:
 * - after the page is idle, so it never delays the headline (LCP);
 * - never when WebGL is missing or the visitor has Save-Data on;
 * - at reduced quality on touch devices and low-core machines;
 * - frozen (single frame) when the visitor prefers reduced motion;
 * - paused whenever the hero is off-screen or the tab is hidden.
 * A rendered still of the same scene is shown first and remains as the fallback.
 */
export function HeroVisual({ className }: { className?: string }) {
  const container = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const progress = useRef(0);
  const [mode, setMode] = useState<Mode>("pending");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const [settings, setSettings] = useState<{ quality: SceneQuality; animate: boolean }>({ quality: "high", animate: true });

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (nav.connection?.saveData || !supportsWebGL()) {
      const id = window.setTimeout(() => setMode("poster"), 0);
      return () => window.clearTimeout(id);
    }
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const small = window.innerWidth < 768;
    const weak = (navigator.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = () => {
      setSettings({ quality: coarse || small || weak ? "low" : "high", animate: !reduce });
      setMode("webgl");
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(start, 300);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (mode !== "webgl") return;
    const el = container.current;
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      const h = el?.offsetHeight || window.innerHeight;
      progress.current = Math.min(1, Math.max(0, window.scrollY / h));
    };
    let visible = true;
    const update = () => setActive(visible && document.visibilityState === "visible");
    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      update();
    });
    if (el) io.observe(el);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", update);
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", update);
    };
  }, [mode]);

  return (
    <div ref={container} className={cn("pointer-events-none", className)} aria-hidden="true">
      <Image
        src="/images/hero-sculpture.webp"
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 62vw, 100vw"
        className={cn(
          "object-contain object-center transition-opacity duration-1000 ease-[var(--ease-out-expo)]",
          ready && mode === "webgl" ? "opacity-0" : "opacity-100",
        )}
      />
      {mode === "webgl" ? (
        <div className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}>
          <HeroScene
            quality={settings.quality}
            animate={settings.animate}
            pointer={pointer}
            progress={progress}
            active={active}
            onReady={() => setReady(true)}
          />
        </div>
      ) : null}
    </div>
  );
}
