import React from 'react';
import { AppVersion, DevicePreview, TelemetryData } from '../types';
import {
  Layers,
  Sparkles,
  Split,
  FileText,
  Globe,
  Monitor,
  Tablet,
  Smartphone,
  Maximize2,
  RefreshCw,
  Zap,
  Compass,
  Keyboard
} from 'lucide-react';

interface Props {
  currentVersion: AppVersion;
  onSelectVersion: (v: AppVersion) => void;
  devicePreview: DevicePreview;
  onSelectDevice: (d: DevicePreview) => void;
  telemetry: TelemetryData;
  onRefreshTelemetry: () => void;
  isRefreshing: boolean;
}

export const HeaderSwitcher: React.FC<Props> = ({
  currentVersion,
  onSelectVersion,
  devicePreview,
  onSelectDevice,
  telemetry,
  onRefreshTelemetry,
  isRefreshing
}) => {
  return (
    <header className="bg-stone-950 text-stone-100 border-b border-stone-800 sticky top-0 z-40 shadow-xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & App Identity */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm sm:text-base tracking-tight text-white font-display">
                SG Park Hub
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-stone-800 text-stone-300 border border-stone-700 font-semibold">
                Dual-Version Portal
              </span>
            </div>
            <p className="text-[11px] text-stone-400 hidden sm:block">
              Hosting & comparing Classic v1 vs Improved v2 releases
            </p>
          </div>
        </div>

        {/* Central Seamless Version Toggle Tabs */}
        <div className="flex items-center bg-stone-900 p-1 rounded-xl border border-stone-800 shadow-inner">
          <button
            id="toggle-btn-v2"
            onClick={() => onSelectVersion('v2')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentVersion === 'v2'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
            }`}
            title="Press [2] on keyboard"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span>Improved (v2)</span>
          </button>

          <button
            id="toggle-btn-v1"
            onClick={() => onSelectVersion('v1')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentVersion === 'v1'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
            }`}
            title="Press [1] on keyboard"
          >
            <Layers className="w-3.5 h-3.5 text-blue-300" />
            <span>Classic (v1)</span>
          </button>

          <button
            id="toggle-btn-split"
            onClick={() => onSelectVersion('split')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentVersion === 'split'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
            }`}
            title="Press [S] on keyboard"
          >
            <Split className="w-3.5 h-3.5 text-purple-300" />
            <span>Split View</span>
          </button>

          <button
            id="toggle-btn-changelog"
            onClick={() => onSelectVersion('changelog')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentVersion === 'changelog'
                ? 'bg-amber-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
            }`}
            title="Press [C] on keyboard"
          >
            <FileText className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">Changelog</span>
          </button>

          <button
            id="toggle-btn-live-embed"
            onClick={() => onSelectVersion('live-embed')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              currentVersion === 'live-embed'
                ? 'bg-sky-600 text-white shadow-md'
                : 'text-stone-400 hover:text-white hover:bg-stone-800/60'
            }`}
            title="Press [L] on keyboard"
          >
            <Globe className="w-3.5 h-3.5 text-sky-300" />
            <span className="hidden md:inline">Vercel Live</span>
          </button>
        </div>

        {/* Right Tools & Telemetry Refresh */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Device Preview Emulation (only for v1/v2 view) */}
          {(currentVersion === 'v1' || currentVersion === 'v2') && (
            <div className="hidden lg:flex items-center bg-stone-900 p-0.5 rounded-lg border border-stone-800 text-stone-400">
              <button
                onClick={() => onSelectDevice('responsive')}
                className={`p-1.5 rounded ${devicePreview === 'responsive' ? 'bg-stone-800 text-white' : 'hover:text-stone-200'}`}
                title="Full Responsive"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onSelectDevice('desktop')}
                className={`p-1.5 rounded ${devicePreview === 'desktop' ? 'bg-stone-800 text-white' : 'hover:text-stone-200'}`}
                title="Desktop View"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onSelectDevice('tablet')}
                className={`p-1.5 rounded ${devicePreview === 'tablet' ? 'bg-stone-800 text-white' : 'hover:text-stone-200'}`}
                title="Tablet Frame"
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onSelectDevice('mobile')}
                className={`p-1.5 rounded ${devicePreview === 'mobile' ? 'bg-stone-800 text-white' : 'hover:text-stone-200'}`}
                title="Mobile Screen"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Refresh Telemetry */}
          <button
            onClick={onRefreshTelemetry}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-stone-900 hover:bg-stone-800 text-stone-300 rounded-lg text-xs border border-stone-800 transition-colors"
            title="Refresh Live Singapore Meteorological feeds"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
            <span className="hidden sm:inline">Data.gov.sg</span>
          </button>
        </div>
      </div>
    </header>
  );
};
