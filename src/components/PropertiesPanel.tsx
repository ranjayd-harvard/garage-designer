'use client';

import { useGarageStore } from '@/store/garageStore';
import { useState, useEffect } from 'react';
import { Plus, Minus, Layers } from 'lucide-react';

export default function PropertiesPanel() {
  const { garage, editorState, updateSpot, updateLane, updateKiosk, updateGarage, setCurrentFloor, addFloor, selectSpot, selectLane, selectKiosk } = useGarageStore();
  
  // Find selected spot
  const selectedSpot = garage?.floors
    .flatMap(f => f.spots)
    .find(s => s.id === editorState.selectedSpotId);

  // Find selected lane
  const selectedLane = garage?.floors
    .flatMap(f => f.lanes)
    .find(l => l.id === editorState.selectedLaneId);

  // Find selected kiosk
  const selectedKiosk = garage?.floors
    .flatMap(f => f.kiosks)
    .find(k => k.id === editorState.selectedKioskId);

  const [garageSize, setGarageSize] = useState({
    width: 100,
    length: 100,
  });

  // Initialize garage size from current garage
  useEffect(() => {
    if (garage) {
      setGarageSize({
        width: garage.dimensions.width,
        length: garage.dimensions.length,
      });
    }
  }, [garage]);

  // Update garage size
  const handleGarageSizeUpdate = () => {
    if (garage) {
      updateGarage({
        dimensions: {
          ...garage.dimensions,
          width: garageSize.width,
          length: garageSize.length,
        },
      });
    }
  };

  const handleFloorChange = (direction: 'up' | 'down') => {
    if (!garage) return;
    
    const newFloor = direction === 'up' 
      ? Math.min(editorState.currentFloor + 1, garage.floors.length - 1)
      : Math.max(editorState.currentFloor - 1, 0);
    
    setCurrentFloor(newFloor);
  };

  return (
    <aside className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Properties</h2>

        {/* Floor Navigation */}
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Layers size={20} className="text-blue-600" />
              <h3 className="text-sm font-semibold text-gray-700">Floor Navigation</h3>
            </div>
          </div>
          
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => handleFloorChange('down')}
              disabled={editorState.currentFloor <= 0}
              className="p-2 rounded bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Minus size={16} />
            </button>
            
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {editorState.currentFloor + 1}
              </p>
              <p className="text-xs text-gray-600">
                of {garage?.floors.length || 0}
              </p>
            </div>
            
            <button
              onClick={() => handleFloorChange('up')}
              disabled={!garage || editorState.currentFloor >= garage.floors.length - 1}
              className="p-2 rounded bg-white border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus size={16} />
            </button>
          </div>
          
          <button
            onClick={addFloor}
            className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center justify-center gap-2"
          >
            <Layers size={16} />
            Add New Floor
          </button>
        </div>

        {/* Garage Size Configuration */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Canvas Size</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Width (m)
              </label>
              <input
                type="number"
                value={garageSize.width}
                onChange={(e) => setGarageSize({ ...garageSize, width: parseFloat(e.target.value) })}
                step="10"
                min="50"
                max="500"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Length (m)
              </label>
              <input
                type="number"
                value={garageSize.length}
                onChange={(e) => setGarageSize({ ...garageSize, length: parseFloat(e.target.value) })}
                step="10"
                min="50"
                max="500"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
            <button
              onClick={handleGarageSizeUpdate}
              className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
            >
              Update Canvas
            </button>
          </div>
        </div>

        {/* Statistics */}
        {garage && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Statistics</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Floors:</span>
                <span className="font-medium">{garage.floors.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Spots:</span>
                <span className="font-medium">{garage.floors.reduce((acc, f) => acc + (f.spots?.length || 0), 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Total Lanes:</span>
                <span className="font-medium">{garage.floors.reduce((acc, f) => acc + (f.lanes?.length || 0), 0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Kiosks:</span>
                <span className="font-medium">{garage.floors.reduce((acc, f) => acc + (f.kiosks?.length || 0), 0)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Selected Spot Properties */}
        {selectedSpot && (
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-orange-800">Selected Spot</h3>
              <button
                onClick={() => selectSpot(null)}
                className="text-xs text-orange-600 hover:text-orange-800"
              >
                Deselect
              </button>
            </div>
            <p className="text-xs text-orange-600 mb-3 font-mono">{selectedSpot.id}</p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Status
                </label>
                <select
                  value={selectedSpot.status}
                  onChange={(e) => updateSpot(selectedSpot.id, { status: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                >
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Rotation (degrees)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={selectedSpot.rotation}
                    onChange={(e) => updateSpot(selectedSpot.id, { rotation: parseFloat(e.target.value) })}
                    step="15"
                    min="0"
                    max="360"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-sm"
                  />
                  <button
                    onClick={() => updateSpot(selectedSpot.id, { rotation: (selectedSpot.rotation + 90) % 360 })}
                    className="px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm"
                  >
                    ↻ 90°
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Width (m)
                  </label>
                  <input
                    type="number"
                    value={selectedSpot.dimensions.width}
                    onChange={(e) => updateSpot(selectedSpot.id, { 
                      dimensions: { ...selectedSpot.dimensions, width: parseFloat(e.target.value) }
                    })}
                    step="0.1"
                    min="1"
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Length (m)
                  </label>
                  <input
                    type="number"
                    value={selectedSpot.dimensions.length}
                    onChange={(e) => updateSpot(selectedSpot.id, { 
                      dimensions: { ...selectedSpot.dimensions, length: parseFloat(e.target.value) }
                    })}
                    step="0.1"
                    min="1"
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t">
                <div>
                  <span className="text-gray-600">Type:</span>
                  <p className="font-medium capitalize">{selectedSpot.type}</p>
                </div>
                <div>
                  <span className="text-gray-600">Floor:</span>
                  <p className="font-medium">{selectedSpot.floorLevel + 1}</p>
                </div>
                <div>
                  <span className="text-gray-600">Position X:</span>
                  <p className="font-medium">{selectedSpot.position.x}m</p>
                </div>
                <div>
                  <span className="text-gray-600">Position Z:</span>
                  <p className="font-medium">{selectedSpot.position.z}m</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Selected Lane Properties */}
        {selectedLane && (
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-purple-800">Selected Lane</h3>
              <button
                onClick={() => selectLane(null)}
                className="text-xs text-purple-600 hover:text-purple-800"
              >
                Deselect
              </button>
            </div>
            <p className="text-xs text-purple-600 mb-3 font-mono">{selectedLane.id}</p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Type
                </label>
                <select
                  value={selectedLane.type}
                  onChange={(e) => updateLane(selectedLane.id, { type: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                >
                  <option value="entrance">Entrance</option>
                  <option value="exit">Exit</option>
                  <option value="bidirectional">Bidirectional</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Rotation (degrees)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={selectedLane.direction}
                    onChange={(e) => updateLane(selectedLane.id, { direction: parseFloat(e.target.value) })}
                    step="15"
                    min="0"
                    max="360"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 text-sm"
                  />
                  <button
                    onClick={() => updateLane(selectedLane.id, { direction: (selectedLane.direction + 90) % 360 })}
                    className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
                  >
                    ↻ 90°
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Width (m)
                  </label>
                  <input
                    type="number"
                    value={selectedLane.width}
                    onChange={(e) => updateLane(selectedLane.id, { width: parseFloat(e.target.value) })}
                    step="0.5"
                    min="2"
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Length (m)
                  </label>
                  <input
                    type="number"
                    value={selectedLane.length}
                    onChange={(e) => updateLane(selectedLane.id, { length: parseFloat(e.target.value) })}
                    step="0.5"
                    min="2"
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Selected Kiosk Properties */}
        {selectedKiosk && (
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-blue-800">Selected Kiosk</h3>
              <button
                onClick={() => selectKiosk(null)}
                className="text-xs text-blue-600 hover:text-blue-800"
              >
                Deselect
              </button>
            </div>
            <p className="text-xs text-blue-600 mb-3 font-mono">{selectedKiosk.id}</p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Rotation (degrees)
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={selectedKiosk.rotation}
                    onChange={(e) => updateKiosk(selectedKiosk.id, { rotation: parseFloat(e.target.value) })}
                    step="15"
                    min="0"
                    max="360"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                  <button
                    onClick={() => updateKiosk(selectedKiosk.id, { rotation: (selectedKiosk.rotation + 90) % 360 })}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                  >
                    ↻ 90°
                  </button>
                </div>
              </div>

              <div className="text-xs">
                <span className="text-gray-600">Type:</span>
                <p className="font-medium capitalize">{selectedKiosk.type}</p>
              </div>
            </div>
          </div>
        )}

        {!selectedSpot && !selectedLane && !selectedKiosk && (
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 text-center">
            <p className="text-sm text-gray-600">
              👈 Select objects from the palette to add them to the canvas
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Click and drag objects to reposition them
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
