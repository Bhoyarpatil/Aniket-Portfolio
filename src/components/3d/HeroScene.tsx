"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group, Mesh } from "three";

function MaroonTorusKnot() {
  const knotRef = useRef<Mesh>(null);
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.22;
      knotRef.current.rotation.y += delta * 0.34;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main dark maroon torus knot */}
      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={knotRef} castShadow receiveShadow>
          <torusKnotGeometry args={[1.05, 0.34, 160, 28]} />
          <meshStandardMaterial
            color="#5E1624"
            roughness={0.28}
            metalness={0.45}
          />
        </mesh>
      </Float>

      {/* Small floating spheres */}
      <Float speed={2.2} floatIntensity={0.9}>
        <mesh position={[-2.0, 1.15, -0.5]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color="#D4500A" roughness={0.3} metalness={0.2} />
        </mesh>
      </Float>

      <Float speed={1.9} floatIntensity={0.8}>
        <mesh position={[2.1, -1.0, 0.3]}>
          <sphereGeometry args={[0.16, 24, 24]} />
          <meshStandardMaterial color="#111111" roughness={0.35} metalness={0.3} />
        </mesh>
      </Float>

      <Float speed={2.4} floatIntensity={0.7}>
        <mesh position={[1.6, 1.45, -0.8]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshStandardMaterial color="#8C8070" roughness={0.4} metalness={0.2} />
        </mesh>
      </Float>

      {/* Wireframe accent shapes */}
      <Float speed={1.7} rotationIntensity={0.8} floatIntensity={0.7}>
        <mesh position={[2.05, 0.85, 0.6]}>
          <icosahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color="#D4500A" wireframe />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={0.9} floatIntensity={0.6}>
        <mesh position={[-1.85, -1.1, 0.7]}>
          <octahedronGeometry args={[0.28, 0]} />
          <meshStandardMaterial color="#5E1624" wireframe />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      className="w-full h-full"
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 5, 5]} intensity={1.6} color="#FFF8F0" />
      <directionalLight
        position={[-4, -3, -2]}
        intensity={0.7}
        color="#D4500A"
      />
      <pointLight position={[0, 3, 2]} intensity={0.8} color="#FFE4D6" />
      <MaroonTorusKnot />
    </Canvas>
  );
}
