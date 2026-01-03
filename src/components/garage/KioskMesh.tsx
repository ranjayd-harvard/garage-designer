'use client';

import { useRef, useState } from 'react';
import { Mesh } from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { useGarageStore } from '@/store/garageStore';
import { Text } from '@react-three/drei';

export interface Kiosk {
  id: string;
  type: 'entry' | 'exit' | 'payment';
  position: {
    x: number;
    y: number;
    z: number;
  };
  rotation: number;
  floorLevel: number;
}

interface KioskMeshProps {
  kiosk: Kiosk;
  controlsRef?: React.MutableRefObject<any>;
}

export default function KioskMesh({ kiosk, controlsRef }: KioskMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const { editorState, updateKiosk, selectKiosk } = useGarageStore();

  const isSelected = editorState.selectedKioskId === kiosk.id;

  const getColor = () => {
    if (isSelected) return '#f59e0b'; // orange for selected
    if (hovered) return '#fbbf24'; // yellow for hover
    
    switch (kiosk.type) {
      case 'entry':
        return '#3b82f6'; // blue
      case 'exit':
        return '#ef4444'; // red
      case 'payment':
        return '#10b981'; // green
      case 'staircase':
        return '#6366f1'; // indigo
      case 'elevator':
        return '#06b6d4'; // cyan
      default:
        return '#6b7280';
    }
  };

  const getIcon = () => {
    switch (kiosk.type) {
      case 'entry':
        return '🎫';
      case 'exit':
        return '✓';
      case 'payment':
        return '$';
      case 'staircase':
        return '🪜';
      case 'elevator':
        return '🛗';
      default:
        return '?';
    }
  };

  const getLabel = () => {
    switch (kiosk.type) {
      case 'entry':
        return 'ENTRY';
      case 'exit':
        return 'EXIT';
      case 'payment':
        return 'PAYMENT';
      case 'staircase':
        return 'STAIRS';
      case 'elevator':
        return 'ELEVATOR';
      default:
        return kiosk.type.toUpperCase();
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
      const kioskSize = 2; // Approximate kiosk footprint
      
      // Constrain position within bounds
      const constrainedX = Math.max(
        -halfWidth + kioskSize / 2,
        Math.min(halfWidth - kioskSize / 2, Math.round(e.point.x))
      );
      
      const constrainedZ = Math.max(
        -halfLength + kioskSize / 2,
        Math.min(halfLength - kioskSize / 2, Math.round(e.point.z))
      );
      
      updateKiosk(kiosk.id, {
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
      selectKiosk(kiosk.id);
      if (controlsRef?.current) {
        controlsRef.current.enabled = false;
      }
      (e as any).target?.setPointerCapture((e as any).pointerId);
    }
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setIsDragging(false);
    if (controlsRef?.current) {
      controlsRef.current.enabled = true;
    }
    (e as any).target?.releasePointerCapture?.((e as any).pointerId);
  };

  return (
    <group
      position={[kiosk.position.x, 0.02, kiosk.position.z]}
      rotation={[0, (kiosk.rotation * Math.PI) / 180, 0]}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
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
      {/* Kiosk base - flat circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.8, 32]} />
        <meshBasicMaterial
          color={getColor()}
          transparent
          opacity={isDragging ? 0.6 : 0.9}
        />
      </mesh>

      {/* Icon */}
      <Text
        position={[0, 0.03, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={1}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {getIcon()}
      </Text>

      {/* Kiosk label */}
      <Text
        position={[0, 0.03, 1.2]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.4}
        color={getColor()}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        {getLabel()}
      </Text>

      {/* Border circle */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.75, 0.85, 32]} />
        <meshBasicMaterial color="white" />
      </mesh>
    </group>
  );
}
