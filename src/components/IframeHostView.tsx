import React, { useState } from 'react';
import { ExternalLink, RefreshCw, AlertCircle, Sparkles, Globe } from 'lucide-react';

export const IframeHostView: React.FC = () => {
  const [activeUrl, setActiveUrl] = useState<'v1' | 'v2'>('v2');
  const [iframeKey, setIframeKey] = useState(0);

  const urls = {
    v1: {
      url: 'https://sg-park-grp2-fxmiii7xb-kakigo.vercel.app/',
      title: 'Original Release (v1.0)',
      sub: 'sg-park-grp2-fxmiii7xb-kakigo.vercel.app'
    },
    v2: {
      url: 'https://sg-park-grp2.vercel.app/',
      title: 'Improved Companion (v2.0)',
      sub: 'sg-park-grp2.vercel.app'
    }
  };

  const current = urls[activeUrl];

  return (
    <div className="flex flex-col h-[calc(100vh-68px)] bg-stone-900 text-stone-100 overflow-hidden">
      {/* Control Toolbar */}
      <div className="bg-stone-950 border-b border-stone-800 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-stone-200">Live Vercel Sandbox Frame</span>

          {/* Toggle between v1 and v2 live urls */}
          <div className="flex bg-stone-800 p-0.5 rounded-lg border border-stone-700 ml-2">
            <button
              onClick={() => {
                setActiveUrl('v1');
                setIframeKey((k) => k + 1);
              }}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                activeUrl === 'v1' ? 'bg-blue-600 text-white' : 'text-stone-400 hover:text-white'
              }`}
            >
              Classic (v1) URL
            </button>
            <button
              onClick={() => {
                setActiveUrl('v2');
                setIframeKey((k) => k + 1);
              }}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                activeUrl === 'v2' ? 'bg-emerald-600 text-white' : 'text-stone-400 hover:text-white'
              }`}
            >
              Improved (v2) URL
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setIframeKey((k) => k + 1)}
            className="flex items-center gap-1 px-2.5 py-1 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-lg transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reload Frame
          </button>
          <a
            href={current.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 px-3 py-1 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold rounded-lg transition-colors shadow-sm"
          >
            Open Live in New Tab <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Frame Container with Notice */}
      <div className="flex-1 relative bg-stone-950 flex flex-col">
        {/* Helper Banner */}
        <div className="bg-stone-900/90 border-b border-stone-800 px-4 py-2 flex items-center justify-between text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Target Deployment: <code className="text-emerald-300 font-mono">{current.url}</code></span>
          </div>
          <span className="hidden sm:inline text-[11px] text-stone-500">
            Note: If Vercel authentication or CORS shield displays, use the "Open Live in New Tab" button or switch to Native v1/v2 tabs.
          </span>
        </div>

        {/* Sandboxed iframe */}
        <iframe
          key={iframeKey}
          src={current.url}
          title={current.title}
          className="w-full flex-1 border-0 bg-white"
          allow="geolocation; camera; microphone"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
        />
      </div>
    </div>
  );
};
