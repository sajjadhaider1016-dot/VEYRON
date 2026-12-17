"use client";

/**
 * THE VYRON WORLD
 * A bright architectural city of AI systems, explored by scroll.
 *
 * Districts (one per capability):
 *   Agents        west     agents travel between towers on arcs
 *   Automation    east     work packets run along an elevated rail loop
 *   Documents     north-w  page stacks fan out under a scanning plane
 *   Custom AI     north-e  a monumental space-frame around a solid core
 *
 * Everything is built from instanced primitives so the whole world is a
 * handful of draw calls. Scroll progress (scrollState.world, 0..1) moves the
 * camera along a spline through the districts.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { scrollState } from "@/lib/scroll-state";

/* ----------------------------------------------------------------- palette */
const PAPER = new THREE.Color("#efece5");
const WHITE = new THREE.Color("#f8f7f3");
const STONE = new THREE.Color("#d9d5cb");
const INK = new THREE.Color("#1a1a18");
const COBALT = new THREE.Color("#2340ff");

/* ---------------------------------------------------------- deterministic */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* --------------------------------------------------------------- layout */
export const DISTRICTS = {
  agents: new THREE.Vector3(-34, 0, -16),
  automation: new THREE.Vector3(30, 0, -30),
  documents: new THREE.Vector3(-26, 0, -66),
  custom: new THREE.Vector3(22, 0, -92),
} as const;

const districtList = Object.values(DISTRICTS);

type Tower = { x: number; z: number; w: number; d: number; h: number; accent: boolean };

function buildCity(): Tower[] {
  const rand = mulberry32(11);
  const towers: Tower[] = [];
  const step = 6;
  for (let gx = -14; gx <= 14; gx++) {
    for (let gz = -22; gz <= 6; gz++) {
      const x = gx * step + (rand() - 0.5) * 1.2;
      const z = gz * step + (rand() - 0.5) * 1.2;
      // Avenues: keep two crossing boulevards and the camera corridor open.
      if (Math.abs(gx) === 0 || gz === -5 || gz === -11 || gz === -17) continue;
      // Clear plazas around districts.
      if (districtList.some((d) => Math.hypot(d.x - x, d.z - z) < 15)) continue;
      // Plaza at the origin for the opening view.
      if (Math.hypot(x, z - 4) < 12) continue;
      if (rand() < 0.18) continue;
      const distCentre = Math.hypot(x * 0.8, z + 40);
      const tall = Math.max(0, 1 - distCentre / 90);
      const h = 1.5 + rand() * 4 + tall * tall * (rand() * 22);
      // Keep the camera's flight corridor clear so it never passes through a tower.
      if (corridor().some((c) => Math.hypot(c.x - x, c.z - z) < 13 && c.y < h + 8)) continue;
      towers.push({
        x,
        z,
        w: 2.4 + rand() * 2,
        d: 2.4 + rand() * 2,
        h,
        accent: rand() < 0.035 && h > 8,
      });
    }
  }
  return towers;
}

/* Camera journey: positions and look targets, sampled by scroll progress. */
const camPath = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(6, 62, 58), // opening aerial
    new THREE.Vector3(-14, 30, 22), // descend west
    new THREE.Vector3(-24, 15, 12), // agents
    new THREE.Vector3(10, 22, 4), // cross the boulevard
    new THREE.Vector3(38, 17, -6), // automation
    new THREE.Vector3(8, 24, -38), // rise north
    new THREE.Vector3(-8, 19, -46), // documents
    new THREE.Vector3(34, 30, -50), // approach core
    new THREE.Vector3(52, 30, -56), // custom AI
    new THREE.Vector3(14, 80, 0), // final pull-back
  ],
  false,
  "catmullrom",
  0.35,
);
const lookPath = new THREE.CatmullRomCurve3(
  [
    new THREE.Vector3(0, 0, -34),
    new THREE.Vector3(-30, 3, -12),
    new THREE.Vector3(-34, 4, -16),
    new THREE.Vector3(22, 4, -26),
    new THREE.Vector3(30, 4, -30),
    new THREE.Vector3(-20, 3, -60),
    new THREE.Vector3(-26, 3, -66),
    new THREE.Vector3(22, 8, -88),
    new THREE.Vector3(22, 8, -92),
    new THREE.Vector3(0, 0, -46),
  ],
  false,
  "catmullrom",
  0.35,
);

