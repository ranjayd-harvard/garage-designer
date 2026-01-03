'use client';

import { useRef } from 'react';
import { Mesh } from 'three';

interface FloorPlaneProps {
  width: number;
  length: number;
  level: number;
  height: number;
}

export default function FloorPlane({ width, length, level, height }: FloorPlaneProps) {
  const meshRef = useRef<Mesh>(null);

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
      // Completely disable all pointer events on the floor
      raycast={() => null}
    >
      <planeGeometry args={[width, length]} />
      <meshStandardMaterial
        color="#e5e7eb"
        roughness={0.8}
        metalness={0.2}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}
