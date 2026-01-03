// Core types for the parking garage application

export interface ParkingSpot {
  id: string;
  position: {
    x: number;
    y: number;
    z: number; // z represents the floor level
  };
  rotation: number; // in degrees
  dimensions: {
    width: number;
    length: number;
  };
  type: 'standard' | 'handicap' | 'ev-charging' | 'compact';
  status: 'available' | 'occupied' | 'reserved';
  floorLevel: number;
}

export interface Lane {
  id: string;
  type: 'entrance' | 'exit' | 'bidirectional';
  position: {
    x: number;
    y: number;
    z: number;
  };
  width: number;
  length: number;
  direction: number; // angle in degrees
  floorLevel: number;
}

export interface Kiosk {
  id: string;
  type: 'entry' | 'exit' | 'payment' | 'staircase' | 'elevator';
  position: {
    x: number;
    y: number;
    z: number;
  };
  rotation: number;
  floorLevel: number;
}

export interface Floor {
  level: number;
  height: number; // height of this floor
  spots: ParkingSpot[];
  lanes: Lane[];
  kiosks: Kiosk[];
}

export interface ParkingGarage {
  _id?: string;
  name: string;
  type: 'open' | 'multi-story';
  floors: Floor[];
  dimensions: {
    width: number;
    length: number;
    totalHeight: number;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

export interface EditorState {
  selectedSpotId: string | null;
  selectedLaneId: string | null;
  selectedKioskId: string | null;
  currentFloor: number;
  mode: 'view' | 'add-spot' | 'add-lane' | 'add-kiosk' | 'edit' | 'delete';
  cameraPosition: [number, number, number];
}
