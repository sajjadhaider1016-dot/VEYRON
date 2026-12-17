"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ---------------------------------------------------------------------------
   Deterministic helpers
   --------------------------------------------------------------------------- */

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

type Graph = {
  positions: Float32Array;
  phases: Float32Array;
  sizes: Float32Array;
  edges: [number, number][];
  adjacency: number[][];
  linePositions: Float32Array;
  lineColors: Float32Array;
};

function buildGraph(outerCount: number, innerCount: number): Graph {
  const rand = mulberry32(7);
  const pts: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  const shell = (count: number, radius: number, jitter: number) => {
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const rr = radius + (rand() - 0.5) * jitter;
      pts.push(new THREE.Vector3(Math.cos(theta) * r * rr, y * rr, Math.sin(theta) * r * rr));
    }
  };
  shell(outerCount, 1.65, 0.28);
  shell(innerCount, 0.95, 0.18);

  const n = pts.length;
  const edges: [number, number][] = [];
  const seen = new Set<string>();
  const adjacency: number[][] = Array.from({ length: n }, () => []);
  for (let i = 0; i < n; i++) {
    const dists: { j: number; d: number }[] = [];
    for (let j = 0; j < n; j++) if (j !== i) dists.push({ j, d: pts[i].distanceToSquared(pts[j]) });
    dists.sort((a, b) => a.d - b.d);
    const k = i < outerCount ? 3 : 2;
    for (let m = 0; m < k; m++) {
      const j = dists[m].j;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (seen.has(key) || dists[m].d > 0.75) continue;
      seen.add(key);
      edges.push([i, j]);
      adjacency[i].push(j);
      adjacency[j].push(i);
    }
  }
  // Sparse long "radial" links from inner shell to outer shell.
  for (let i = outerCount; i < n; i += 4) {
    const j = Math.floor(rand() * outerCount);
    edges.push([i, j]);
    adjacency[i].push(j);
    adjacency[j].push(i);
  }

  const positions = new Float32Array(n * 3);
  const phases = new Float32Array(n);
  const sizes = new Float32Array(n);
  pts.forEach((p, i) => {
    positions.set([p.x, p.y, p.z], i * 3);
    phases[i] = rand() * Math.PI * 2;
    sizes[i] = i < outerCount ? 0.55 + rand() * 0.9 : 0.4 + rand() * 0.5;
  });

  const blue = new THREE.Color("#397BFF");
  const cyan = new THREE.Color("#53D7F2");
  const linePositions = new Float32Array(edges.length * 6);
  const lineColors = new Float32Array(edges.length * 6);
  const c = new THREE.Color();
  edges.forEach(([a, b], e) => {
    linePositions.set([pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z], e * 6);
    c.copy(blue).lerp(cyan, (pts[a].y + 1.8) / 3.6);
    lineColors.set([c.r, c.g, c.b], e * 6);
    c.copy(blue).lerp(cyan, (pts[b].y + 1.8) / 3.6);
    lineColors.set([c.r, c.g, c.b], e * 6 + 3);
  });

  return { positions, phases, sizes, edges, adjacency, linePositions, lineColors };
}

/* ---------------------------------------------------------------------------
   Shaders
   --------------------------------------------------------------------------- */

const nodeVertex = /* glsl */ `
  attribute float aPhase;
  attribute float aSize;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScale;
  varying float vTwinkle;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vTwinkle = 0.55 + 0.45 * sin(uTime * 1.3 + aPhase);
    gl_PointSize = aSize * uScale * uPixelRatio * (1.0 + 0.35 * vTwinkle) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const nodeFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vTwinkle;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = smoothstep(0.18, 0.0, d);
    float halo = smoothstep(0.5, 0.0, d) * 0.35;
    float a = (core + halo) * uOpacity * (0.5 + 0.5 * vTwinkle);
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor + core * 0.4, a);
  }
`;

const dustVertex = /* glsl */ `
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.15 + aPhase) * 0.15;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vAlpha = 0.35 + 0.35 * sin(uTime * 0.6 + aPhase * 3.0);
    gl_PointSize = 18.0 * uPixelRatio / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const dustFragment = /* glsl */ `
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vAlpha * uOpacity * 0.55;
    if (a < 0.01) discard;
    gl_FragColor = vec4(0.62, 0.75, 1.0, a);
  }
`;

const coreVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const coreFragment = /* glsl */ `
  uniform float uTime;
  uniform float uOpacity;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.2);
    float pulse = 0.85 + 0.15 * sin(uTime * 1.6);
    vec3 inner = vec3(0.13, 0.30, 0.85);
    vec3 rim = vec3(0.33, 0.84, 0.95);
    vec3 col = mix(inner * 0.55, rim, fres) * pulse;
    gl_FragColor = vec4(col, (0.08 + fres * 0.85) * uOpacity);
  }
