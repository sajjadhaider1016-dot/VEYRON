"use client";

/**
 * The VYRON Intelligence Core: a machined metal sculpture.
 *
 *   Shell     a sphere of hexagonal metal plates with fine seams; a few plates are
 *             missing so the lit core shows through
 *   Core      an inner sphere of electric-blue light and a slowly turning faceted heart
 *   Rings     three lathe-turned bands with engraved ticks, each carrying one
 *             travelling pulse of light
 *   Dust      a sparse field of small particles for depth
 *
 * Reflections come from three's procedural RoomEnvironment, so no HDR file is
 * downloaded. Quality adapts: `compact` drops shadows, bloom and most particles.
 */

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

declare global {
  interface Window {
    /** Test hook: freezes the sculpture's animation clock at this time (seconds). */
    __vyronCoreTime?: number;
  }
}

const BG = "#080B12";
const BLUE = new THREE.Color("#2563EB");
const ELECTRIC = new THREE.Color("#60A5FA");

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------- materials */
const mats = {
  plate: new THREE.MeshPhysicalMaterial({ color: "#6e7889", metalness: 1, roughness: 0.36, clearcoat: 0.8, clearcoatRoughness: 0.12, envMapIntensity: 1.1, flatShading: true }),
  inlay: new THREE.MeshBasicMaterial({ color: ELECTRIC.clone().multiplyScalar(1.8), toneMapped: false }),
  ring: new THREE.MeshPhysicalMaterial({ color: "#c9cfd9", metalness: 1, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 1.25 }),
  tick: new THREE.MeshStandardMaterial({ color: "#1b2130", metalness: 0.9, roughness: 0.4 }),
  glow: new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }),
  interior: new THREE.MeshStandardMaterial({ color: "#05070d", metalness: 0.2, roughness: 0.9, side: THREE.BackSide }),
  pulse: new THREE.MeshBasicMaterial({ color: ELECTRIC.clone().multiplyScalar(4), toneMapped: false }),
  heart: new THREE.MeshBasicMaterial({ color: ELECTRIC.clone().multiplyScalar(2.6), toneMapped: false }),
  dust: new THREE.PointsMaterial({ color: "#93C5FD", size: 0.018, sizeAttenuation: true, transparent: true, opacity: 0.55, depthWrite: false }),
};

const tmp = {
  m: new THREE.Matrix4(),
  q: new THREE.Quaternion(),
  p: new THREE.Vector3(),
  s: new THREE.Vector3(1, 1, 1),
  n: new THREE.Vector3(),
  up: new THREE.Vector3(0, 1, 0),
};

/* ------------------------------------------------------------- the shell */
const SHELL_R = 1.5;

/**
 * Geodesic shell: every face of a subdivided icosahedron becomes its own
 * bevelled metal panel, inset from its neighbours to leave a fine seam. A
 * meandering band of panels is left open so the core shows through, and a few
 * panels carry a blue light inlay.
 */
function buildShell(detail: number) {
  const rand = mulberry32(7);
  const ico = new THREE.IcosahedronGeometry(SHELL_R, detail).toNonIndexed();
  const src = ico.getAttribute("position");
  const metal: number[] = [];
  const inlay: number[] = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const centre = new THREE.Vector3();
  const n = new THREE.Vector3();
  const push = (arr: number[], ...vs: THREE.Vector3[]) => vs.forEach((v) => arr.push(v.x, v.y, v.z));
  for (let i = 0; i < src.count; i += 3) {
    a.fromBufferAttribute(src, i);
    b.fromBufferAttribute(src, i + 1);
    c.fromBufferAttribute(src, i + 2);
    centre.copy(a).add(b).add(c).divideScalar(3);
    n.copy(centre).normalize();
    const lon = Math.atan2(n.z, n.x);
    const open = Math.abs(n.y - 0.18 * Math.sin(lon * 2)) < 0.15 && rand() < 0.85;
    if (open) continue;
    const isInlay = rand() < 0.045;
    // Inset toward the centroid for the seam, then build a shallow bevelled panel.
    const inset = 0.9;
    const top = [a, b, c].map((v) => v.clone().sub(centre).multiplyScalar(inset).add(centre).addScaledVector(n, 0.03));
    const bot = [a, b, c].map((v) => v.clone().sub(centre).multiplyScalar(inset + 0.06).add(centre).addScaledVector(n, -0.02));
    const arr = isInlay ? inlay : metal;
    push(arr, top[0], top[1], top[2]);
    for (let k = 0; k < 3; k++) {
      const k2 = (k + 1) % 3;
      push(arr, bot[k], bot[k2], top[k2]);
      push(arr, bot[k], top[k2], top[k]);
    }
  }
  const make = (arr: number[]) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    g.computeVertexNormals();
    return g;
  };
  ico.dispose();
  return { metal: make(metal), inlay: make(inlay) };
}