let corridorPts: THREE.Vector3[] | null = null;
function corridor() {
  if (!corridorPts) corridorPts = camPath.getPoints(240);
  return corridorPts;
}

/** Scroll progress at which each chapter is framed (used by the page overlay too). */
export const CHAPTERS = [0, 0.22, 0.44, 0.66, 0.88, 1] as const;

/* -------------------------------------------------------------- materials */
const mats = {
  tower: new THREE.MeshStandardMaterial({ color: WHITE, roughness: 0.82, metalness: 0 }),
  accent: new THREE.MeshStandardMaterial({ color: COBALT, roughness: 0.35, metalness: 0.15 }),
  stone: new THREE.MeshStandardMaterial({ color: STONE, roughness: 0.9 }),
  ink: new THREE.MeshStandardMaterial({ color: INK, roughness: 0.6 }),
  cobaltGlow: new THREE.MeshBasicMaterial({ color: COBALT }),
  page: new THREE.MeshStandardMaterial({ color: WHITE, roughness: 0.7, side: THREE.DoubleSide }),
  scan: new THREE.MeshBasicMaterial({ color: COBALT, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false }),
  arc: new THREE.LineBasicMaterial({ color: COBALT, transparent: true, opacity: 0.45 }),
  ground: new THREE.MeshStandardMaterial({ color: new THREE.Color("#e7e3d9"), roughness: 1 }),
  edge: new THREE.LineBasicMaterial({ color: new THREE.Color("#8d887c"), transparent: true, opacity: 0.55 }),
};

const tmp = {
  m: new THREE.Matrix4(),
  p: new THREE.Vector3(),
  q: new THREE.Quaternion(),
  s: new THREE.Vector3(),
  e: new THREE.Euler(),
  up: new THREE.Vector3(0, 1, 0),
};

/* ================================================================== CITY */
/** Architect's-model outlines: every tower edge merged into one line set. */
let edgeCache: THREE.LineSegments | null = null;
function cityEdges(list: Tower[]) {
  if (edgeCache) return edgeCache;
  const box = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
  const src = box.attributes.position.array as Float32Array;
  const out = new Float32Array(src.length * list.length);
  let o = 0;
  for (const t of list) {
    for (let i = 0; i < src.length; i += 3) {
      out[o++] = t.x + src[i] * t.w;
      out[o++] = t.h / 2 + src[i + 1] * t.h;
      out[o++] = t.z + src[i + 2] * t.d;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(out, 3));
  edgeCache = new THREE.LineSegments(g, mats.edge);
  return edgeCache;
}

let towerCache: Tower[] | null = null;
function cityTowers() {
  if (!towerCache) towerCache = buildCity();
  return towerCache;
}

function City({ shadows }: { shadows: boolean }) {
  const plain = useRef<THREE.InstancedMesh>(null);
  const accent = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const list = cityTowers();
    let pi = 0;
    let ai = 0;
    for (const t of list) {
      tmp.p.set(t.x, t.h / 2, t.z);
      tmp.q.identity();
      tmp.s.set(t.w, t.h, t.d);
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      if (t.accent) accent.current?.setMatrixAt(ai++, tmp.m);
      else plain.current?.setMatrixAt(pi++, tmp.m);
    }
    if (plain.current) {
      plain.current.count = pi;
      plain.current.instanceMatrix.needsUpdate = true;
    }
    if (accent.current) {
      accent.current.count = ai;
      accent.current.instanceMatrix.needsUpdate = true;
    }
  }, []);

  const n = cityTowers().length;
  return (
    <>
      <primitive object={cityEdges(cityTowers())} />
      <instancedMesh ref={plain} args={[undefined, undefined, n]} material={mats.tower} castShadow={shadows} receiveShadow={shadows}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh ref={accent} args={[undefined, undefined, n]} material={mats.accent} castShadow={shadows}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
    </>
  );
}

