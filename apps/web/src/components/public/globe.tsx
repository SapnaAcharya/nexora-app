"use client";
import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Group } from "three";

// Points spread evenly over a sphere (Fibonacci lattice).
const positions = new Float32Array(
  Array.from({ length: 900 }, (_, i) => {
    const y = 1 - (i / 899) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(a) * r * 2.2, y * 2.2, Math.sin(a) * r * 2.2];
  }).flat(),
);

function Sphere({ spin }: { spin: boolean }) {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (spin && group.current) group.current.rotation.y += delta * 0.12;
  });
  return (
    <group ref={group} rotation={[0.3, 0, 0]}>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial color="#93c5fd" size={0.035} />
      </points>
      <mesh><icosahedronGeometry args={[1.5, 1]} /><meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.25} /></mesh>
    </group>
  );
}

export default function Globe() {
  const [spin] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 48 }} dpr={[1, 1.5]} frameloop={spin ? "always" : "demand"} aria-hidden>
      <Sphere spin={spin} />
    </Canvas>
  );
}
