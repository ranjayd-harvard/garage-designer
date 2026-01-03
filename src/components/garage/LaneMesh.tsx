'use client';

import { useRef, useState } from 'react';
import { Mesh } from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { useGarageStore } from '@/store/garageStore';
import { Lane } from '@/types';
import { Text } from '@react-three/drei';

interface LaneMeshProps {
  lane: Lane;
  controlsRef?: React.MutableRefObject<any>;
}

export default function LaneMesh({ lane, controlsRef }: LaneMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const { editorState, selectLane, updateLane } = useGarageStore();

  const isSelected = editorState.selectedLaneId === lane.id;

  const getColor = () => {
    if (isSelected) return '#8b5cf6'; // purple for selected
    if (hovered) return '#a78bfa'; // light purple for hover
    
    switch (lane.type) {
      case 'entrance':
        return '#3b82f6'; // blue
      case 'exit':
        return '#ec4899'; // pink
      case 'bidirectional':
        return '#10b981'; // green
      default:
        return '#6b7280';
    }
  };

  // Handle drag movement
  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (isDragging && e.point) {
      e.stopPropagation();
      
      // Get garage dimensions  
      const garageWidth = 80;
      const garageLength = 100;
      const halfWidth = garageWidth / 2;
      const halfLength = garageLength / 2;
      
      // Constrain position within bounds (considering lane dimensions)
      const constrainedX = Math.max(
        -halfWidth + lane.width / 2,
        Math.min(halfWidth - lane.width / 2, Math.round(e.point.x))
      );
      
      const constrainedZ = Math.max(
        -halfLength + lane.length / 2,
        Math.min(halfLength - lane.length / 2, Math.round(e.point.z))
      );
      
      updateLane(lane.id, {
        position: {
          x: constrainedX,
          y: 0,
          z: constrainedZ
        }
      });
    }
  };

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    if (editorState.mode === 'view' || editorState.mode === 'edit') {
      e.stopPropagation();
      setIsDragging(true);
      selectLane(lane.id);
      // Disable orbit controls while dragging
      if (controlsRef?.current) {
        controlsRef.current.enabled = false;
      }
      (e as any).target?.setPointerCapture((e as any).pointerId);
    }
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setIsDragging(false);
    // Re-enable orbit controls after dragging
    if (controlsRef?.current) {
      controlsRef.current.enabled = true;
    }
    (e as any).target?.releasePointerCapture?.((e as any).pointerId);
  };

  // Arrow count based on lane length
  const arrowCount = Math.floor(lane.length / 3);

  return (
    <group
      position={[lane.position.x, 0.01, lane.position.z]}
      rotation={[0, (lane.direction * Math.PI) / 180, 0]}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={(e) => {
        e.stopPropagation();
        if (!isDragging) {
          selectLane(lane.id);
        }
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = isDragging ? 'grabbing' : 'grab';
      }}
      onPointerOut={() => {
        setHovered(false);
        if (!isDragging) {
          document.body.style.cursor = 'auto';
        }
      }}
    >
      {/* Main lane rectangle - flat plane */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[lane.width, lane.length]} />
        <meshBasicMaterial
          color={getColor()}
          transparent
          opacity={isDragging ? 0.4 : 0.7}
        />
      </mesh>

      {/* Center dividing line for bidirectional */}
      {lane.type === 'bidirectional' && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.2, lane.length]} />
          <meshBasicMaterial color="#fbbf24" />
        </mesh>
      )}

      {/* Directional Arrows - simplified for 2D */}
      {lane.type === 'entrance' && (
        <>
          {Array.from({ length: arrowCount }).map((_, i) => {
            const spacing = lane.length / (arrowCount + 1);
            const zPos = -lane.length / 2 + spacing * (i + 1);
            return (
              <group key={`arrow-${i}`} position={[0, 0.02, zPos]}>
                {/* Arrow - pointing forward */}
                <Text
                  rotation={[-Math.PI / 2, 0, 0]}
                  fontSize={1}
                  color="white"
                  anchorX="center"
                  anchorY="middle"
                >
                  ▼
                </Text>
              </group>
            );
          })}
        </>
      )}

      {lane.type === 'exit' && (
        <>
          {Array.from({ length: arrowCount }).map((_, i) => {
            const spacing = lane.length / (arrowCount + 1);
            const zPos = -lane.length / 2 + spacing * (i + 1);
            return (
              <group key={`arrow-${i}`} position={[0, 0.02, zPos]}>
                {/* Arrow - pointing backward */}
                <Text
                  rotation={[-Math.PI / 2, 0, 0]}
                  fontSize={1}
                  color="white"
                  anchorX="center"
                  anchorY="middle"
                >
                  ▲
                </Text>
              </group>
            );
          })}
        </>
      )}

      {lane.type === 'bidirectional' && (
        <>
          {/* Arrows going forward (right side) */}
          {Array.from({ length: Math.floor(arrowCount / 2) }).map((_, i) => {
            const spacing = lane.length / (arrowCount + 1);
            const zPos = -lane.length / 2 + spacing * (i * 2 + 1);
            return (
              <group key={`arrow-fwd-${i}`} position={[lane.width / 4, 0.02, zPos]}>
                <Text
                  rotation={[-Math.PI / 2, 0, 0]}
                  fontSize={0.7}
                  color="white"
                  anchorX="center"
                  anchorY="middle"
                >
                  ▼
                </Text>
              </group>
            );
          })}
          {/* Arrows going backward (left side) */}
          {Array.from({ length: Math.floor(arrowCount / 2) }).map((_, i) => {
            const spacing = lane.length / (arrowCount + 1);
            const zPos = -lane.length / 2 + spacing * (i * 2 + 2);
            return (
              <group key={`arrow-bwd-${i}`} position={[-lane.width / 4, 0.02, zPos]}>
                <Text
                  rotation={[-Math.PI / 2, 0, 0]}
                  fontSize={0.7}
                  color="white"
                  anchorX="center"
                  anchorY="middle"
                >
                  ▲
                </Text>
              </group>
            );
          })}
        </>
      )}

      {/* Lane type label */}
      <Text
        position={[0, 0.03, -lane.length / 2 + 1.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.6}
        color="white"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        {lane.type === 'entrance' && 'ENTRANCE'}
        {lane.type === 'exit' && 'EXIT'}
        {lane.type === 'bidirectional' && 'TWO-WAY'}
      </Text>
    </group>
  );
}
