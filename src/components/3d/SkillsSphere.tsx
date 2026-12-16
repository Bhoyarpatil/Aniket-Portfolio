"use client";

import { Html, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import { Vector3 } from "three";
import type { Group, Mesh } from "three";
import { resumeData } from "@/data/resume";

const KEY_SKILLS = new Set(["React.js", "Node.js", "MongoDB", "Express.js"]);
const GLOBE_RADIUS = 1.18;
const WORD_RADIUS = 1.56;
const ORBIT_RADIUS = 1.48;
const ORBIT_TILT_RAD = (23 * Math.PI) / 180;

interface SkillLabelProps {
  word: string;
  localPosition: Vector3;
  onHoverChange: (hovered: boolean) => void;
}

function SkillLabel({
  word,
  localPosition,
  onHoverChange,
}: SkillLabelProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();
  const worldPos = useMemo(() => new Vector3(), []);
  const camDir = useMemo(() => new Vector3(), []);
  const isKey = KEY_SKILLS.has(word);

  useFrame(() => {
    const el = wrapperRef.current;
    if (!el) return;

    // Project word position onto camera view direction to compute front/back depth
    worldPos.copy(localPosition);
    camDir.copy(camera.position).normalize();
    const depthProjection = worldPos.dot(camDir);
    const normalized = Math.max(
      0,
      Math.min(1, (depthProjection + WORD_RADIUS) / (2 * WORD_RADIUS))
    );

    const opacity = 0.25 + 0.75 * Math.pow(normalized, 1.35);
    el.style.opacity = opacity.toFixed(3);
    el.style.zIndex = String(Math.round(normalized * 100));
    el.style.pointerEvents = depthProjection < -0.15 ? "none" : "auto";
  });

  return (
    <Html
      position={localPosition}
      center
      distanceFactor={5.2}
      style={{ pointerEvents: "none" }}
    >
      <div
        ref={wrapperRef}
        onMouseEnter={() => {
          setHovered(true);
          onHoverChange(true);
        }}
        onMouseLeave={() => {
          setHovered(false);
          onHoverChange(false);
        }}
        onTouchStart={() => {
          setHovered(true);
          onHoverChange(true);
        }}
        onTouchEnd={() => {
          setHovered(false);
          onHoverChange(false);
        }}
        className={`select-none whitespace-nowrap font-mono font-medium px-2 py-0.5 rounded-full transition-transform duration-200 cursor-pointer ${
          hovered ? "scale-110 !text-terracotta bg-white/90 shadow-sm" : ""
        } ${
          isKey ? "text-terracotta font-semibold" : "text-ink"
        } text-[11px] sm:text-[13px]`}
      >
        {word}
      </div>
    </Html>
  );
}

function OrbitRingWithDot() {
  const dotRef = useRef<Mesh>(null);
  const haloRef = useRef<Mesh>(null);
  const angleRef = useRef(0);

  useFrame((_, delta) => {
    angleRef.current += delta * 0.85;
    const x = Math.cos(angleRef.current) * ORBIT_RADIUS;
    const z = Math.sin(angleRef.current) * ORBIT_RADIUS;
    if (dotRef.current) {
      dotRef.current.position.set(x, 0, z);
    }
    if (haloRef.current) {
      haloRef.current.position.set(x, 0, z);
    }
  });

  return (
    <group rotation={[ORBIT_TILT_RAD, 0.25, 0.18]}>
      {/* Thin tilted orbit ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[ORBIT_RADIUS, 0.007, 12, 96]} />
        <meshBasicMaterial color="#D4500A" transparent opacity={0.28} />
      </mesh>

      {/* Traveling glowing dot */}
      <mesh ref={dotRef} position={[ORBIT_RADIUS, 0, 0]}>
        <sphereGeometry args={[0.04, 16, 16]} />
        <meshBasicMaterial color="#D4500A" />
      </mesh>
      <mesh ref={haloRef} position={[ORBIT_RADIUS, 0, 0]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshBasicMaterial color="#D4500A" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function GlobeWithSkills({
  onHoverChange,
}: {
  onHoverChange: (hovered: boolean) => void;
}) {
  const groupRef = useRef<Group>(null);
  const words = resumeData.skills.cloudSkills;

  const positions = useMemo(() => {
    const count = words.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return words.map((_, idx) => {
      const y = 1 - (idx / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * idx;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      return new Vector3(x * WORD_RADIUS, y * WORD_RADIUS, z * WORD_RADIUS);
    });
  }, [words]);

  return (
    <group ref={groupRef}>
      {/* Faint inner cream/peach sphere fill */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS - 0.02, 32, 32]} />
        <meshBasicMaterial color="#FAF3EA" transparent opacity={0.78} />
      </mesh>

      {/* Visible wireframe latitude/longitude globe */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, 20, 14]} />
        <meshBasicMaterial
          color="#D4500A"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Tilted orbit ring + traveling dot */}
      <OrbitRingWithDot />

      {/* Evenly distributed skill labels */}
      {words.map((word, idx) => (
        <SkillLabel
          key={word}
          word={word}
          localPosition={positions[idx]}
          onHoverChange={onHoverChange}
        />
      ))}
    </group>
  );
}

export default function SkillsSphere() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full cursor-grab active:cursor-grabbing"
    >
      <ambientLight intensity={1} />
      <GlobeWithSkills onHoverChange={setIsPaused} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.65}
        autoRotate={!isPaused}
        autoRotateSpeed={0.9}
      />
    </Canvas>
  );
}
