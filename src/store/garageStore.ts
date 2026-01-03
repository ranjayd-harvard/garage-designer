import { create } from 'zustand';
import { ParkingGarage, ParkingSpot, Lane, Kiosk, Floor, EditorState } from '@/types';

// Helper function to generate unique labels
const generateSpotLabel = (existingSpots: ParkingSpot[]): string => {
  const numbers = existingSpots
    .map(s => parseInt(s.id.replace('S-', '')))
    .filter(n => !isNaN(n));
  const maxNum = numbers.length > 0 ? Math.max(...numbers) : 0;
  return `S-${String(maxNum + 1).padStart(3, '0')}`;
};

const generateLaneLabel = (existingLanes: Lane[]): string => {
  const numbers = existingLanes
    .map(l => parseInt(l.id.replace('L-', '')))
    .filter(n => !isNaN(n));
  const maxNum = numbers.length > 0 ? Math.max(...numbers) : 0;
  return `L-${String(maxNum + 1).padStart(3, '0')}`;
};

const generateKioskLabel = (existingKiosks: Kiosk[], type: string): string => {
  let prefix = 'K-';
  if (type === 'staircase') prefix = 'ST-';
  else if (type === 'elevator') prefix = 'EL-';
  else if (type === 'camera') prefix = 'C-';
  else if (type === 'speed-bump') prefix = 'SB-';
  
  const numbers = existingKiosks
    .filter(k => k.id.startsWith(prefix))
    .map(k => parseInt(k.id.replace(prefix, '')))
    .filter(n => !isNaN(n));
  const maxNum = numbers.length > 0 ? Math.max(...numbers) : 0;
  return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
};

interface GarageStore {
  garage: ParkingGarage | null;
  editorState: EditorState;
  
  // Garage actions
  setGarage: (garage: ParkingGarage) => void;
  updateGarage: (updates: Partial<ParkingGarage>) => void;
  
  // Floor actions
  addFloor: () => void;
  removeFloor: (level: number) => void;
  
  // Spot actions
  addSpot: (spot: ParkingSpot) => void;
  updateSpot: (spotId: string, updates: Partial<ParkingSpot>) => void;
  deleteSpot: (spotId: string) => void;
  
  // Lane actions
  addLane: (lane: Lane) => void;
  updateLane: (laneId: string, updates: Partial<Lane>) => void;
  deleteLane: (laneId: string) => void;
  
  // Kiosk actions
  addKiosk: (kiosk: Kiosk) => void;
  updateKiosk: (kioskId: string, updates: Partial<Kiosk>) => void;
  deleteKiosk: (kioskId: string) => void;
  
  // Editor actions
  setMode: (mode: EditorState['mode']) => void;
  setCurrentFloor: (floor: number) => void;
  selectSpot: (spotId: string | null) => void;
  selectLane: (laneId: string | null) => void;
  selectKiosk: (kioskId: string | null) => void;
  setCameraPosition: (position: [number, number, number]) => void;
}