let shellCache: ReturnType<typeof buildShell> | null = null;
function shellGeometry() {
  if (!shellCache) shellCache = buildShell(4);
  return shellCache;
}

function Shell() {
  const { metal, inlay } = shellGeometry();
  return (
    <>
      <mesh geometry={metal} material={mats.plate} castShadow receiveShadow />
      <mesh geometry={inlay} material={mats.inlay} />
    </>
  );
}

/* ------------------------------------------------------------- inner core */
function Heart() {
  const heart = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    if (!heart.current) return;
    const frozen = typeof window.__vyronCoreTime === "number";
    if (frozen) heart.current.rotation.set(0.4, window.__vyronCoreTime! * 0.3, 0.2);
    else {
      heart.current.rotation.y += dt * 0.25;
      heart.current.rotation.x += dt * 0.08;
    }
    void state;
  });
  return (
    <>
      <mesh material={mats.glow}>
        <sphereGeometry args={[SHELL_R * 0.62, 48, 48]} />
      </mesh>
      <mesh material={mats.interior}>
        <sphereGeometry args={[SHELL_R * 0.97, 48, 48]} />
      </mesh>
      <mesh ref={heart} material={mats.heart}>
        <icosahedronGeometry args={[0.5, 1]} />
      </mesh>
      <pointLight color={ELECTRIC} intensity={6} distance={6} decay={2} />
    </>
  );
}

/* ------------------------------------------------------------- rings */
function bandGeometry(r: number, width: number, height: number) {
  const pts = [
    new THREE.Vector2(r, -height / 2),
    new THREE.Vector2(r + width, -height / 2),
    new THREE.Vector2(r + width, height / 2),
    new THREE.Vector2(r, height / 2),
    new THREE.Vector2(r, -height / 2),
  ];
  const g = new THREE.LatheGeometry(pts, 160);
  g.computeVertexNormals();
  return g;
}

const RINGS = [
  { r: 2.0, w: 0.09, h: 0.18, tilt: [1.2, 0, 0.3], speed: 0.12, ticks: 48, pulse: 0.9 },
  { r: 2.38, w: 0.05, h: 0.09, tilt: [0.32, 0, -0.42], speed: -0.08, ticks: 0, pulse: -0.6 },
  { r: 2.75, w: 0.035, h: 0.06, tilt: [2.05, 0.75, 0], speed: 0.05, ticks: 0, pulse: 0.45 },
] as const;

function Ring({ cfg, index }: { cfg: (typeof RINGS)[number]; index: number }) {
  const group = useRef<THREE.Group>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const ticks = useRef<THREE.InstancedMesh>(null);
  const band = useMemo(() => bandGeometry(cfg.r, cfg.w, cfg.h), [cfg]);
  const pulseGeo = useMemo(() => new THREE.TorusGeometry(cfg.r + cfg.w * 0.5, cfg.h * 0.32, 8, 64, 0.9), [cfg]);

  useLayoutEffect(() => {
    if (!ticks.current || !cfg.ticks) return;
    for (let i = 0; i < cfg.ticks; i++) {
      const a = (i / cfg.ticks) * Math.PI * 2;
      const major = i % 6 === 0;
      tmp.p.set(Math.cos(a) * (cfg.r + cfg.w + 0.001), 0, Math.sin(a) * (cfg.r + cfg.w + 0.001));
      tmp.q.setFromAxisAngle(tmp.up, -a);
      tmp.s.set(0.008, major ? cfg.h * 0.7 : cfg.h * 0.35, 0.008);
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      ticks.current.setMatrixAt(i, tmp.m);
    }
    ticks.current.instanceMatrix.needsUpdate = true;
  }, [cfg]);

  useFrame((state) => {
    const t = typeof window.__vyronCoreTime === "number" ? window.__vyronCoreTime : state.clock.elapsedTime;
    if (group.current) group.current.rotation.y = t * cfg.speed + index;
    if (pulse.current) pulse.current.rotation.z = t * cfg.pulse * 2 + index * 2;
  });

  return (
    <group rotation={cfg.tilt as unknown as THREE.Euler}>
      <group ref={group}>
        <mesh geometry={band} material={mats.ring} castShadow receiveShadow />
        {cfg.ticks > 0 && (
          <instancedMesh ref={ticks} args={[undefined, mats.tick, cfg.ticks]}>
            <boxGeometry args={[1, 1, 1]} />
          </instancedMesh>
        )}
      </group>
      {/* The pulse travels in the ring's plane, independent of the band's spin. */}
      <mesh ref={pulse} geometry={pulseGeo} material={mats.pulse} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  );
}

