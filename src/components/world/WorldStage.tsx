"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";

const WorldScene = dynamic(() => import("./WorldScene"), { ssr: false, loading: () => null });

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("[VYRON] 3D world disabled:", error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Hosts the VYRON world.
 * - A rendered still of the world paints first (and stays if WebGL is missing).
 * - The Three.js bundle loads after hydration, only on the client.
 * - Rendering stops when the stage is off screen or the tab is hidden.
 * - Reduced motion: the camera jumps between framings instead of gliding.
 */
export function WorldStage({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [support, setSupport] = useState<"unknown" | "webgl" | "none">("unknown");
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const id = requestAnimationFrame(() => {
      setReduced(mq.matches);
      setCompact((navigator.hardwareConcurrency ?? 8) <= 4 || window.innerWidth < 768);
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
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting && !document.hidden), { threshold: 0 });
    io.observe(el);
    const onVis = () => setVisible(!document.hidden && el.getBoundingClientRect().bottom > 0 && el.getBoundingClientRect().top < window.innerHeight);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const still = (
    <Image src="/world/overview.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
  );

  return (
    <div ref={ref} className={`absolute inset-0 bg-ink ${className}`}>
      <div className={`absolute inset-0 transition-opacity duration-700 ${ready && support === "webgl" ? "opacity-0" : "opacity-100"}`}>{still}</div>
      {support === "webgl" && (
        <SceneBoundary fallback={still}>
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
            <WorldScene animate={!reduced} active={visible} compact={compact} onReady={() => setReady(true)} />
          </div>
        </SceneBoundary>
      )}
    </div>
  );
}
