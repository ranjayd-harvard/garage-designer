'use client';

import { useGarageStore } from '@/store/garageStore';
import { 
  Square, 
  ArrowRight, 
  MousePointer, 
  Trash2, 
  Plus, 
  Minus,
  Layers 
} from 'lucide-react';

export default function Toolbar() {
  const { editorState, setMode, setCurrentFloor, addFloor, garage } = useGarageStore();

  const tools = [
    { id: 'view', icon: MousePointer, label: 'View Mode' },
    { id: 'add-spot', icon: Square, label: 'Add Parking Spot' },
    { id: 'add-lane', icon: ArrowRight, label: 'Add Lane' },
    { id: 'delete', icon: Trash2, label: 'Delete' },
  ];

  const handleFloorChange = (direction: 'up' | 'down') => {
    if (!garage) return;
    
    const newFloor = direction === 'up' 
      ? Math.min(editorState.currentFloor + 1, garage.floors.length - 1)
      : Math.max(editorState.currentFloor - 1, 0);
    
    setCurrentFloor(newFloor);
  };

  return (
    <aside className="w-20 bg-white border-r border-gray-200 flex flex-col items-center py-6 gap-4">
      {/* Mode Tools */}
      <div className="flex flex-col gap-2">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setMode(tool.id as any)}
            className={`p-3 rounded-lg transition-all ${
              editorState.mode === tool.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={tool.label}
          >
            <tool.icon size={24} />
          </button>
        ))}
      </div>

      <div className="h-px w-12 bg-gray-300 my-2" />

      {/* Floor Controls */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-col items-center gap-1 px-2">
          <Layers size={20} className="text-gray-600" />
          <span className="text-xs font-medium text-gray-700">
            {editorState.currentFloor + 1}
          </span>
        </div>
        
        <button
          onClick={() => handleFloorChange('up')}
          disabled={!garage || editorState.currentFloor >= garage.floors.length - 1}
          className="p-2 rounded bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Go to upper floor"
        >
          <Plus size={20} />
        </button>
        
        <button
          onClick={() => handleFloorChange('down')}
          disabled={editorState.currentFloor <= 0}
          className="p-2 rounded bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
          title="Go to lower floor"
        >
          <Minus size={20} />
        </button>
      </div>

      <div className="h-px w-12 bg-gray-300 my-2" />

      {/* Add Floor Button */}
      <button
        onClick={addFloor}
        className="p-3 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
        title="Add new floor"
      >
        <Layers size={24} />
      </button>
    </aside>
  );
}
