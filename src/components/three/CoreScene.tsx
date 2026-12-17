"use client";

/**
 * THE VYRON CORE
 * A precision-engineered 3D object built from the VYRON mark:
 *  - a machined metal "V" with a live computational node (the logo, in 3D)
 *  - a faceted glass shell around it
 *  - three gyroscopic rings with machined tick segments
 *  - a geodesic metal lattice whose nodes glow and carry moving signals
 *  - metal struts tying the lattice to the shell, orbiting satellites, fine dust
 * Lit by a generated studio environment (no network fetch), finished with bloom on capable devices.
 * Mouse moves the object; scrolling the hero dollies the camera into it.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { scrollState } from "@/lib/scroll-state";

const BG = "#050608";
const easeOutExpo = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));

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

/** Geodesic lattice: unique vertices + unique edges of an icosphere. */
function buildLattice(radius: number, detail: number) {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.getAttribute("position");
  const verts: THREE.Vector3[] = [];
  const keyToIndex = new Map<string, number>();
  const idx: number[] = [];
  for (let i = 0; i < pos.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(pos, i);
    const key = `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`;
    let k = keyToIndex.get(key);
    if (k === undefined) {
      k = verts.length;
      verts.push(v);
      keyToIndex.set(key, k);
    }
    idx.push(k);
  }
  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  for (let i = 0; i < idx.length; i += 3) {
    for (const [a, b] of [
      [idx[i], idx[i + 1]],
      [idx[i + 1], idx[i + 2]],
      [idx[i + 2], idx[i]],
    ]) {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push([a, b]);
      }
    }
  }
  geo.dispose();
  const neighbours: number[][] = verts.map(() => []);
  edges.forEach(([a, b], e) => {
    neighbours[a].push(e);
    neighbours[b].push(e);
  });
  return { verts, edges, neighbours };
}

/** Place an instanced unit cylinder (height 1, along Y) between two points. */
function strutMatrix(a: THREE.Vector3, b: THREE.Vector3, radius: number, out: THREE.Matrix4) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  return out.compose(mid, q, new THREE.Vector3(radius, len, radius));
}

/** The VYRON mark (32×32 grid) as an extrudable shape, centred and y-up. */
function markShape() {
  const pts: [number, number][] = [
    [4.5, 6.5],
    [10.3, 6.5],
    [16, 19.4],
    [21.7, 6.5],
    [27.5, 6.5],
    [18.6, 26],
    [13.4, 26],
  ];
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => {
    const px = (x - 16) / 16;
    const py = -(y - 16) / 16;
    if (i === 0) s.moveTo(px, py);
    else s.lineTo(px, py);
  });
  s.closePath();
  return s;
}

function useStudioEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.85;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
      room.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
      });
    };
  }, [gl, scene]);
}

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, "rgba(57,123,255,0.55)");
  grad.addColorStop(0.35, "rgba(57,123,255,0.16)");
  grad.addColorStop(0.7, "rgba(83,215,242,0.04)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const PULSES = 26;
const LATTICE_R = 3.15;

function Core({ animate, compact }: { animate: boolean; compact: boolean }) {
  useStudioEnvironment();
  const { size, viewport, camera } = useThree();

  const root = useRef<THREE.Group>(null);
  const object = useRef<THREE.Group>(null);
  const markGroup = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Group>(null);
  const ringB = useRef<THREE.Group>(null);
  const ringC = useRef<THREE.Group>(null);
  const lattice = useRef<THREE.Group>(null);
  const sats = useRef<THREE.Group>(null);
  const dust = useRef<THREE.Points>(null);
  const nodeCore = useRef<THREE.Mesh>(null);
  const struts = useRef<THREE.InstancedMesh>(null);
  const spokes = useRef<THREE.InstancedMesh>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const pulses = useRef<THREE.InstancedMesh>(null);
  const ticksA = useRef<THREE.InstancedMesh>(null);
  const ticksB = useRef<THREE.InstancedMesh>(null);
  const ticksC = useRef<THREE.InstancedMesh>(null);
  const start = useRef<number | null>(null);
  const walker = useRef<{ edge: number; t: number; speed: number; dir: 1 | -1 }[] | null>(null);
  const rand = useRef(mulberry32(7));

  const { verts, edges, neighbours } = useMemo(() => buildLattice(LATTICE_R, 1), []);
  const markGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(markShape(), {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.035,
      bevelSegments: 4,
      curveSegments: 1,
    });
    g.center();
    return g;
  }, []);
  const glow = useMemo(() => glowTexture(), []);
  const shellGeo = useMemo(() => new THREE.IcosahedronGeometry(1.5, 0), []);
  const shellEdges = useMemo(() => new THREE.EdgesGeometry(shellGeo), [shellGeo]);

  const dustPositions = useMemo(() => {
    const r = mulberry32(11);
    const n = compact ? 260 : 700;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const rad = 3.6 + r() * 7;
      const th = r() * Math.PI * 2;
      const ph = Math.acos(2 * r() - 1);
      arr.set([rad * Math.sin(ph) * Math.cos(th), rad * Math.cos(ph) * 0.7, rad * Math.sin(ph) * Math.sin(th)], i * 3);
    }
    return arr;
  }, [compact]);

  const satellites = useMemo(() => {
    const r = mulberry32(3);
    return Array.from({ length: 7 }, (_, i) => ({
      radius: 3.7 + r() * 1.1,
      speed: 0.12 + r() * 0.18,
      phase: (i / 7) * Math.PI * 2,
      tilt: (r() - 0.5) * 1.2,
      size: 0.05 + r() * 0.05,
    }));
  }, []);

  // Static instance matrices: lattice struts, inner spokes, lattice nodes, ring ticks.
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    if (struts.current) {
      edges.forEach(([a, b], i) => struts.current!.setMatrixAt(i, strutMatrix(verts[a], verts[b], 0.008, m)));
      struts.current.instanceMatrix.needsUpdate = true;
    }
    if (spokes.current) {
      // The 12 original icosahedron vertices are the first 12 in detail-1 order? Not guaranteed: pick by
      // valence instead (vertices with 5 neighbours are the 12 pentagonal poles).
      const poles = neighbours.map((n, i) => [n.length, i] as const).filter(([n]) => n === 5).map(([, i]) => i);
      poles.forEach((p, i) => {
        const outer = verts[p];
        const inner = outer.clone().setLength(1.55);
        spokes.current!.setMatrixAt(i, strutMatrix(inner, outer.clone().setLength(LATTICE_R - 0.05), 0.009, m));
      });
      spokes.current.count = poles.length;
      spokes.current.instanceMatrix.needsUpdate = true;
    }
    if (nodes.current) {
      const color = new THREE.Color();
      verts.forEach((v, i) => {
        const pole = neighbours[i].length === 5;
        const s = pole ? 0.06 : 0.03;
        m.compose(v, new THREE.Quaternion(), new THREE.Vector3(s, s, s));
        nodes.current!.setMatrixAt(i, m);
        color.set(pole ? "#53D7F2" : "#397BFF").multiplyScalar(pole ? 1.6 : 1.25);
        nodes.current!.setColorAt(i, color);
      });
      nodes.current.instanceMatrix.needsUpdate = true;
      if (nodes.current.instanceColor) nodes.current.instanceColor.needsUpdate = true;
    }
    const placeTicks = (mesh: THREE.InstancedMesh | null, radius: number, count: number, major: number) => {
      if (!mesh) return;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2;
        const long = i % major === 0;
        const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), a);
        m.compose(
          new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0),
          q,
          new THREE.Vector3(long ? 0.16 : 0.07, long ? 0.018 : 0.012, long ? 0.05 : 0.03),
        );
        mesh.setMatrixAt(i, m);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
    placeTicks(ticksA.current, 1.98, 96, 8);
    placeTicks(ticksB.current, 2.38, 120, 10);
    placeTicks(ticksC.current, 2.74, 72, 6);
  }, [edges, verts, neighbours]);

  // Composition: desktop puts the object right of the headline, mobile above it.
  const wide = size.width / size.height > 1.05 && size.width >= 900;
  const offsetX = wide ? Math.min(viewport.width * 0.25, 3) : 0;
  const offsetY = wide ? 0.35 : viewport.height * 0.52;
  const baseScale = wide ? 0.66 : Math.min(0.5, viewport.width / 7.2);

  const tmp = useMemo(() => ({ m: new THREE.Matrix4(), v: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3() }), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = animate ? t : t - 10;
    const intro = easeOutExpo(Math.min(1, (t - start.current) / 2.8));
    const time = animate ? t : 4;
    const dt = animate ? Math.min(delta, 0.05) : 0;
    const p = animate ? scrollState.hero : 0;

    if (root.current) {
      root.current.position.x = THREE.MathUtils.lerp(root.current.position.x, offsetX * (1 - p * 0.9), 0.08);
      root.current.position.y = THREE.MathUtils.lerp(root.current.position.y, offsetY, 0.08);
      root.current.scale.setScalar(baseScale * (0.7 + 0.3 * intro));
    }
    if (object.current) {
      const px = animate ? state.pointer.x : 0;
      const py = animate ? state.pointer.y : 0;
      object.current.rotation.y = THREE.MathUtils.lerp(object.current.rotation.y, -0.35 + px * 0.5 + p * 1.4 + (1 - intro) * -1.2, 0.05);
      object.current.rotation.x = THREE.MathUtils.lerp(object.current.rotation.x, 0.12 - py * 0.3 + p * 0.3, 0.05);
    }
    if (markGroup.current) {
      markGroup.current.rotation.y = Math.sin(time * 0.4) * 0.35;
      markGroup.current.position.y = Math.sin(time * 0.8) * 0.04;
    }
    if (nodeCore.current) {
      const s = 1 + Math.sin(time * 2.2) * 0.12;
      nodeCore.current.scale.setScalar(s);
    }
    if (shell.current) {
      shell.current.rotation.y += dt * 0.12;
      shell.current.rotation.x += dt * 0.05;
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.35;
    if (ringB.current) {
      ringB.current.rotation.x += dt * 0.22;
      ringB.current.rotation.z -= dt * 0.08;
    }
    if (ringC.current) ringC.current.rotation.y += dt * 0.16;
    if (lattice.current) lattice.current.rotation.y -= dt * 0.035;
    if (dust.current) dust.current.rotation.y += dt * 0.01;
    if (sats.current) {
      sats.current.children.forEach((c, i) => {
        const s = satellites[i];
        const a = s.phase + time * s.speed;
        c.position.set(Math.cos(a) * s.radius, Math.sin(a * 1.3) * 0.6 + s.tilt, Math.sin(a) * s.radius);
        c.rotation.x = time * 0.7 + i;
        c.rotation.y = time * 0.5;
      });
    }

    // Signals travelling across the lattice.
    if (pulses.current) {
      if (!walker.current) {
        const r = rand.current;
        walker.current = Array.from({ length: PULSES }, () => ({
          edge: Math.floor(r() * edges.length),
          t: r(),
          speed: 0.35 + r() * 0.6,
          dir: 1 as const,
        }));
      }
      const r = rand.current;
      walker.current.forEach((w, i) => {
        w.t += dt * w.speed;
        if (w.t >= 1) {
          const [a, b] = edges[w.edge];
          const at = w.dir === 1 ? b : a;
          const options = neighbours[at].filter((e) => e !== w.edge);
          const next = options[Math.floor(r() * options.length)];
          w.edge = next;
          w.dir = edges[next][0] === at ? 1 : -1;
          w.t = 0;
        }
        const [a, b] = edges[w.edge];
        const from = w.dir === 1 ? verts[a] : verts[b];
        const to = w.dir === 1 ? verts[b] : verts[a];
        tmp.v.lerpVectors(from, to, w.t);
        const s = 0.035 * intro;
        tmp.s.set(s, s, s);
        tmp.m.compose(tmp.v, tmp.q, tmp.s);
        pulses.current!.setMatrixAt(i, tmp.m);
      });
      pulses.current.instanceMatrix.needsUpdate = true;
    }

    // Camera: slow drift + pointer parallax + scroll dolly into the core.
    const cam = camera as THREE.PerspectiveCamera;
    const px = animate ? state.pointer.x : 0;
    const py = animate ? state.pointer.y : 0;
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, Math.sin(time * 0.1) * 0.3 + px * 0.35, 0.04);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, Math.cos(time * 0.08) * 0.2 + py * 0.25 - p * 0.4, 0.04);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, 8.4 - p * 4.2, 0.1);
    if (root.current) cam.lookAt(root.current.position.x * 0.6, root.current.position.y * 0.6, 0);
  });

  const metal = (
    <meshPhysicalMaterial color="#c9ced8" metalness={1} roughness={0.24} clearcoat={0.6} clearcoatRoughness={0.2} />
  );

  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 8, 17]} />
      <ambientLight intensity={0.12} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-6, -2, -4]} intensity={1.6} color="#397BFF" />
      <pointLight position={[0, 0, 0]} intensity={6} distance={4.5} color="#53D7F2" />

      <group ref={root}>
        {/* Atmospheric halo behind the object */}
        <sprite scale={[11, 11, 1]} position={[0, 0, -3]}>
          <spriteMaterial map={glow} transparent depthWrite={false} opacity={0.9} />
        </sprite>

        <group ref={object}>
          {/* The mark: machined metal V + computational node */}
          <group ref={markGroup}>
            <mesh geometry={markGeo} scale={1.05}>
              <meshPhysicalMaterial color="#e6e9ef" metalness={1} roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} />
            </mesh>
            <mesh ref={nodeCore} position={[0, ((16 - 8.6) / 16) * 1.05, 0.22]}>
              <sphereGeometry args={[0.13, 32, 32]} />
              <meshBasicMaterial color={new THREE.Color("#53D7F2").multiplyScalar(4)} toneMapped={false} />
            </mesh>
          </group>

          {/* Faceted glass shell */}
          <group ref={shell}>
            <mesh geometry={shellGeo}>
              {compact ? (
                <meshPhysicalMaterial
                  color="#9fb6ff"
                  metalness={0}
                  roughness={0.05}
                  transparent
                  opacity={0.12}
                  envMapIntensity={1.4}
                  flatShading
                  depthWrite={false}
                />
              ) : (
                <meshPhysicalMaterial
                  color="#dfe8ff"
                  metalness={0}
                  roughness={0.06}
                  transmission={1}
                  thickness={0.9}
                  ior={1.42}
                  dispersion={0.4}
                  iridescence={0.25}
                  envMapIntensity={1.2}
                  flatShading
                  transparent
                />
              )}
            </mesh>
            <lineSegments geometry={shellEdges}>
              <lineBasicMaterial color="#c9ced8" transparent opacity={0.35} />
            </lineSegments>
          </group>

          {/* Gyroscopic machined rings */}
          <group ref={ringA}>
            <mesh>
              <torusGeometry args={[1.98, 0.018, 12, 160]} />
              {metal}
            </mesh>
            <instancedMesh ref={ticksA} args={[undefined, undefined, 96]}>
              <boxGeometry args={[1, 1, 1]} />
              {metal}
            </instancedMesh>
          </group>
          <group rotation={[Math.PI / 2.4, 0.3, 0]}>
            <group ref={ringB}>
              <mesh>
                <torusGeometry args={[2.38, 0.012, 10, 180]} />
                <meshStandardMaterial color="#397BFF" emissive="#397BFF" emissiveIntensity={1.4} toneMapped={false} />
              </mesh>
              <instancedMesh ref={ticksB} args={[undefined, undefined, 120]}>
                <boxGeometry args={[1, 1, 1]} />
                {metal}
              </instancedMesh>
            </group>
          </group>
          <group rotation={[1.05, 0.45, 0.5]}>
            <group ref={ringC}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[2.74, 0.016, 12, 200, Math.PI * 1.55]} />
                {metal}
              </mesh>
              <group rotation={[Math.PI / 2, 0, 0]}>
                <instancedMesh ref={ticksC} args={[undefined, undefined, 72]}>
                  <boxGeometry args={[1, 1, 1]} />
                  {metal}
                </instancedMesh>
              </group>
            </group>
          </group>

          {/* Geodesic lattice: metal struts, glowing nodes, travelling signals */}
          <group ref={lattice}>
            <instancedMesh ref={struts} args={[undefined, undefined, edges.length]}>
              <cylinderGeometry args={[1, 1, 1, 6, 1]} />
              <meshPhysicalMaterial color="#6f7785" metalness={1} roughness={0.35} transparent opacity={0.55} depthWrite={false} />
            </instancedMesh>
            <instancedMesh ref={spokes} args={[undefined, undefined, 12]}>
              <cylinderGeometry args={[1, 1, 1, 8, 1]} />
              {metal}
            </instancedMesh>
            <instancedMesh ref={nodes} args={[undefined, undefined, verts.length]}>
              <icosahedronGeometry args={[1, 1]} />
              <meshBasicMaterial toneMapped={false} />
            </instancedMesh>
            <instancedMesh ref={pulses} args={[undefined, undefined, PULSES]}>
              <sphereGeometry args={[1, 12, 12]} />
              <meshBasicMaterial color={new THREE.Color("#8fe8ff").multiplyScalar(2.2)} toneMapped={false} />
            </instancedMesh>
          </group>

          {/* Orbiting machined satellites */}
          <group ref={sats}>
            {satellites.map((s, i) => (
              <mesh key={i} scale={s.size}>
                <octahedronGeometry args={[1, 0]} />
                {metal}
              </mesh>
            ))}
          </group>
        </group>
      </group>

      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#c9ced8" size={0.022} sizeAttenuation transparent opacity={0.45} depthWrite={false} />
      </points>
    </>
  );
}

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
      dpr={[1, compact ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 8.4], fov: 38, near: 0.1, far: 60 }}
      gl={{ antialias: compact, alpha: false, powerPreference: "high-performance" }}
      frameloop={active && animate ? "always" : "demand"}
      onCreated={(state) => {
        state.gl.toneMapping = THREE.ACESFilmicToneMapping;
        state.gl.toneMappingExposure = 1.05;
        if (process.env.NODE_ENV !== "production") (window as unknown as { __r3f?: unknown }).__r3f = state;
        onReady?.();
      }}
      aria-hidden
    >
      <Core animate={animate} compact={compact} />
      {!compact && (
        <EffectComposer multisampling={4}>
          <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.85} luminanceSmoothing={0.2} radius={0.7} />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
