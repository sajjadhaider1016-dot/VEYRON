"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

/**
 * "The Laminated V" — the VYRON mark, sliced into parallel architectural
 * layers. A graphite face plate leads, glass laminations trail behind it, and
 * one signal-blue core layer carries a slow pulse through the stack.
 * Pointer moves tilt the sculpture; scrolling out of the hero separates the
 * layers like an exploded engineering drawing.
 */

export type SceneQuality = "high" | "low";

// Mark geometry from the 32-unit SVG (src/components/brand/Logo.tsx), centred and scaled.
const toVec = ([x, y]: [number, number]) => new THREE.Vector2((x - 16) / 10, -(y - 16) / 10);
const LEFT_BLADE: [number, number][] = [
  [2.5, 5],
  [9.1, 5],
  [16.5, 25.2],
  [14.8, 29.5],
];
const RIGHT_BLADE: [number, number][] = [
  [23, 3],
  [29.6, 3],
  [20.3, 27.6],
  [17, 18.7],
];

function bladeGeometry(points: [number, number][], depth: number) {
  const shape = new THREE.Shape(points.map(toVec));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 1,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

const LAYERS = 9;
const CORE_INDEX = 3;
const SPACING = 0.16;

type Pointer = MutableRefObject<{ x: number; y: number }>;
type Progress = MutableRefObject<number>;

function Sculpture({ pointer, progress, animate }: { pointer: Pointer; progress: Progress; animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const layers = useRef<(THREE.Group | null)[]>([]);
  const coreMat = useRef<THREE.MeshStandardMaterial>(null);

  const geos = useMemo(
    () => ({
      left: bladeGeometry(LEFT_BLADE, 0.05),
      right: bladeGeometry(RIGHT_BLADE, 0.05),
      leftThick: bladeGeometry(LEFT_BLADE, 0.16),
      rightThick: bladeGeometry(RIGHT_BLADE, 0.16),
    }),
    [],
  );

  const materials = useMemo(() => {
    // Vertical tonal gradient for the face plate. Extruded caps use shape
    // coordinates as UVs, so the texture is mapped across the mark's height.
    const canvas = document.createElement("canvas");
    canvas.width = 4;
    canvas.height = 256;
    const ctx = canvas.getContext("2d")!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.55, "#b9c3dc");
    grad.addColorStop(1, "#4b5672");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 4, 256);
    const tonal = new THREE.CanvasTexture(canvas);
    tonal.colorSpace = THREE.SRGBColorSpace;
    tonal.repeat.set(1 / 2.8, 1 / 2.8);
    tonal.offset.set(0.5, 0.5);
    tonal.wrapS = tonal.wrapT = THREE.ClampToEdgeWrapping;
    // Face plate: satin ceramic on the grounded blade, signal-blue anodised metal on the rising blade.
    const face = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      map: tonal,
      metalness: 0.15,
      roughness: 0.42,
      clearcoat: 0.5,
      clearcoatRoughness: 0.3,
    });
    const faceAccent = new THREE.MeshPhysicalMaterial({
      color: "#4a6cff",
      map: tonal,
      metalness: 0.75,
      roughness: 0.28,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    });
    const glass = Array.from({ length: LAYERS }, (_, i) => {
      const t = i / (LAYERS - 1);
      return new THREE.MeshPhysicalMaterial({
        color: new THREE.Color().lerpColors(new THREE.Color("#7f9bff"), new THREE.Color("#8b5cf6"), t),
        metalness: 0,
        roughness: 0.08,
        transparent: true,
        opacity: 0.2 - t * 0.15,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        depthWrite: false,
      });
    });
    return { face, faceAccent, glass };
  }, []);

  const smoothed = useRef({ x: 0, y: 0, p: 0 });

  useFrame((state, delta) => {
    const s = smoothed.current;
    const k = Math.min(1, delta * 3);
    s.x += (pointer.current.x - s.x) * k;
    s.y += (pointer.current.y - s.y) * k;
    s.p += (progress.current - s.p) * Math.min(1, delta * 5);
    const t = state.clock.elapsedTime;

    if (group.current) {
      const idle = animate ? Math.sin(t * 0.25) * 0.06 : 0;
      group.current.rotation.y = -0.42 + s.x * 0.28 + idle;
      group.current.rotation.x = 0.06 - s.y * 0.16;
      group.current.position.y = (animate ? Math.sin(t * 0.5) * 0.03 : 0) + s.p * 0.35;
    }
    // Exploded view on scroll + a very small breathing of the stack.
    const breath = animate ? (Math.sin(t * 0.6) + 1) * 0.008 : 0;
    layers.current.forEach((layer, i) => {
      if (!layer) return;
      layer.position.z = -i * (SPACING + breath + s.p * 0.22);
    });
    // Signal pulse travelling through the core layer.
    if (coreMat.current) {
      const pulse = animate ? Math.pow((Math.sin(t * 0.9) + 1) / 2, 3) : 0.4;
      coreMat.current.emissiveIntensity = 1.4 + pulse * 2.2;
    }
  });

  return (
    <group ref={group} position={[0.1, -0.02, 0]} scale={0.74}>
      {Array.from({ length: LAYERS }, (_, i) => {
        const isFace = i === 0;
        const isCore = i === CORE_INDEX;
        return (
          <group
            key={i}
            ref={(el) => {
              layers.current[i] = el;
            }}
            position={[0, 0, -i * SPACING]}
          >
            {isFace ? (
              <>
                <mesh geometry={geos.leftThick} material={materials.face} />
                <mesh geometry={geos.rightThick} material={materials.faceAccent} />
              </>
            ) : isCore ? (
              <>
                <mesh geometry={geos.left}>
                  <meshStandardMaterial ref={coreMat} color="#0b1020" emissive="#527bff" emissiveIntensity={2} toneMapped={false} />
                </mesh>
                <mesh geometry={geos.right}>
                  <meshStandardMaterial color="#0b1020" emissive="#7f9bff" emissiveIntensity={2.4} toneMapped={false} />
                </mesh>
              </>
            ) : (
              <>
                <mesh geometry={geos.left} material={materials.glass[i]} />
                <mesh geometry={geos.right} material={materials.glass[i]} />
              </>
            )}
          </group>
        );
      })}
    </group>
  );
}

