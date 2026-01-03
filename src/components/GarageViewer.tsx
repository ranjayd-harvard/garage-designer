'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useGarageStore } from '@/store/garageStore';
import ParkingSpotMesh from './garage/ParkingSpotMesh';
import LaneMesh from './garage/LaneMesh';
import KioskMesh from './garage/KioskMesh';
import { useRef } from 'react';

export default function GarageViewer() {
  const { garage, editorState } = useGarageStore();
  const controlsRef = useRef<any>(null);

  if (!garage) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white">
        <p className="text-gray-500">Loading garage...</p>
      </div>
    );
  }

  const currentFloor = garage.floors[editorState.currentFloor];

  return (
    <div className="w-full h-full bg-white">
      <Canvas
        orthographic
        camera={{
          position: [0, 100, 0],
          zoom: 10,
          up: [0, 1, 0],
          near: 0.1,
          far: 1000,
        }}
      >
        {/* Lighting - minimal for clean look */}
        <ambientLight intensity={1} />

        {/* Clean, even grid - single color */}
        <gridHelper 
          args={[garage.dimensions.width, garage.dimensions.width, '#e5e7eb', '#e5e7eb']} 
          position={[0, 0, 0]}
          raycast={() => null}
        />

        {/* Invisible drag plane at y=0 for accurate dragging */}
        <mesh
          position={[0, 0, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          visible={false}
        >
          <planeGeometry args={[garage.dimensions.width * 2, garage.dimensions.length * 2]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>

        {/* Render all parking spots on current floor */}
        {currentFloor?.spots?.map((spot) => (
          <ParkingSpotMesh key={spot.id} spot={spot} controlsRef={controlsRef} />
        ))}

        {/* Render all lanes on current floor */}
        {currentFloor?.lanes?.map((lane) => (
          <LaneMesh key={lane.id} lane={lane} controlsRef={controlsRef} />
        ))}

        {/* Render all kiosks on current floor */}
        {currentFloor?.kiosks?.map((kiosk) => (
          <KioskMesh key={kiosk.id} kiosk={kiosk} controlsRef={controlsRef} />
        ))}

        {/* Camera Controls - restricted to 2D movement */}
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableRotate={false}
          enableDamping
          dampingFactor={0.05}
          minZoom={3}
          maxZoom={50}
          minPolarAngle={0}
          maxPolarAngle={0}
          minAzimuthAngle={0}
          maxAzimuthAngle={0}
        />
      </Canvas>

      {/* Floor Indicator */}
      <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
        <p className="text-sm font-medium text-gray-700">
          Floor: {currentFloor?.level + 1} / {garage.floors.length}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Size: {garage.dimensions.width}m × {garage.dimensions.length}m
        </p>
      </div>

      {/* View Controls Help */}
      <div className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 text-xs">
        <p className="font-medium text-gray-700 mb-1">Controls:</p>
        <p className="text-gray-600">🖱️ Scroll = Zoom in/out</p>
        <p className="text-gray-600">🖱️ Right-click + Drag = Pan</p>
        <p className="text-gray-600">🖱️ Left-click + Drag = Move objects</p>
      </div>
    </div>
  );
}