`;

/* ---------------------------------------------------------------------------
   Scene
   --------------------------------------------------------------------------- */

const PULSES = 56;
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

function Core({ animate, compact }: { animate: boolean; compact: boolean }) {
  const graph = useMemo(() => buildGraph(compact ? 150 : 230, compact ? 40 : 64), [compact]);
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const dust = useRef<THREE.Points>(null);
  const start = useRef<number | null>(animate ? null : -10);
  const ico = useMemo(() => new THREE.IcosahedronGeometry(0.62, 1), []);
  const { size, viewport, gl } = useThree();
  const pixelRatio = gl.getPixelRatio();

  const nodeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uScale: { value: 46 },
      uColor: { value: new THREE.Color("#7FB0FF") },
      uOpacity: { value: 0 },
    }),
    [pixelRatio],
  );
  const pulseUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uScale: { value: 70 },
      uColor: { value: new THREE.Color("#53D7F2") },
      uOpacity: { value: 0 },
    }),
    [pixelRatio],
  );
  const dustUniforms = useMemo(
    () => ({ uTime: { value: 0 }, uPixelRatio: { value: pixelRatio }, uOpacity: { value: 0 } }),
    [pixelRatio],
  );
  const coreUniforms = useMemo(() => ({ uTime: { value: 0 }, uOpacity: { value: 0 } }), []);
  const nodeMat = useRef<THREE.ShaderMaterial>(null);
  const pulseMat = useRef<THREE.ShaderMaterial>(null);
  const dustMat = useRef<THREE.ShaderMaterial>(null);
  const coreMat = useRef<THREE.ShaderMaterial>(null);
  const lineMaterial = useRef<THREE.LineBasicMaterial>(null);
  const wireMaterial = useRef<THREE.LineBasicMaterial>(null);
  const ringMaterial = useRef<THREE.LineBasicMaterial>(null);

  // Signal pulses travelling along graph edges.
  const pulses = useMemo(() => {
    const rand = mulberry32(43);
    return {
      positions: new Float32Array(PULSES * 3),
      phases: new Float32Array(PULSES).map(() => rand() * 6.28),
      sizes: new Float32Array(PULSES).map(() => 0.7 + rand() * 0.6),
    };
  }, []);
  // Mutable walker state lives in a ref (mutated every frame, never during render).
  type Walker = { graph: Graph; rand: () => number; state: { a: number; b: number; t: number; speed: number }[] };
  const walker = useRef<Walker | null>(null);
  const pulseGeom = useRef<THREE.BufferGeometry>(null);
  const glowMat = useRef<THREE.ShaderMaterial>(null);
  const glow = useMemo(
    () => ({
      position: new Float32Array([0, 0, 0]),
      phase: new Float32Array([0]),
      size: new Float32Array([1]),
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uScale: { value: 520 },
        uColor: { value: new THREE.Color("#2F6BFF") },
        uOpacity: { value: 0 },
      },
    }),
    [pixelRatio],
  );

  const dustData = useMemo(() => {
    const rand = mulberry32(99);
    const count = compact ? 500 : 900;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 3 + rand() * 7;
      const th = rand() * Math.PI * 2;
      const ph = Math.acos(2 * rand() - 1);
      positions.set([r * Math.sin(ph) * Math.cos(th), r * Math.cos(ph) * 0.7, r * Math.sin(ph) * Math.sin(th)], i * 3);
      phases[i] = rand() * 6.28;
    }
    return { positions, phases };
  }, [compact]);

  const ringPoints = useMemo(() => {
    const make = (radius: number) => {
      const arr = new Float32Array(257 * 3);
      for (let i = 0; i <= 256; i++) {
        const a = (i / 256) * Math.PI * 2;
        arr.set([Math.cos(a) * radius, 0, Math.sin(a) * radius], i * 3);
      }
      return arr;
    };
    return [make(2.35), make(2.75)];
  }, []);

  // Desktop: shift the core right so the headline has room. Mobile: centred, slightly up.
  const wide = size.width / size.height > 1.05 && size.width >= 900;
  const offsetX = wide ? Math.min(viewport.width * 0.25, 3.1) : 0;
  const offsetY = wide ? 0.1 : 0.9;
  const baseScale = wide ? 0.86 : Math.min(0.95, viewport.width / 4.8);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (start.current === null) start.current = t;
    const intro = easeOutExpo(Math.min(1, (t - start.current) / 2.4));
    const time = animate ? t : 2.0;

    // Update uniforms through the live material instances.
    for (const m of [nodeMat.current, pulseMat.current, dustMat.current, coreMat.current, glowMat.current]) {
      if (!m) continue;
      m.uniforms.uTime.value = time;
      m.uniforms.uOpacity.value = intro;
    }
    if (lineMaterial.current) lineMaterial.current.opacity = 0.22 * intro;
    if (wireMaterial.current) wireMaterial.current.opacity = 0.28 * intro;
    if (ringMaterial.current) ringMaterial.current.opacity = 0.16 * intro;

    if (group.current) {
      const s = baseScale * (0.82 + 0.18 * intro);
      group.current.scale.setScalar(s);
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, offsetX, 0.08);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, offsetY, 0.08);
      if (animate) {
        const targetX = state.pointer.y * 0.25;
        const targetY = time * 0.06 + state.pointer.x * 0.45;
        group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.04);
        group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.04);
      }
    }
    if (inner.current && animate) {
      inner.current.rotation.y -= delta * 0.18;
      inner.current.rotation.z += delta * 0.07;
    }
    if (dust.current && animate) dust.current.rotation.y += delta * 0.012;

    if (animate) {
      state.camera.position.x = Math.sin(t * 0.12) * 0.25;
      state.camera.position.y = Math.cos(t * 0.1) * 0.15;
      state.camera.lookAt(0, 0, 0);
    }

    // Advance pulses along edges; at each node continue to a random neighbour.
    if (!walker.current || walker.current.graph !== graph) {
      const rand = mulberry32(42);
      walker.current = {
        graph,
        rand,
        state: Array.from({ length: PULSES }, () => {
          const [a, b] = graph.edges[Math.floor(rand() * graph.edges.length)];
          return { a, b, t: rand(), speed: 0.35 + rand() * 0.6 };
        }),
      };
    }
    const w = walker.current;
    const attr = pulseGeom.current?.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (!attr) return;
    const out = attr.array as Float32Array;
    const p = graph.positions;
    for (let i = 0; i < PULSES; i++) {
      const s = w.state[i];
      if (animate) s.t += delta * s.speed;
      if (s.t >= 1) {
        const next = graph.adjacency[s.b];
        const c = next.length ? next[Math.floor(w.rand() * next.length)] : s.a;
        s.a = s.b;
        s.b = c;
        s.t = 0;
      }
      const k = s.t;
      out[i * 3] = p[s.a * 3] + (p[s.b * 3] - p[s.a * 3]) * k;
      out[i * 3 + 1] = p[s.a * 3 + 1] + (p[s.b * 3 + 1] - p[s.a * 3 + 1]) * k;
      out[i * 3 + 2] = p[s.a * 3 + 2] + (p[s.b * 3 + 2] - p[s.a * 3 + 2]) * k;
    }
    attr.needsUpdate = true;
  });

  return (
    <>
      <points ref={dust}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustData.positions, 3]} />
          <bufferAttribute attach="attributes-aPhase" args={[dustData.phases, 1]} />
        </bufferGeometry>
        <shaderMaterial
          vertexShader={dustVertex}
          fragmentShader={dustFragment}
          ref={dustMat}
          uniforms={dustUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <group ref={group}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[graph.linePositions, 3]} />
            <bufferAttribute attach="attributes-color" args={[graph.lineColors, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            ref={lineMaterial}
            vertexColors
            transparent
            opacity={0}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[graph.positions, 3]} />
            <bufferAttribute attach="attributes-aPhase" args={[graph.phases, 1]} />
            <bufferAttribute attach="attributes-aSize" args={[graph.sizes, 1]} />
          </bufferGeometry>
          <shaderMaterial
            vertexShader={nodeVertex}
            fragmentShader={nodeFragment}
            ref={nodeMat}
            uniforms={nodeUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <points>
          <bufferGeometry ref={pulseGeom}>
            <bufferAttribute attach="attributes-position" args={[pulses.positions, 3]} usage={THREE.DynamicDrawUsage} />
            <bufferAttribute attach="attributes-aPhase" args={[pulses.phases, 1]} />
            <bufferAttribute attach="attributes-aSize" args={[pulses.sizes, 1]} />
          </bufferGeometry>
          <shaderMaterial
            vertexShader={nodeVertex}
            fragmentShader={nodeFragment}
            ref={pulseMat}
            uniforms={pulseUniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[glow.position, 3]} />
            <bufferAttribute attach="attributes-aPhase" args={[glow.phase, 1]} />
            <bufferAttribute attach="attributes-aSize" args={[glow.size, 1]} />
          </bufferGeometry>
          <shaderMaterial
            ref={glowMat}
            vertexShader={nodeVertex}
            fragmentShader={nodeFragment}
            uniforms={glow.uniforms}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <group ref={inner}>
          <mesh>
            <sphereGeometry args={[0.38, 48, 48]} />
            <shaderMaterial
              vertexShader={coreVertex}
              fragmentShader={coreFragment}
              ref={coreMat}
              uniforms={coreUniforms}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[ico]} />
            <lineBasicMaterial
              ref={wireMaterial}
              color="#53D7F2"
              transparent
              opacity={0}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </lineSegments>
        </group>

        {ringPoints.map((pts, i) => (
          <lineLoop key={i} rotation={[Math.PI / 2 + (i ? 0.42 : -0.28), i ? 0.3 : -0.2, 0]}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[pts, 3]} />
            </bufferGeometry>
            <lineBasicMaterial
              ref={i === 0 ? ringMaterial : undefined}
              color={i ? "#53D7F2" : "#397BFF"}
              transparent
              opacity={0.14}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </lineLoop>
        ))}
      </group>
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
      camera={{ position: [0, 0, 6.2], fov: 42, near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active && animate ? "always" : "demand"}
      onCreated={(state) => {
        if (process.env.NODE_ENV !== "production") (window as unknown as { __r3f?: unknown }).__r3f = state;
        onReady?.();
      }}
      aria-hidden
    >
      <Core animate={animate} compact={compact} />
    </Canvas>
  );
}
