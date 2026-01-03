'use client';

import { useRef, useState } from 'react';
import * as THREE from 'three';
import { Mesh } from 'three';
import { ThreeEvent } from '@react-three/fiber';
import { useGarageStore } from '@/store/garageStore';
import { ParkingSpot } from '@/types';
import { Text } from '@react-three/drei';

interface ParkingSpotMeshProps {
  spot: ParkingSpot;
  controlsRef?: React.MutableRefObject<any>;
}

export default function ParkingSpotMesh({ spot, controlsRef }: ParkingSpotMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const { editorState, selectSpot, updateSpot } = useGarageStore();

  const isSelected = editorState.selectedSpotId === spot.id;

  // Color based on spot type and status
  const getColor = () => {
    if (isSelected) return '#f59e0b'; // orange for selected
    if (hovered) return '#60a5fa'; // light blue for hover
    
    switch (spot.status) {
      case 'available':
        return '#10b981'; // green
      case 'occupied':
        return '#ef4444'; // red
      case 'reserved':
        return '#f59e0b'; // orange
      default:
        return '#6b7280'; // gray
    }
  };

  // Handle drag movement
  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (isDragging && e.point) {
      e.stopPropagation();
      
      // Get garage dimensions (default 100x100, should ideally come from context)
      const garageWidth = 80; // From seeded garage
      const garageLength = 100;
      const halfWidth = garageWidth / 2;
      const halfLength = garageLength / 2;
      
      // Constrain position within bounds
      const constrainedX = Math.max(
        -halfWidth + spot.dimensions.width / 2,
        Math.min(halfWidth - spot.dimensions.width / 2, Math.round(e.point.x))
      );
      
      const constrainedZ = Math.max(
        -halfLength + spot.dimensions.length / 2,
        Math.min(halfLength - spot.dimensions.length / 2, Math.round(e.point.z))
      );
      
      // Update position while dragging
      updateSpot(spot.id, {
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
      selectSpot(spot.id);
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

  // Special markings for handicap and EV spots
  const showSpecialMarking = spot.type === 'handicap' || spot.type === 'ev-charging';

  return (
    <group
      position={[spot.position.x, 0.01, spot.position.z]}
      rotation={[0, (spot.rotation * Math.PI) / 180, 0]}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={(e) => {
        e.stopPropagation();
        if (!isDragging) {
          selectSpot(spot.id);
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
      {/* Main parking spot rectangle - flat plane */}
      <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[spot.dimensions.width, spot.dimensions.length]} />
        <meshBasicMaterial
          color={getColor()}
          transparent
          opacity={isDragging ? 0.6 : 0.9}
        />
      </mesh>

      {/* White border lines */}
      <line>
        <bufferGeometry attach="geometry">
          <bufferAttribute
            attach="attributes-position"
            count={5}
            array={new Float32Array([
              -spot.dimensions.width / 2, 0.02, -spot.dimensions.length / 2,
              spot.dimensions.width / 2, 0.02, -spot.dimensions.length / 2,
              spot.dimensions.width / 2, 0.02, spot.dimensions.length / 2,
              -spot.dimensions.width / 2, 0.02, spot.dimensions.length / 2,
              -spot.dimensions.width / 2, 0.02, -spot.dimensions.length / 2,
            ])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="white" linewidth={2} />
      </line>

      {/* Spot ID Label */}
      <Text
        position={[0, 0.03, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {spot.id}
      </Text>

      {/* Special marking for handicap spots */}
      {spot.type === 'handicap' && (
        <Text
          position={[0, 0.03, spot.dimensions.length / 3]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={1.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          ♿
        </Text>
      )}

      {/* Special marking for EV charging spots */}
      {spot.type === 'ev-charging' && (
        <Text
          position={[0, 0.03, spot.dimensions.length / 3]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={1.2}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          ⚡
        </Text>
      )}
    </group>
  );
}
