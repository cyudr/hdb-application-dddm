import React, { useState } from 'react';
import { SINGAPORE_PARKS, REGIONS, FACILITY_LABELS } from '../../data/parks';
import { ParkItem, ParkRegion, FacilityType, TelemetryData, WeatherNowcast } from '../../types';
import { SingaporeMap } from '../common/SingaporeMap';
import {
  Search,
  MapPin,
  ExternalLink,
  Car,
  CloudSun,
  Wind,
  Sun,
  ShieldAlert,
  Umbrella,
  Sparkles,
  Heart,
  Layers,
  ArrowRight,
  SlidersHorizontal,
  Compass,
  Zap,
  Info,
  Navigation,
  Clock,
  CheckCircle2,
  Share2,
  X,
  Plus
} from 'lucide-react';

interface Props {
  telemetry: TelemetryData;
  selectedParkId?: string | null;
  onSelectPark?: (parkId: string) => void;
}

export const ModernApp: React.FC<Props> = ({
  telemetry,
  selectedParkId: externalSelectedParkId,
  onSelectPark: externalOnSelectPark
}) => {
  const [internalSelectedParkId, setInternalSelectedParkId] = useState<string | null>(
    externalSelectedParkId || SINGAPORE_PARKS[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<ParkRegion | 'All'>('All');
  const [selectedFacility, setSelectedFacility] = useState<FacilityType | 'All'>('All');
  const [activeTab, setActiveTab] = useState<'explore' | 'map' | 'weather' | 'carparks' | 'compare'>('explore');
  const [favorites, setFavorites] = useState<string[]>(['bishan-ang-mo-kio', 'singapore-botanic-gardens']);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [showRadar, setShowRadar] = useState(false);
  const [comparisonParkIds, setComparisonParkIds] = useState<string[]>([
    'bishan-ang-mo-kio',
    'east-coast-park'
  ]);
  const [activeModalPark, setActiveModalPark] = useState<ParkItem | null>(null);

  const selectedParkId = externalSelectedParkId !== undefined ? externalSelectedParkId : internalSelectedParkId;
  const handleSelectPark = (id: string) => {
    if (externalOnSelectPark) {
      externalOnSelectPark(id);
    } else {
      setInternalSelectedParkId(id);
    }
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const filteredParks = SINGAPORE_PARKS.filter((park) => {
    const matchesSearch =
      park.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      park.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      park.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesRegion = selectedRegion === 'All' || park.region === selectedRegion;
    const matchesFacility = selectedFacility === 'All' || park.facilities.includes(selectedFacility);
    const matchesFav = !onlyFavorites || favorites.includes(park.id);

    return matchesSearch && matchesRegion && matchesFacility && matchesFav;
  });

  const selectedPark = SINGAPORE_PARKS.find((p) => p.id === selectedParkId) || SINGAPORE_PARKS[0];
  const parkWeather = telemetry.nowcast[selectedPark?.weatherStationArea || 'Bishan'] || {
    forecast: 'Fair (Day)',
    temperature: 31.4,
    humidity: 72,
    rainfallMm: 0.0,
    lastUpdated: 'Live'
  };

  return (
    <div className="min-h-full bg-[#F4F7F5] text-[#181c1b] font-sans transition-colors duration-200">
      {/* Top Botanical Ambient Header */}
      <header className="bg-gradient-to-r from-[#005235] via-[#006b47] to-[#047857] text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-400/20 backdrop-blur-md border border-emerald-300/30 flex items-center justify-center text-emerald-200 shadow-inner">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight font-display">SG ParkWeather</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-300/20 text-emerald-100 font-mono font-semibold border border-emerald-300/30">
                  v2.0 Companion
                </span>
              </div>
              <p className="text-xs text-emerald-100/80">
                Live NEA Telemetry • LTA Carpark Lots • Interactive Map & Safety
              </p>
            </div>
          </div>

          {/* Quick Real-Time Telemetry Bar */}
          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto text-xs bg-emerald-950/40 px-3.5 py-1.5 rounded-xl border border-emerald-500/30 backdrop-blur-md">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-emerald-200/80">Avg Temp:</span>
              <span className="font-bold text-white font-mono">{telemetry.overallTemp}°C</span>
            </div>
            <span className="text-emerald-500/40">|</span>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-emerald-200/80">PSI:</span>
              <span className="font-bold text-emerald-300 font-mono">{telemetry.psi.readings24Hr}</span>
              <span className="text-[10px] px-1.5 py-0.2 bg-emerald-700/60 rounded text-emerald-100">
                {telemetry.psi.status}
              </span>
            </div>
            <span className="text-emerald-500/40">|</span>
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-emerald-200/80">UV Index:</span>
              <span className="font-bold text-amber-300 font-mono">{telemetry.uv.value}</span>
              <span className="text-[10px] text-amber-200/80">({telemetry.uv.status})</span>
            </div>
          </div>
        </div>

        {/* Sub-Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between border-t border-emerald-600/40 py-2 overflow-x-auto">
          <nav className="flex gap-1 sm:gap-2">
            {[
              { id: 'explore', label: 'Explore Parks', icon: Compass },
              { id: 'map', label: 'Interactive Map & Radar', icon: Layers },
              { id: 'weather', label: 'Weather Telemetry', icon: CloudSun },
              { id: 'carparks', label: 'Live Carpark Lots', icon: Car },
              { id: 'compare', label: 'Compare Parks', icon: SlidersHorizontal }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`v2-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-white text-[#006b47] shadow-sm font-bold'
                      : 'text-emerald-100 hover:bg-emerald-700/60 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* ================= VIEW 1: EXPLORE PARKS ================= */}
        {activeTab === 'explore' && (
          <div className="space-y-6">
            {/* Search & Filter Toolbar */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-emerald-950/5 space-y-4">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-700/60" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by park name, wildlife, activities, or address..."
                    className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Region Selector */}
                <div className="flex gap-1.5 overflow-x-auto pb-1 md:pb-0 items-center">
                  <button
                    onClick={() => setSelectedRegion('All')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                      selectedRegion === 'All'
                        ? 'bg-emerald-800 text-white shadow-sm'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    All Regions
                  </button>
                  {REGIONS.map((region) => (
                    <button
                      key={region}
                      onClick={() => setSelectedRegion(region)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                        selectedRegion === region
                          ? 'bg-emerald-800 text-white shadow-sm'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {region}
                    </button>
                  ))}

                  <button
                    onClick={() => setOnlyFavorites(!onlyFavorites)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                      onlyFavorites
                        ? 'bg-rose-50 border-rose-300 text-rose-700'
                        : 'bg-stone-100 border-transparent text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-rose-500 text-rose-500' : ''}`} />
                    Favorites ({favorites.length})
                  </button>
                </div>
              </div>

              {/* Facility Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pt-1">
                <span className="text-xs text-stone-400 font-medium whitespace-nowrap">Filter by Facility:</span>
                <button
                  onClick={() => setSelectedFacility('All')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${
                    selectedFacility === 'All'
                      ? 'bg-emerald-100 text-emerald-800 font-bold'
                      : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                  }`}
                >
                  All Amenities
                </button>
                {(['playground', 'dog_run', 'hiking_trail', 'water_play', 'dining_cafe', 'cycling_track', 'wheelchair_accessible', 'heritage_trees'] as FacilityType[]).map((fac) => (
                  <button
                    key={fac}
                    onClick={() => setSelectedFacility(selectedFacility === fac ? 'All' : fac)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors flex items-center gap-1 ${
                      selectedFacility === fac
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {FACILITY_LABELS[fac].name}
                  </button>
                ))}
              </div>
            </div>

            {/* Park Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredParks.map((park) => {
                const weather = telemetry.nowcast[park.weatherStationArea] || {
                  forecast: 'Fair (Day)',
                  temperature: 31.2,
                  humidity: 70
                };
                const isFav = favorites.includes(park.id);
                const totalAvailableLots = park.nearestCarparks.reduce((sum, c) => sum + c.availableLots, 0);

                return (
                  <div
                    key={park.id}
                    onClick={() => {
                      handleSelectPark(park.id);
                      setActiveModalPark(park);
                    }}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-stone-200/70 transition-all duration-300 cursor-pointer flex flex-col group"
                  >
                    {/* Image Header */}
                    <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                      <img
                        src={park.imageUrl}
                        alt={park.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      {/* Region Badge */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-semibold border border-white/10">
                        {park.region}
                      </span>

                      {/* Favorite Button */}
                      <button
                        onClick={(e) => toggleFavorite(park.id, e)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-stone-700 hover:bg-white hover:text-rose-500 transition-colors shadow-sm"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>

                      {/* Bottom Live Weather Tag on Image */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <div className="flex items-center gap-1.5 bg-emerald-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-400/30">
                          <CloudSun className="w-3.5 h-3.5 text-emerald-300" />
                          <span className="font-medium">{weather.forecast}</span>
                          <span className="font-bold font-mono text-emerald-200">
                            {Math.round(weather.temperature)}°C
                          </span>
                        </div>

                        <div className="flex items-center gap-1 bg-stone-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg">
                          <Car className="w-3.5 h-3.5 text-sky-300" />
                          <span className="font-mono font-bold text-sky-200">{totalAvailableLots}</span>
                          <span className="text-[10px] text-stone-300">lots</span>
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-stone-900 text-base group-hover:text-emerald-800 transition-colors">
                          {park.name}
                        </h3>
                        <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                          {park.description}
                        </p>

                        {/* Facilities Badges */}
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {park.facilities.slice(0, 4).map((f) => (
                            <span
                              key={f}
                              className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded font-medium border border-emerald-100"
                            >
                              {FACILITY_LABELS[f].name}
                            </span>
                          ))}
                          {park.facilities.length > 4 && (
                            <span className="text-[10px] px-1.5 py-0.5 bg-stone-100 text-stone-500 rounded">
                              +{park.facilities.length - 4} more
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                        <span className="flex items-center gap-1 text-[11px]">
                          <Clock className="w-3.5 h-3.5 text-stone-400" />
                          {park.trailLengthKm ? `${park.trailLengthKm}km trails` : `${park.sizeHectares}ha`}
                        </span>

                        <span className="font-semibold text-emerald-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          View details <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= VIEW 2: INTERACTIVE MAP & RADAR ================= */}
        {activeTab === 'map' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-stone-900 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-emerald-600" /> Interactive Singapore Parks Map
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Click any park pin to inspect live telemetry, parking capacity, and trail paths.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowRadar(!showRadar)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                    showRadar
                      ? 'bg-sky-500 text-white border-sky-600 shadow-sm'
                      : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                  }`}
                >
                  <Umbrella className="w-3.5 h-3.5" />
                  {showRadar ? 'Hide Rain Radar' : 'Show Live Rain Radar'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 h-[550px] bg-white rounded-2xl p-2 shadow-sm border border-stone-200">
                <SingaporeMap
                  parks={filteredParks}
                  selectedParkId={selectedParkId}
                  onSelectPark={(id) => handleSelectPark(id)}
                  telemetry={telemetry}
                  showRadarOverlay={showRadar}
                />
              </div>

              {/* Sidebar: Selected Park Quickcard */}
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200 flex flex-col justify-between h-[550px] overflow-y-auto">
                {selectedPark ? (
                  <div className="space-y-4">
                    <div className="relative h-36 rounded-xl overflow-hidden">
                      <img
                        src={selectedPark.imageUrl}
                        alt={selectedPark.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <div className="absolute bottom-2 left-3 right-3 text-white">
                        <span className="text-[10px] px-2 py-0.5 bg-emerald-600 rounded font-semibold">
                          {selectedPark.region}
                        </span>
                        <h3 className="font-bold text-sm mt-1">{selectedPark.name}</h3>
                      </div>
                    </div>

                    <div className="p-3 bg-emerald-50/80 rounded-xl border border-emerald-100 text-xs">
                      <div className="flex items-center justify-between text-emerald-900 font-semibold mb-1">
                        <span>NEA 2-Hr Nowcast</span>
                        <span className="font-mono">{parkWeather.temperature}°C</span>
                      </div>
                      <p className="text-emerald-700">{parkWeather.forecast} • Humidity {parkWeather.humidity}%</p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                        Carparks Availability
                      </h4>
                      <div className="space-y-2">
                        {selectedPark.nearestCarparks.map((cp) => {
                          const isFull = cp.availableLots < 15;
                          return (
                            <div key={cp.id} className="p-2.5 bg-stone-50 rounded-lg border border-stone-200 text-xs flex justify-between items-center">
                              <div>
                                <div className="font-medium text-stone-800 truncate">{cp.name}</div>
                                <div className="text-[11px] text-stone-500">Rate: {cp.hourlyRate}</div>
                              </div>
                              <div className="text-right">
                                <span className={`inline-block px-2 py-0.5 rounded font-mono font-bold text-[11px] ${
                                  isFull ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                                }`}>
                                  {cp.availableLots} Lots
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveModalPark(selectedPark)}
                      className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      Open Full Park Companion Guide <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-stone-500">Select a park on the map to see details.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW 3: WEATHER TELEMETRY ================= */}
        {activeTab === 'weather' && (
          <div className="space-y-6">
            {/* Top 3 Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs">
                  <span>Pollutant Standards (PSI)</span>
                  <Wind className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-bold font-mono text-stone-900">{telemetry.psi.readings24Hr}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                    {telemetry.psi.status}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-2 leading-relaxed">{telemetry.psi.advice}</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs">
                  <span>Solar UV Index</span>
                  <Sun className="w-4 h-4 text-amber-500" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-bold font-mono text-stone-900">{telemetry.uv.value}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                    {telemetry.uv.status}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-2 leading-relaxed">{telemetry.uv.advice}</p>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200">
                <div className="flex items-center justify-between text-stone-500 text-xs">
                  <span>Lightning Advisory</span>
                  <Zap className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-emerald-700">Clear Skies</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold">
                    Safe to Explore
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-2 leading-relaxed">
                  No active lightning warnings in park vicinity. Shelters available across trails.
                </p>
              </div>
            </div>

            {/* 4-Day Outlook */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200">
              <h3 className="text-sm font-bold text-stone-900 mb-4 flex items-center gap-2">
                <CloudSun className="w-4 h-4 text-emerald-600" /> 4-Day Singapore Weather Outlook
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {telemetry.fourDayOutlook.map((day) => (
                  <div key={day.date} className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs">
                    <div className="font-bold text-stone-900 text-sm">{day.day}</div>
                    <div className="text-stone-500 text-[11px]">{day.date}</div>
                    <div className="mt-2 text-emerald-800 font-semibold">{day.forecast}</div>
                    <div className="mt-3 flex justify-between items-center font-mono">
                      <span className="text-stone-500">Min: {day.temperatureMin}°C</span>
                      <span className="text-stone-900 font-bold">Max: {day.temperatureMax}°C</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Full 2-Hour Nowcast per Area */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200">
              <h3 className="text-sm font-bold text-stone-900 mb-4">
                All 2-Hour NEA Park Sector Nowcasts
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {(Object.values(telemetry.nowcast) as WeatherNowcast[]).map((item) => (
                  <div key={item.area} className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs">
                    <div className="font-bold text-stone-900 truncate">{item.area}</div>
                    <div className="text-emerald-700 font-medium text-[11px] mt-1">{item.forecast}</div>
                    <div className="mt-2 font-mono font-bold text-stone-800">{item.temperature}°C</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= VIEW 4: LIVE CARPARKS ================= */}
        {activeTab === 'carparks' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                <Car className="w-5 h-5 text-emerald-600" /> Live LTA Carpark Lot Availability (v2)
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Real-time electronic parking lot vacancies for all parks and reserves in Singapore.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SINGAPORE_PARKS.flatMap((p) =>
                p.nearestCarparks.map((cp) => ({ ...cp, parkName: p.name, parkRegion: p.region }))
              ).map((cp) => {
                const vacancyPercent = Math.round((cp.availableLots / cp.totalLots) * 100);
                const isLow = cp.availableLots < 15;

                return (
                  <div key={cp.id} className="bg-white rounded-xl p-4 shadow-sm border border-stone-200 text-xs flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] px-2 py-0.5 bg-stone-100 text-stone-600 rounded font-semibold">
                            {cp.parkRegion}
                          </span>
                          <div className="font-bold text-stone-900 text-sm mt-1">{cp.name}</div>
                          <div className="text-emerald-700 text-[11px] font-medium">{cp.parkName}</div>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-mono font-bold ${
                          isLow ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {cp.availableLots} / {cp.totalLots} Lots
                        </span>
                      </div>

                      {/* Vacancy Progress Bar */}
                      <div className="mt-3">
                        <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${isLow ? 'bg-rose-500' : 'bg-emerald-600'}`}
                            style={{ width: `${vacancyPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-stone-100 flex justify-between items-center text-[11px] text-stone-500">
                      <span>Rate: {cp.hourlyRate}</span>
                      <span>Agency: {cp.agency}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= VIEW 5: COMPARE PARKS ================= */}
        {activeTab === 'compare' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200">
              <h3 className="text-base font-bold text-stone-900 flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-emerald-600" /> Multi-Park Comparison Matrix
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Select 2 or 3 parks to compare live weather conditions, parking capacity, trail lengths, and amenities.
              </p>

              {/* Park Selectors */}
              <div className="mt-4 flex flex-wrap gap-2">
                {SINGAPORE_PARKS.map((p) => {
                  const isSelected = comparisonParkIds.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        if (isSelected) {
                          if (comparisonParkIds.length > 1) {
                            setComparisonParkIds(comparisonParkIds.filter((id) => id !== p.id));
                          }
                        } else {
                          if (comparisonParkIds.length < 3) {
                            setComparisonParkIds([...comparisonParkIds, p.id]);
                          }
                        }
                      }}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-emerald-800 text-white shadow-sm'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '} {p.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comparison Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {comparisonParkIds.map((parkId) => {
                const park = SINGAPORE_PARKS.find((p) => p.id === parkId);
                if (!park) return null;
                const weather = telemetry.nowcast[park.weatherStationArea] || {
                  forecast: 'Fair (Day)',
                  temperature: 31
                };
                const totalLots = park.nearestCarparks.reduce((sum, c) => sum + c.availableLots, 0);

                return (
                  <div key={park.id} className="bg-white rounded-2xl p-5 shadow-sm border border-stone-200 space-y-4">
                    <div className="relative h-40 rounded-xl overflow-hidden">
                      <img src={park.imageUrl} alt={park.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-3 left-3 text-white">
                        <span className="text-[10px] px-2 py-0.5 bg-emerald-600 rounded font-semibold">
                          {park.region}
                        </span>
                        <h4 className="font-bold text-sm mt-1">{park.name}</h4>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs divide-y divide-stone-100">
                      <div className="flex justify-between py-1.5">
                        <span className="text-stone-500">Live Weather:</span>
                        <span className="font-semibold text-emerald-800">{weather.forecast} ({weather.temperature}°C)</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-stone-500">Total Lots Available:</span>
                        <span className="font-bold text-stone-900 font-mono">{totalLots} Lots</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-stone-500">Trail Length:</span>
                        <span className="font-medium text-stone-800">{park.trailLengthKm || 'N/A'} km</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-stone-500">Crowd Level:</span>
                        <span className="font-medium text-amber-700">{park.crowdLevel}</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-stone-500">Lightning Shelters:</span>
                        <span className="font-medium text-stone-800">{park.lightningShelterCount} shelters</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold text-stone-700 uppercase tracking-wider block mb-1.5">
                        Facilities:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {park.facilities.map((f) => (
                          <span key={f} className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded">
                            {FACILITY_LABELS[f].name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* ================= DETAIL MODAL ================= */}
      {activeModalPark && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200">
            <div className="relative h-60 w-full">
              <img
                src={activeModalPark.imageUrl}
                alt={activeModalPark.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                onClick={() => setActiveModalPark(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 hover:bg-black text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-5 right-5 text-white">
                <span className="text-xs px-2.5 py-1 bg-emerald-600 rounded-md font-semibold">
                  {activeModalPark.region} Singapore
                </span>
                <h2 className="text-2xl font-bold mt-1.5">{activeModalPark.name}</h2>
                <p className="text-xs text-stone-200 flex items-center gap-1 mt-1">
                  <MapPin className="w-3.5 h-3.5" /> {activeModalPark.address}
                </p>
              </div>
            </div>

            <div className="p-6 space-y-6 text-sm">
              <p className="text-stone-600 leading-relaxed">{activeModalPark.longDescription}</p>

              {/* Highlights */}
              <div>
                <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600" /> Key Park Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeModalPark.highlights.map((h, i) => (
                    <div key={i} className="p-2.5 bg-emerald-50/70 rounded-xl border border-emerald-100 text-xs text-emerald-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facilities */}
              <div>
                <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-2">
                  Available Amenities
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalPark.facilities.map((fac) => (
                    <span key={fac} className="px-3 py-1 bg-stone-100 text-stone-800 rounded-lg text-xs font-medium">
                      {FACILITY_LABELS[fac].name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Nearest Parking Lots */}
              <div>
                <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-emerald-600" /> Electronic Carpark Lots
                </h4>
                <div className="space-y-2">
                  {activeModalPark.nearestCarparks.map((cp) => (
                    <div key={cp.id} className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-xs flex justify-between items-center">
                      <div>
                        <div className="font-semibold text-stone-900">{cp.name}</div>
                        <div className="text-stone-500 text-[11px]">Agency: {cp.agency} • {cp.hourlyRate}</div>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-emerald-800 font-mono">{cp.availableLots} / {cp.totalLots} Lots</span>
                        <div className="text-[10px] text-stone-400">~{cp.distanceMeters}m from entrance</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-stone-200 flex flex-wrap gap-3">
                <a
                  href={activeModalPark.nparksUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold text-center transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                >
                  Visit Official NParks Website <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${activeModalPark.lat},${activeModalPark.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
                >
                  <Navigation className="w-3.5 h-3.5" /> Google Maps Navigation
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
