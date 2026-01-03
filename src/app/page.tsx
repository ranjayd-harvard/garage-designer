'use client';

import { useEffect, useState } from 'react';
import { useGarageStore } from '@/store/garageStore';
import GarageViewer from '@/components/GarageViewer';
import ObjectPalette from '@/components/ObjectPalette';
import PropertiesPanel from '@/components/PropertiesPanel';

export default function Home() {
  const { garage, setGarage } = useGarageStore();
  const [availableGarages, setAvailableGarages] = useState<any[]>([]);
  const [selectedGarageId, setSelectedGarageId] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Load available garages on mount
  useEffect(() => {
    loadAvailableGarages();
  }, []);

  const handleNewGarage = () => {
    const defaultGarage = {
      name: `New Garage ${availableGarages.length + 1}`,
      type: 'multi-story' as const,
      floors: [
        {
          level: 0,
          height: 3,
          spots: [],
          lanes: [],
          kiosks: [],
        },
        {
          level: 1,
          height: 3,
          spots: [],
          lanes: [],
          kiosks: [],
        },
        {
          level: 2,
          height: 3,
          spots: [],
          lanes: [],
          kiosks: [],
        },
      ],
      dimensions: {
        width: 100,
        length: 100,
        totalHeight: 9,
      },
    };
    setGarage(defaultGarage);
    setSelectedGarageId('');
  };

  const loadAvailableGarages = async () => {
    try {
      const response = await fetch('/api/garages');
      if (response.ok) {
        const data = await response.json();
        // Ensure we always have an array
        const garages = Array.isArray(data) ? data : [];
        setAvailableGarages(garages);
        
        // If no garage loaded yet and we have garages, load the first one
        if (!garage && garages.length > 0) {
          await loadGarage(garages[0]._id);
        } else if (!garage) {
          // No garages in database, create a default one
          handleNewGarage();
        }
      } else {
        // API error, initialize with empty array and create default garage
        setAvailableGarages([]);
        if (!garage) {
          handleNewGarage();
        }
      }
    } catch (error) {
      console.error('Error loading garages:', error);
      setAvailableGarages([]);
      if (!garage) {
        handleNewGarage();
      }
    }
  };

  const loadGarage = async (garageId: string) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/garages/${garageId}`);
      if (response.ok) {
        const garageData = await response.json();
        setGarage(garageData);
        setSelectedGarageId(garageId);
      }
    } catch (error) {
      console.error('Error loading garage:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGarageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const garageId = e.target.value;
    if (garageId) {
      loadGarage(garageId);
    }
  };

  const handleSave = async () => {
    if (!garage) return;
    
    setLoading(true);
    try {
      let response;
      if (selectedGarageId) {
        // Update existing garage
        response = await fetch(`/api/garages/${selectedGarageId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(garage),
        });
      } else {
        // Create new garage
        response = await fetch('/api/garages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(garage),
        });
      }

      if (response.ok) {
        const savedGarage = await response.json();
        setSelectedGarageId(savedGarage._id);
        await loadAvailableGarages();
        alert('Garage saved successfully!');
      }
    } catch (error) {
      console.error('Error saving garage:', error);
      alert('Error saving garage');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex h-screen flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Parking Garage Designer
              </h1>
              {/* Garage Name Input */}
              {garage && (
                <div className="mt-2 flex items-center gap-2">
                  <input
                    type="text"
                    value={garage.name}
                    onChange={(e) => {
                      const updatedGarage = { ...garage, name: e.target.value };
                      setGarage(updatedGarage);
                    }}
                    className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm font-medium"
                    placeholder="Garage name..."
                  />
                  <span className="text-xs text-gray-500">
                    {selectedGarageId ? '(editing saved garage)' : '(new garage)'}
                  </span>
                </div>
              )}
            </div>
            
            {/* Garage Selector */}
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-gray-700">Select Garage:</label>
              <select
                value={selectedGarageId}
                onChange={handleGarageChange}
                disabled={loading}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white min-w-[250px]"
              >
                <option value="">Current (unsaved)</option>
                {availableGarages && availableGarages.length > 0 && availableGarages.map((g) => (
                  <option key={g._id} value={g._id}>
                    {g.name} ({g.floors?.length || 0} floors, {g.floors?.reduce((acc: number, f: any) => acc + (f.spots?.length || 0), 0) || 0} spots)
                  </option>
                ))}
                {(!availableGarages || availableGarages.length === 0) && (
                  <option disabled>No saved garages (run: npm run seed)</option>
                )}
              </select>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleNewGarage}
              disabled={loading}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50"
            >
              New Garage
            </button>
            <button
              onClick={handleSave}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Object Palette - Left Side */}
        <ObjectPalette />

        {/* 3D Viewer */}
        <div className="flex-1 relative">
          {loading ? (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading garage...</p>
              </div>
            </div>
          ) : (
            <GarageViewer />
          )}
        </div>

        {/* Properties Panel - Right Side */}
        <PropertiesPanel />
      </div>

      {/* Status Bar */}
      <footer className="bg-white border-t border-gray-200 px-6 py-2">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div>
            Floor: {garage?.floors.length || 0} | 
            Spots: {garage?.floors.reduce((acc, floor) => acc + (floor.spots?.length || 0), 0) || 0} |
            Lanes: {garage?.floors.reduce((acc, floor) => acc + (floor.lanes?.length || 0), 0) || 0} |
            Infrastructure: {garage?.floors.reduce((acc, floor) => acc + (floor.kiosks?.length || 0), 0) || 0}
          </div>
          <div className="flex items-center gap-2">
            {selectedGarageId && <span className="text-green-600">● Saved</span>}
            {!selectedGarageId && garage && <span className="text-orange-600">● Unsaved changes</span>}
            <span>Ready</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