/* ================================================================ GROUND */
function Ground({ shadows }: { shadows: boolean }) {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -40]} receiveShadow={shadows} material={mats.ground}>
        <planeGeometry args={[400, 400]} />
      </mesh>
      <gridHelper args={[240, 80, "#cfcabe", "#dedad1"]} position={[0, 0.02, -40]} />
      {/* District plazas: stone discs with a thin cobalt ring */}
      {districtList.map((d, i) => (
        <group key={i} position={[d.x, 0.03, d.z]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} material={mats.stone} receiveShadow={shadows}>
            <circleGeometry args={[12, 64]} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} material={mats.cobaltGlow}>
            <ringGeometry args={[11.6, 11.75, 96]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ================================================================ AGENTS */
const AGENT_COUNT = 14;
const agentRoutes = (() => {
  const rand = mulberry32(5);
  const c = DISTRICTS.agents;
  return Array.from({ length: AGENT_COUNT }, () => {
    const a0 = rand() * Math.PI * 2;
    const a1 = a0 + Math.PI * (0.5 + rand());
    const r0 = 4 + rand() * 6;
    const r1 = 4 + rand() * 6;
    const start = new THREE.Vector3(c.x + Math.cos(a0) * r0, 0.6, c.z + Math.sin(a0) * r0);
    const end = new THREE.Vector3(c.x + Math.cos(a1) * r1, 0.6, c.z + Math.sin(a1) * r1);
    const mid = start.clone().lerp(end, 0.5);
    mid.y = 5 + rand() * 6;
    return { curve: new THREE.QuadraticBezierCurve3(start, mid, end), speed: 0.12 + rand() * 0.1, offset: rand() };
  });
})();
const agentArcs = agentRoutes.map((r) => new THREE.Line(new THREE.BufferGeometry().setFromPoints(r.curve.getPoints(40)), mats.arc));

function Agents() {
  const bodies = useRef<THREE.InstancedMesh>(null);
  const c = DISTRICTS.agents;
  useFrame(({ clock }) => {
    const mesh = bodies.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    agentRoutes.forEach((r, i) => {
      const u = (r.offset + t * r.speed) % 1;
      const pingpong = u < 0.5 ? u * 2 : 2 - u * 2;
      const eased = pingpong * pingpong * (3 - 2 * pingpong);
      r.curve.getPoint(eased, tmp.p);
      tmp.q.identity();
      tmp.s.setScalar(1);
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      mesh.setMatrixAt(i, tmp.m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <group>
      {agentArcs.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
      <instancedMesh ref={bodies} args={[undefined, undefined, AGENT_COUNT]} material={mats.accent} castShadow>
        <capsuleGeometry args={[0.32, 0.5, 6, 12]} />
      </instancedMesh>
      {/* Coordinator pylon at the centre of the district */}
      <mesh position={[c.x, 4, c.z]} material={mats.ink} castShadow>
        <cylinderGeometry args={[0.5, 0.9, 8, 6]} />
      </mesh>
      <mesh position={[c.x, 8.6, c.z]} material={mats.cobaltGlow}>
        <octahedronGeometry args={[0.9, 0]} />
      </mesh>
    </group>
  );
}

/* ============================================================ AUTOMATION */
const railCurve = (() => {
  const c = DISTRICTS.automation;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = i % 2 ? 9 : 7;
    pts.push(new THREE.Vector3(c.x + Math.cos(a) * r * 1.3, 4 + (i % 3) * 0.8, c.z + Math.sin(a) * r));
  }
  return new THREE.CatmullRomCurve3(pts, true, "catmullrom", 0.5);
})();
const PACKETS = 26;
const PYLONS = 16;

function Automation({ shadows }: { shadows: boolean }) {
  const packets = useRef<THREE.InstancedMesh>(null);
  const pylons = useRef<THREE.InstancedMesh>(null);
  const c = DISTRICTS.automation;

  useLayoutEffect(() => {
    const mesh = pylons.current;
    if (!mesh) return;
    for (let i = 0; i < PYLONS; i++) {
      railCurve.getPointAt(i / PYLONS, tmp.p);
      const h = tmp.p.y;
      tmp.p.y = h / 2;
      tmp.q.identity();
      tmp.s.set(0.35, h, 0.35);
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      mesh.setMatrixAt(i, tmp.m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame(({ clock }) => {
    const mesh = packets.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    for (let i = 0; i < PACKETS; i++) {
      const u = (i / PACKETS + t * 0.035) % 1;
      railCurve.getPointAt(u, tmp.p);
      tmp.p.y += 0.45;
      railCurve.getTangentAt(u, tmp.s);
      tmp.q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), tmp.s.normalize());
      tmp.s.set(1.1, 0.5, 0.6);
      tmp.m.compose(tmp.p, tmp.q, tmp.s);
      mesh.setMatrixAt(i, tmp.m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh material={mats.stone} castShadow={shadows} receiveShadow={shadows}>
        <tubeGeometry args={[railCurve, 200, 0.22, 8, true]} />
      </mesh>
      <instancedMesh ref={pylons} args={[undefined, undefined, PYLONS]} material={mats.stone} castShadow={shadows}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <instancedMesh ref={packets} args={[undefined, undefined, PACKETS]} material={mats.accent} castShadow={shadows}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      {/* Stations: intake and output */}
      {[-1, 1].map((d) => (
        <mesh key={d} position={[c.x + d * 13, 2, c.z]} material={mats.tower} castShadow={shadows} receiveShadow={shadows}>
          <boxGeometry args={[4, 4, 6]} />
        </mesh>
      ))}
    </group>
  );
}

/* ============================================================= DOCUMENTS */
const STACKS = 5;
const PAGES = 18;

function Documents() {
  const pages = useRef<THREE.InstancedMesh>(null);
  const scan = useRef<THREE.Mesh>(null);
  const c = DISTRICTS.documents;
  useFrame(({ clock }) => {
    const mesh = pages.current;
    if (!mesh) return;
    const t = clock.elapsedTime;
    let i = 0;
    for (let s = 0; s < STACKS; s++) {
      const a = (s / STACKS) * Math.PI * 2 + 0.4;
      const bx = c.x + Math.cos(a) * 6.5;
      const bz = c.z + Math.sin(a) * 6.5;
      const fan = 0.5 + 0.5 * Math.sin(t * 0.6 + s * 1.3);
      for (let p = 0; p < PAGES; p++) {
        const k = p / (PAGES - 1);
        tmp.p.set(bx, 0.4 + p * (0.08 + fan * 0.32), bz);
        tmp.e.set(-0.08 * fan * k, a + fan * k * 0.9, 0.05 * fan * Math.sin(p));
        tmp.q.setFromEuler(tmp.e);
        tmp.s.set(2.1, 0.03, 2.9);
        tmp.m.compose(tmp.p, tmp.q, tmp.s);
        mesh.setMatrixAt(i++, tmp.m);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (scan.current) scan.current.position.y = 0.6 + ((t * 0.45) % 1) * 7;
  });
  return (
    <group>
      <instancedMesh ref={pages} args={[undefined, undefined, STACKS * PAGES]} material={mats.page} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <mesh ref={scan} position={[c.x, 1, c.z]} rotation={[-Math.PI / 2, 0, 0]} material={mats.scan}>
        <ringGeometry args={[3.5, 10, 64]} />
      </mesh>
      {/* Index spine: the structured record the pages become */}
      <mesh position={[c.x, 3, c.z]} material={mats.ink} castShadow>
        <boxGeometry args={[1.2, 6, 1.2]} />
      </mesh>
    </group>
  );
}

/* ============================================================= CUSTOM AI */
function CustomCore({ shadows }: { shadows: boolean }) {
  const beams = useRef<THREE.InstancedMesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const c = DISTRICTS.custom;
  const N = 4; // cells per side
  const size = 18;
  const cell = size / N;
  // Space-frame: all edges of an N×N×N lattice.
  const beamCount = 3 * N * (N + 1) * (N + 1);

  useLayoutEffect(() => {
    const mesh = beams.current;
    if (!mesh) return;
    let i = 0;
    const half = size / 2;
    for (let a = 0; a <= N; a++) {
      for (let b = 0; b <= N; b++) {
        for (let k = 0; k < N; k++) {
          const u = -half + a * cell;
          const v = -half + b * cell;
          const w = -half + (k + 0.5) * cell;
          // x-, y- and z-aligned beams
          const sets: [number, number, number, number, number, number][] = [
            [w, u + half, v, cell, 0.18, 0.18],
            [u, w + half, v, 0.18, cell, 0.18],
            [u, v + half, w, 0.18, 0.18, cell],
          ];
          for (const [x, y, z, sx, sy, sz] of sets) {
            tmp.p.set(c.x + x, y, c.z + z);
            tmp.q.identity();
            tmp.s.set(sx, sy, sz);
            tmp.m.compose(tmp.p, tmp.q, tmp.s);
            mesh.setMatrixAt(i++, tmp.m);
          }
        }
      }
    }
    mesh.count = i;
    mesh.instanceMatrix.needsUpdate = true;
  }, [N, cell, beamCount, c]);

  useFrame(({ clock }) => {
    if (core.current) core.current.rotation.y = clock.elapsedTime * 0.12;
  });

  return (
    <group>
      <instancedMesh ref={beams} args={[undefined, undefined, beamCount]} material={mats.tower} castShadow={shadows} receiveShadow={shadows}>
        <boxGeometry args={[1, 1, 1]} />
      </instancedMesh>
      <mesh ref={core} position={[c.x, size / 2, c.z]} material={mats.accent} castShadow={shadows}>
        <boxGeometry args={[cell * 1.6, cell * 1.6, cell * 1.6]} />
      </mesh>
    </group>
  );
}

/* ================================================================ CAMERA */
declare global {
  interface Window {
    /** QA hook: pin the journey to a fixed progress (used to render stills). */
    __vyronWorldT?: number;
  }
}

function Rig({ animate }: { animate: boolean }) {
  const { camera, size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const smooth = useRef(-1);
  const look = useRef(new THREE.Vector3());

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const target = typeof window.__vyronWorldT === "number" ? window.__vyronWorldT : scrollState.world;
    const cam = state.camera as THREE.PerspectiveCamera;
    if (smooth.current < 0 || !animate) smooth.current = target;
    else smooth.current += (target - smooth.current) * Math.min(1, delta * 3.2);
    const t = THREE.MathUtils.clamp(smooth.current, 0, 1);
    camPath.getPoint(t, tmp.p);
    lookPath.getPoint(t, look.current);
    // Portrait screens need to stand further back.
    const aspect = size.width / size.height;
    if (aspect < 1) {
      const back = (1 - aspect) * 22;
      tmp.s.subVectors(tmp.p, look.current).normalize().multiplyScalar(back);
      tmp.p.add(tmp.s);
    }
    // On wide screens the copy sits on the left, so frame each district to the right.
    if (aspect > 1.1) {
      tmp.s.subVectors(look.current, tmp.p).normalize().cross(tmp.up).normalize();
      const k = Math.min(14, (aspect - 1) * 16) * (1 - Math.abs(t - 0.5) * 0.4);
      tmp.p.addScaledVector(tmp.s, -k);
      look.current.addScaledVector(tmp.s, -k);
    }
    tmp.p.x += pointer.current.x * 1.2;
    tmp.p.y += -pointer.current.y * 0.6;
    cam.position.copy(tmp.p);
    cam.lookAt(look.current);
  });
  void camera;
  return null;
}

/* ================================================================= SCENE */
export default function WorldScene({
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
  const shadows = !compact;
  return (
    <Canvas
      shadows={shadows ? "soft" : false}
      dpr={[1, compact ? 1.4 : 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: false }}
      camera={{ position: [0, 46, 52], fov: 38, near: 0.5, far: 260 }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        scene.background = PAPER.clone();
        scene.fog = new THREE.Fog(PAPER.clone(), 70, 190);
        onReady?.();
      }}
      aria-hidden
    >
      <hemisphereLight args={["#ffffff", "#b9b2a2", 0.6]} />
      <directionalLight
        position={[40, 70, 30]}
        intensity={3.6}
        color="#fff4e6"
        castShadow={shadows}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-120}
        shadow-camera-right={120}
        shadow-camera-top={120}
        shadow-camera-bottom={-120}
        shadow-camera-near={10}
        shadow-camera-far={260}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />
      <directionalLight position={[-30, 20, -40]} intensity={0.35} color="#dfe4ff" />
      <Rig animate={animate} />
      <group position={[0, 0, 0]}>
        <Ground shadows={shadows} />
        <City shadows={shadows} />
        <Agents />
        <Automation shadows={shadows} />
        <Documents />
        <CustomCore shadows={shadows} />
      </group>
    </Canvas>
  );
}
