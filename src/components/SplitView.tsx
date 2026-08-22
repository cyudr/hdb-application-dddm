import React, { useState } from 'react';
import { ClassicApp } from './v1/ClassicApp';
import { ModernApp } from './v2/ModernApp';
import { TelemetryData } from '../types';
import { SINGAPORE_PARKS } from '../data/parks';
import { Split, Sparkles, Layers, ArrowLeftRight } from 'lucide-react';

interface Props {
  telemetry: TelemetryData;
}

export const SplitView: React.FC<Props> = ({ telemetry }) => {
  const [syncedParkId, setSyncedParkId] = useState<string>(SINGAPORE_PARKS[0].id);
  const [splitRatio, setSplitRatio] = useState<number>(50); // percentage

  return (
    <div className="flex flex-col h-[calc(100vh-68px)] overflow-hidden bg-stone-900 text-stone-100">
      {/* Top Synchronized Control Bar */}
      <div className="bg-stone-950 border-b border-stone-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-950/80 border border-emerald-500/30 rounded-lg text-xs text-emerald-300 font-semibold">
            <Split className="w-3.5 h-3.5" />
            <span>Side-by-Side Sync Mode</span>
          </div>
          <span className="text-xs text-stone-400 hidden sm:inline">
            Comparing Classic (v1.0) on Left vs. Improved (v2.0) on Right
          </span>
        </div>

        {/* Synced Park Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-stone-400 font-medium">Synchronized Park:</span>
          <select
            value={syncedParkId}
            onChange={(e) => setSyncedParkId(e.target.value)}
            className="bg-stone-800 text-white border border-stone-700 rounded-lg px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            {SINGAPORE_PARKS.map((park) => (
              <option key={park.id} value={park.id}>
                {park.name} ({park.region})
              </option>
            ))}
          </select>
        </div>

        {/* Split Ratio Presets */}
        <div className="flex items-center gap-1 text-xs">
          <button
            onClick={() => setSplitRatio(35)}
            className={`px-2 py-1 rounded ${splitRatio === 35 ? 'bg-stone-700 text-white font-bold' : 'text-stone-400 hover:bg-stone-800'}`}
          >
            35/65
          </button>
          <button
            onClick={() => setSplitRatio(50)}
            className={`px-2 py-1 rounded ${splitRatio === 50 ? 'bg-stone-700 text-white font-bold' : 'text-stone-400 hover:bg-stone-800'}`}
          >
            50/50
          </button>
          <button
            onClick={() => setSplitRatio(65)}
            className={`px-2 py-1 rounded ${splitRatio === 65 ? 'bg-stone-700 text-white font-bold' : 'text-stone-400 hover:bg-stone-800'}`}
          >
            65/35
          </button>
        </div>
      </div>

      {/* Dual Pane Container */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
        {/* Left Pane: V1 Classic */}
        <div
          style={{ width: `${splitRatio}%` }}
          className="h-full overflow-y-auto border-r border-stone-700 bg-gray-100 relative transition-all duration-150"
        >
          <div className="sticky top-0 z-10 bg-gray-900 text-white px-3 py-1.5 text-xs font-mono font-bold flex items-center justify-between border-b border-gray-700 shadow-sm">
            <span>📜 v1.0 (CLASSIC RELEASE)</span>
            <span className="text-[10px] text-gray-400">sg-park-grp2-fxmiii7xb-kakigo</span>
          </div>
          <div className="h-full">
            <ClassicApp
              telemetry={telemetry}
              selectedParkId={syncedParkId}
              onSelectPark={(id) => setSyncedParkId(id)}
            />
          </div>
        </div>

        {/* Right Pane: V2 Improved */}
        <div
          style={{ width: `${100 - splitRatio}%` }}
          className="h-full overflow-y-auto bg-[#F4F7F5] relative transition-all duration-150"
        >
          <div className="sticky top-0 z-10 bg-[#005235] text-white px-3 py-1.5 text-xs font-mono font-bold flex items-center justify-between border-b border-emerald-600 shadow-sm">
            <span>🌿 v2.0 (MODERN COMPANION)</span>
            <span className="text-[10px] text-emerald-200">sg-park-grp2</span>
          </div>
          <div className="h-full">
            <ModernApp
              telemetry={telemetry}
              selectedParkId={syncedParkId}
              onSelectPark={(id) => setSyncedParkId(id)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
