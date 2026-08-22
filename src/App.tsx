import React, { useState, useEffect, useCallback } from 'react';
import { AppVersion, DevicePreview, TelemetryData } from './types';
import { HeaderSwitcher } from './components/HeaderSwitcher';
import { ClassicApp } from './components/v1/ClassicApp';
import { ModernApp } from './components/v2/ModernApp';
import { SplitView } from './components/SplitView';
import { ChangelogView } from './components/ChangelogView';
import { IframeHostView } from './components/IframeHostView';
import { fetchLiveSingaporeTelemetry, FALLBACK_TELEMETRY } from './services/weatherService';

export default function App() {
  const [currentVersion, setCurrentVersion] = useState<AppVersion>('v2');
  const [devicePreview, setDevicePreview] = useState<DevicePreview>('responsive');
  const [telemetry, setTelemetry] = useState<TelemetryData>(FALLBACK_TELEMETRY);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadTelemetry = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const data = await fetchLiveSingaporeTelemetry();
      setTelemetry(data);
    } catch {
      setTelemetry(FALLBACK_TELEMETRY);
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadTelemetry();
    // Auto-refresh telemetry every 5 minutes
    const interval = setInterval(loadTelemetry, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [loadTelemetry]);

  // Keyboard shortcut support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === '1') {
        setCurrentVersion('v1');
      } else if (e.key === '2') {
        setCurrentVersion('v2');
      } else if (e.key.toLowerCase() === 's') {
        setCurrentVersion('split');
      } else if (e.key.toLowerCase() === 'c') {
        setCurrentVersion('changelog');
      } else if (e.key.toLowerCase() === 'l') {
        setCurrentVersion('live-embed');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Compute container wrapper based on device preview
  const getDeviceFrameClass = () => {
    if (currentVersion === 'split' || currentVersion === 'live-embed' || currentVersion === 'changelog') {
      return 'w-full h-full';
    }
    switch (devicePreview) {
      case 'desktop':
        return 'max-w-6xl mx-auto my-6 shadow-2xl rounded-2xl overflow-hidden border border-stone-700 bg-white';
      case 'tablet':
        return 'max-w-[768px] mx-auto my-6 shadow-2xl rounded-3xl overflow-hidden border-[8px] border-stone-800 bg-white min-h-[900px]';
      case 'mobile':
        return 'max-w-[390px] mx-auto my-6 shadow-2xl rounded-[38px] overflow-hidden border-[10px] border-stone-800 bg-white min-h-[780px]';
      default:
        return 'w-full min-h-[calc(100vh-68px)]';
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col selection:bg-emerald-500 selection:text-white">
      {/* Universal Top Toggle Bar */}
      <HeaderSwitcher
        currentVersion={currentVersion}
        onSelectVersion={setCurrentVersion}
        devicePreview={devicePreview}
        onSelectDevice={setDevicePreview}
        telemetry={telemetry}
        onRefreshTelemetry={loadTelemetry}
        isRefreshing={isRefreshing}
      />

      {/* Main View Area */}
      <main className="flex-1 flex flex-col relative overflow-x-hidden">
        {currentVersion === 'split' ? (
          <SplitView telemetry={telemetry} />
        ) : currentVersion === 'changelog' ? (
          <ChangelogView />
        ) : currentVersion === 'live-embed' ? (
          <IframeHostView />
        ) : (
          <div className={`transition-all duration-300 flex-1 ${getDeviceFrameClass()}`}>
            {currentVersion === 'v1' ? (
              <ClassicApp telemetry={telemetry} />
            ) : (
              <ModernApp telemetry={telemetry} />
            )}
          </div>
        )}
      </main>

      {/* Floating Keyboard Shortcuts Hint (non-intrusive) */}
      <div className="fixed bottom-3 right-3 z-30 hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900/90 backdrop-blur-md border border-stone-800 text-stone-400 text-[11px] shadow-lg pointer-events-none">
        <span>Shortcuts:</span>
        <kbd className="px-1.5 py-0.5 bg-stone-800 text-stone-200 rounded border border-stone-700 font-mono text-[10px]">[1] v1</kbd>
        <kbd className="px-1.5 py-0.5 bg-stone-800 text-stone-200 rounded border border-stone-700 font-mono text-[10px]">[2] v2</kbd>
        <kbd className="px-1.5 py-0.5 bg-stone-800 text-stone-200 rounded border border-stone-700 font-mono text-[10px]">[S] Split</kbd>
        <kbd className="px-1.5 py-0.5 bg-stone-800 text-stone-200 rounded border border-stone-700 font-mono text-[10px]">[C] Changelog</kbd>
      </div>
    </div>
  );
}
