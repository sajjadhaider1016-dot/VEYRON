"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { CoreFallback } from "./CoreFallback";

const CoreScene = dynamic(() => import("./CoreScene"), { ssr: false, loading: () => null });

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Keeps a WebGL failure from taking down the page: falls back to the SVG core. */
class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("[VYRON] 3D scene disabled:", error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * The homepage intelligence core.
 * - Loads the Three.js bundle only on the client, after hydration.
 * - Shows the static SVG core while loading or when WebGL is unavailable.
 * - Pauses rendering when scrolled out of view or when the tab is hidden.
 * - Honors prefers-reduced-motion by rendering a single still frame.
 */
export function HeroCore({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [support, setSupport] = useState<"unknown" | "webgl" | "none">("unknown");
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4 || window.innerWidth < 768;
    // Defer the capability check so it never blocks first paint.
    const id = requestAnimationFrame(() => {
      setReduced(mq.matches);
      setCompact(lowPower);
      setSupport(hasWebGL() ? "webgl" : "none");
    });
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const fallback = (
    <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-[6%]">
      <CoreFallback className="h-[min(78vw,34rem)] w-[min(78vw,34rem)] -translate-y-[12%] opacity-90 lg:translate-y-0" />
    </div>
  );

  return (
    <div ref={ref} className={`absolute inset-0 ${className}`}>
      <div className={`transition-opacity duration-1000 ${ready && support === "webgl" ? "opacity-0" : "opacity-100"}`}>
        {fallback}
      </div>
      {support === "webgl" && (
        <SceneBoundary fallback={fallback}>
          <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}>
            <CoreScene animate={!reduced} active={visible} compact={compact} onReady={() => setReady(true)} />
          </div>
        </SceneBoundary>
      )}
    </div>
  );
}