export const useGarageStore = create<GarageStore>((set) => ({
  garage: null,
  editorState: {
    selectedSpotId: null,
    selectedLaneId: null,
    selectedKioskId: null,
    currentFloor: 0,
    mode: 'view',
    cameraPosition: [0, 50, 50],
  },

  setGarage: (garage) => set({ garage }),
  
  updateGarage: (updates) =>
    set((state) => ({
      garage: state.garage ? { ...state.garage, ...updates } : null,
    })),

  addFloor: () =>
    set((state) => {
      if (!state.garage) return state;
      const newLevel = state.garage.floors.length;
      const newFloor: Floor = {
        level: newLevel,
        height: 3, // 3 meters default height
        spots: [],
        lanes: [],
        kiosks: [],
      };
      return {
        garage: {
          ...state.garage,
          floors: [...state.garage.floors, newFloor],
        },
      };
    }),

  removeFloor: (level) =>
    set((state) => {
      if (!state.garage || state.garage.floors.length <= 1) return state;
      return {
        garage: {
          ...state.garage,
          floors: state.garage.floors.filter((f) => f.level !== level),
        },
      };
    }),

  addSpot: (spot) =>
    set((state) => {
      if (!state.garage) return state;
      
      // Generate unique label
      const allSpots = state.garage.floors.flatMap(f => f.spots);
      const newSpot = {
        ...spot,
        id: generateSpotLabel(allSpots)
      };
      
      const floors = state.garage.floors.map((floor) => {
        if (floor.level === spot.floorLevel) {
          return { ...floor, spots: [...floor.spots, newSpot] };
        }
        return floor;
      });
      return { garage: { ...state.garage, floors } };
    }),

  updateSpot: (spotId, updates) =>
    set((state) => {
      if (!state.garage) return state;
      const floors = state.garage.floors.map((floor) => ({
        ...floor,
        spots: floor.spots.map((spot) =>
          spot.id === spotId ? { ...spot, ...updates } : spot
        ),
      }));
      return { garage: { ...state.garage, floors } };
    }),

  deleteSpot: (spotId) =>
    set((state) => {
      if (!state.garage) return state;
      const floors = state.garage.floors.map((floor) => ({
        ...floor,
        spots: floor.spots.filter((spot) => spot.id !== spotId),
      }));
      return { garage: { ...state.garage, floors } };
    }),

  addLane: (lane) =>
    set((state) => {
      if (!state.garage) return state;
      
      // Generate unique label
      const allLanes = state.garage.floors.flatMap(f => f.lanes);
      const newLane = {
        ...lane,
        id: generateLaneLabel(allLanes)
      };
      
      const floors = state.garage.floors.map((floor) => {
        if (floor.level === lane.floorLevel) {
          return { ...floor, lanes: [...floor.lanes, newLane] };
        }
        return floor;
      });
      return { garage: { ...state.garage, floors } };
    }),

  updateLane: (laneId, updates) =>
    set((state) => {
      if (!state.garage) return state;
      const floors = state.garage.floors.map((floor) => ({
        ...floor,
        lanes: floor.lanes.map((lane) =>
          lane.id === laneId ? { ...lane, ...updates } : lane
        ),
      }));
      return { garage: { ...state.garage, floors } };
    }),

  deleteLane: (laneId) =>
    set((state) => {
      if (!state.garage) return state;
      const floors = state.garage.floors.map((floor) => ({
        ...floor,
        lanes: floor.lanes.filter((lane) => lane.id !== laneId),
      }));
      return { garage: { ...state.garage, floors } };
    }),

  addKiosk: (kiosk) =>
    set((state) => {
      if (!state.garage) return state;
      
      // Generate unique label based on type
      const allKiosks = state.garage.floors.flatMap(f => f.kiosks);
      const newKiosk = {
        ...kiosk,
        id: generateKioskLabel(allKiosks, kiosk.type)
      };
      
      const floors = state.garage.floors.map((floor) => {
        if (floor.level === kiosk.floorLevel) {
          return { ...floor, kiosks: [...floor.kiosks, newKiosk] };
        }
        return floor;
      });
      return { garage: { ...state.garage, floors } };
    }),

  updateKiosk: (kioskId, updates) =>
    set((state) => {
      if (!state.garage) return state;
      const floors = state.garage.floors.map((floor) => ({
        ...floor,
        kiosks: floor.kiosks.map((kiosk) =>
          kiosk.id === kioskId ? { ...kiosk, ...updates } : kiosk
        ),
      }));
      return { garage: { ...state.garage, floors } };
    }),

  deleteKiosk: (kioskId) =>
    set((state) => {
      if (!state.garage) return state;
      const floors = state.garage.floors.map((floor) => ({
        ...floor,
        kiosks: floor.kiosks.filter((kiosk) => kiosk.id !== kioskId),
      }));
      return { garage: { ...state.garage, floors } };
    }),

  setMode: (mode) =>
    set((state) => ({
      editorState: { ...state.editorState, mode },
    })),

  setCurrentFloor: (floor) =>
    set((state) => ({
      editorState: { ...state.editorState, currentFloor: floor },
    })),

  selectSpot: (spotId) =>
    set((state) => ({
      editorState: { ...state.editorState, selectedSpotId: spotId, selectedLaneId: null, selectedKioskId: null },
    })),

  selectLane: (laneId) =>
    set((state) => ({
      editorState: { ...state.editorState, selectedLaneId: laneId, selectedSpotId: null, selectedKioskId: null },
    })),

  selectKiosk: (kioskId) =>
    set((state) => ({
      editorState: { ...state.editorState, selectedKioskId: kioskId, selectedSpotId: null, selectedLaneId: null },
    })),

  setCameraPosition: (position) =>
    set((state) => ({
      editorState: { ...state.editorState, cameraPosition: position },
    })),
}));
