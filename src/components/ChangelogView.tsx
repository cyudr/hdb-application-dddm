import React from 'react';
import { VERSION_DIFFS, BENCHMARKS } from '../data/comparisonData';
import {
  TrendingUp,
  Sparkles,
  Zap,
  ShieldCheck,
  Smartphone,
  Layers,
  ArrowRight,
  CheckCircle,
  ExternalLink,
  Code2
} from 'lucide-react';

export const ChangelogView: React.FC = () => {
  return (
    <div className="min-h-full bg-stone-900 text-stone-100 p-4 sm:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 via-stone-900 to-stone-900 border border-emerald-500/30 rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-mono font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> ARCHITECTURAL EVOLUTION REPORT
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            From Classic v1.0 to Botanical Companion v2.0
          </h1>
          <p className="text-stone-300 text-sm mt-2 max-w-3xl leading-relaxed">
            A comprehensive breakdown of design system enhancements, open data streaming upgrades, geospatial mapping additions, and performance optimizations engineered into SG ParkWeather.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 pt-6 border-t border-stone-800 text-xs">
            <div className="flex items-center gap-2 text-stone-300">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
              <span>Classic Release: <code className="text-stone-400 bg-stone-800 px-1.5 py-0.5 rounded">sg-park-grp2-fxmiii7xb-kakigo</code></span>
            </div>
            <div className="flex items-center gap-2 text-stone-300">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span>Improved Companion: <code className="text-emerald-300 bg-emerald-950/60 px-1.5 py-0.5 rounded">sg-park-grp2</code></span>
            </div>
          </div>
        </div>

        {/* Benchmarks Metrics Cards */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" /> Core Benchmark Improvements
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BENCHMARKS.map((b, i) => (
              <div
                key={i}
                className="bg-stone-800/80 border border-stone-700/60 rounded-xl p-4 shadow-sm flex flex-col justify-between"
              >
                <div className="text-xs text-stone-400 font-medium">{b.metric}</div>
                <div className="mt-3 flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-stone-400 line-through">{b.v1}</span>
                    <span className="text-stone-500">→</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">{b.v2}</span>
                  </div>
                  <span className="text-xs font-semibold px-2 py-0.5 bg-emerald-950/80 text-emerald-300 rounded border border-emerald-500/20">
                    {b.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Feature Difference Table */}
        <div className="bg-stone-800/80 border border-stone-700/60 rounded-2xl p-6 shadow-xl space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" /> Feature-by-Feature Matrix
          </h2>

          <div className="space-y-3">
            {VERSION_DIFFS.map((diff, index) => (
              <div
                key={index}
                className="bg-stone-900/60 border border-stone-800 rounded-xl p-4 transition-colors hover:border-stone-700"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded bg-stone-800 text-stone-400 font-mono">
                      {diff.category}
                    </span>
                    <h3 className="text-sm font-bold text-white">{diff.feature}</h3>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase font-mono ${
                      diff.impact === 'High'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                        : 'bg-sky-950 text-sky-300 border border-sky-500/30'
                    }`}
                  >
                    {diff.impact} Impact
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3 text-xs">
                  {/* v1 Old */}
                  <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-lg">
                    <div className="font-semibold text-red-300 mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                      Original v1.0 Approach
                    </div>
                    <p className="text-stone-400 leading-relaxed">{diff.v1Old}</p>
                  </div>

                  {/* v2 New */}
                  <div className="p-3 bg-emerald-950/30 border border-emerald-500/30 rounded-lg">
                    <div className="font-semibold text-emerald-300 mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      Improved v2.0 Companion
                    </div>
                    <p className="text-stone-300 leading-relaxed">{diff.v2New}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Vercel Links Reference */}
        <div className="p-5 bg-stone-950 rounded-2xl border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <div className="font-semibold text-white">Direct Production Deployments on Vercel</div>
            <div className="text-stone-400 text-[11px] mt-0.5">
              Access the original student release and the latest production build directly.
            </div>
          </div>
          <div className="flex gap-3">
            <a
              href="https://sg-park-grp2-fxmiii7xb-kakigo.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 rounded-xl font-medium transition-colors flex items-center gap-1.5"
            >
              Open v1 Live <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://sg-park-grp2.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-colors flex items-center gap-1.5 shadow-sm"
            >
              Open v2 Live <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