function Particles({ count, animate }: { count: number; animate: boolean }) {
  const points = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    // Deterministic pseudo-random so server and client agree and renders are repeatable.
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rnd() - 0.5) * 7;
      pos[i * 3 + 1] = (rnd() - 0.5) * 4.5;
      pos[i * 3 + 2] = (rnd() - 0.7) * 4;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [count]);

  useFrame((state) => {
    if (!points.current || !animate) return;
    points.current.rotation.y = state.clock.elapsedTime * 0.012;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial size={0.012} sizeAttenuation color="#a9bbff" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/** Responsive framing: pull the camera back on narrow canvases so the V always fits. */
function Rig() {
  const { camera, size } = useThree();
  useMemo(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.set(0, 0.05, aspect < 0.9 ? 6.6 : aspect < 1.3 ? 5.8 : 5.2);
    cam.lookAt(0, 0, -0.6);
    cam.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  return null;
}

export default function HeroScene({
  quality,
  animate,
  pointer,
  progress,
  onReady,
  active,
}: {
  quality: SceneQuality;
  animate: boolean;
  pointer: Pointer;
  progress: Progress;
  onReady: () => void;
  active: boolean;
}) {
  return (
    <Canvas
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      frameloop={!active ? "never" : animate ? "always" : "demand"}
      camera={{ fov: 32, near: 0.1, far: 40, position: [0, 0.1, 5] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        onReady();
      }}
      aria-hidden="true"
    >
      <Rig />
      <fog attach="fog" args={["#070a12", 6, 12]} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[3, 4, 5]} intensity={0.35} color="#dfe6ff" />
      {/* Close key light: its falloff grades the flat faces from bright top-right to shadowed base. */}
      <pointLight position={[1.6, 1.9, 2.2]} intensity={9} color="#f1f4ff" distance={6} decay={2} />
      <pointLight position={[-3, 1.5, 2.5]} intensity={6} color="#527bff" distance={9} />
      <pointLight position={[2.5, -1.5, -2.5]} intensity={10} color="#8b5cf6" distance={9} />

      <Environment resolution={quality === "high" ? 256 : 128} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 4, 2]} scale={[8, 1.2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} color="#527bff" position={[-5, 0.5, 0]} scale={[1, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2.2} color="#8b5cf6" position={[5, -0.5, -2]} scale={[1, 5, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={1.2} color="#a9bbff" position={[0, 0, -6]} scale={3} />
        {/* Soft key light in front: gives the metal face plate its graded highlight. */}
        <Lightformer form="rect" intensity={1.6} color="#e8edff" position={[2.5, 1.5, 6]} scale={[5, 3, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#527bff" position={[-3, -2, 5]} scale={[4, 2, 1]} />
      </Environment>

      <Sculpture pointer={pointer} progress={progress} animate={animate} />
      <Particles count={quality === "high" ? 320 : 140} animate={animate} />
    </Canvas>
  );
}