/* ------------------------------------------------------------- dust */
function Dust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const rand = mulberry32(3);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.2 + rand() * 4;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.7;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [count]);
  useFrame((state) => {
    const t = typeof window.__vyronCoreTime === "number" ? window.__vyronCoreTime : state.clock.elapsedTime;
    if (ref.current) ref.current.rotation.y = t * 0.015;
  });
  return <points ref={ref} geometry={geo} material={mats.dust} />;
}

/* ------------------------------------------------------------- environment */
/** Procedural studio reflections (no HDR download), set once when the canvas is created. */
function applyEnvironment(gl: THREE.WebGLRenderer, scene: THREE.Scene) {
  const pmrem = new THREE.PMREMGenerator(gl);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.45;
  pmrem.dispose();
}

/* ------------------------------------------------------------- rig */
const pointer = { x: 0, y: 0 };

function Rig({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const placed = useRef(false);
  const { size } = useThree();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const aspect = size.width / size.height;
    // Sit to the right of the headline on wide screens; centred and smaller on portrait.
    const wide = aspect > 1.15;
    const targetX = wide ? Math.min(3, (aspect - 1) * 4.2) : 0;
    const targetY = wide ? 0 : 1.6;
    const scale = wide ? 1 : 0.52;
    const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    // Snap into place on the first frame, then ease.
    const k = animate && placed.current ? Math.min(1, dt * 2.5) : 1;
    placed.current = true;
    g.position.x += (targetX - g.position.x) * k;
    g.position.y += (targetY + scroll * 1.2 - g.position.y) * k;
    g.scale.setScalar(scale * (1 - scroll * 0.12));
    const frozen = typeof window.__vyronCoreTime === "number";
    const t = frozen ? window.__vyronCoreTime! : state.clock.elapsedTime;
    const rx = 0.18 + pointer.y * 0.16;
    const ry = t * 0.06 + pointer.x * 0.35;
    g.rotation.x += (rx - g.rotation.x) * k;
    g.rotation.y += (ry - g.rotation.y) * k;
    // Gentle camera parallax.
    const cam = state.camera;
    cam.position.x += (pointer.x * 0.35 - cam.position.x) * k * 0.5;
    cam.position.y += (-pointer.y * 0.2 + 0.2 - cam.position.y) * k * 0.5;
    cam.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      <Heart />
      <Shell />
      {RINGS.map((r, i) => (
        <Ring key={i} cfg={r} index={i} />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------- scene */
export default function CoreScene({
  animate,
  active,
  compact,
  onReady,
}: {
  animate: boolean;
  active: boolean;
  compact: boolean;
  onReady?: () => void;
}) {
  return (
    <Canvas
      dpr={compact ? [1, 1.5] : [1, 2]}
      shadows={!compact}
      frameloop={active ? (animate ? "always" : "demand") : "never"}
      camera={{ position: [0, 0.2, 10.5], fov: 32, near: 0.1, far: 60 }}
      gl={{ antialias: !compact, powerPreference: "high-performance", alpha: false }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        scene.background = new THREE.Color(BG);
        scene.fog = new THREE.Fog(BG, 9, 22);
        applyEnvironment(gl, scene);
        onReady?.();
      }}
    >
      <ambientLight intensity={0.08} />
      <directionalLight position={[-4, 6, 5]} intensity={1.6} color="#e8eefc" castShadow={!compact} shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[5, -2, -4]} intensity={2.4} color="#3b82f6" />
      <spotLight position={[0, 8, -6]} angle={0.5} penumbra={1} intensity={30} color="#93C5FD" />
      <Rig animate={animate} />
      <Dust count={compact ? 160 : 520} />
      {!compact && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur luminanceThreshold={0.6} luminanceSmoothing={0.2} intensity={1.1} radius={0.75} />
          <Vignette offset={0.3} darkness={0.7} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
