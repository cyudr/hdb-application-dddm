import React, { useState } from 'react';
import { SINGAPORE_PARKS } from '../../data/parks';
import { TelemetryData, WeatherNowcast } from '../../types';
import { Search, MapPin, ExternalLink, Car, Cloud, Info } from 'lucide-react';

interface Props {
  telemetry: TelemetryData;
  selectedParkId?: string | null;
  onSelectPark?: (parkId: string) => void;
}

export const ClassicApp: React.FC<Props> = ({
  telemetry,
  selectedParkId: externalSelectedParkId,
  onSelectPark: externalOnSelectPark
}) => {
  const [internalSelectedParkId, setInternalSelectedParkId] = useState<string | null>(
    externalSelectedParkId || SINGAPORE_PARKS[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'parks' | 'weather' | 'carparks'>('parks');

  const selectedParkId = externalSelectedParkId !== undefined ? externalSelectedParkId : internalSelectedParkId;
  const handleSelectPark = (id: string) => {
    if (externalOnSelectPark) {
      externalOnSelectPark(id);
    } else {
      setInternalSelectedParkId(id);
    }
  };

  const filteredParks = SINGAPORE_PARKS.filter((park) =>
    park.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    park.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedPark = SINGAPORE_PARKS.find((p) => p.id === selectedParkId) || SINGAPORE_PARKS[0];
  const parkWeather = telemetry.nowcast[selectedPark?.weatherStationArea || 'Bishan'] || {
    forecast: 'Fair (Day)',
    temperature: 31,
    humidity: 75
  };

  return (
    <div className="min-h-full bg-gray-100 text-gray-800 font-sans p-4 sm:p-6 transition-colors duration-200">
      {/* V1 Classic Banner */}
      <div className="max-w-5xl mx-auto mb-6 bg-white border border-gray-300 rounded-md p-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-200 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-gray-700 text-white text-xs px-2 py-0.5 rounded font-mono font-bold">
                VERSION 1.0 (CLASSIC)
              </span>
              <h1 className="text-xl font-bold text-gray-900">SG Park Weather & Carpark Query</h1>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Original student release (Group 2) • Standard 2-Hr Forecast & Basic Carpark Listing
            </p>
          </div>
          <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded border border-gray-200">
            <span className="font-semibold">Station Area:</span> {selectedPark?.weatherStationArea} | 
            <span className="ml-1 font-semibold">Status:</span> {parkWeather.forecast} ({parkWeather.temperature}°C)
          </div>
        </div>

        {/* V1 Navigation Tabs */}
        <div className="flex gap-2 mt-3 text-sm">
          <button
            id="v1-tab-parks"
            onClick={() => setSelectedTab('parks')}
            className={`px-3 py-1.5 rounded font-medium ${
              selectedTab === 'parks'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Parks Directory
          </button>
          <button
            id="v1-tab-weather"
            onClick={() => setSelectedTab('weather')}
            className={`px-3 py-1.5 rounded font-medium ${
              selectedTab === 'weather'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Raw 2-Hr Forecast Table
          </button>
          <button
            id="v1-tab-carparks"
            onClick={() => setSelectedTab('carparks')}
            className={`px-3 py-1.5 rounded font-medium ${
              selectedTab === 'carparks'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Carpark Availability
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {selectedTab === 'parks' && (
          <>
            {/* Left Column: Park List */}
            <div className="bg-white border border-gray-300 rounded-md p-4 shadow-sm h-fit">
              <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Search className="w-4 h-4" /> Search Parks
              </h2>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type park name or region..."
                className="w-full px-3 py-1.5 border border-gray-300 rounded text-sm mb-3 focus:outline-none focus:border-blue-500"
              />

              <div className="space-y-1.5 max-h-[500px] overflow-y-auto">
                {filteredParks.map((park) => {
                  const isSelected = park.id === selectedParkId;
                  return (
                    <button
                      key={park.id}
                      onClick={() => handleSelectPark(park.id)}
                      className={`w-full text-left p-2.5 rounded text-sm transition-colors border ${
                        isSelected
                          ? 'bg-blue-50 border-blue-400 text-blue-900 font-semibold'
                          : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="truncate">{park.name}</span>
                        <span className="text-[11px] px-1.5 py-0.5 bg-gray-200 rounded text-gray-600">
                          {park.region}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 2 Columns: Park Details */}
            <div className="md:col-span-2 space-y-4">
              <div className="bg-white border border-gray-300 rounded-md p-5 shadow-sm">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{selectedPark.name}</h2>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5" /> {selectedPark.address}
                    </p>
                  </div>
                  <a
                    href={selectedPark.nparksUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-600 hover:underline flex items-center gap-1 bg-blue-50 px-2.5 py-1 rounded border border-blue-200"
                  >
                    NParks Official <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded text-xs leading-relaxed text-gray-700">
                  {selectedPark.description}
                </div>

                {/* Basic Metrics Table in v1 */}
                <div className="mt-4 border border-gray-200 rounded overflow-hidden">
                  <table className="w-full text-left text-xs border-collapse">
                    <tbody>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <td className="p-2 font-semibold text-gray-600 w-1/3">Region</td>
                        <td className="p-2 text-gray-800">{selectedPark.region}</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="p-2 font-semibold text-gray-600">Size</td>
                        <td className="p-2 text-gray-800">{selectedPark.sizeHectares} Hectares</td>
                      </tr>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <td className="p-2 font-semibold text-gray-600">Opening Hours</td>
                        <td className="p-2 text-gray-800">{selectedPark.openingHours}</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="p-2 font-semibold text-gray-600">Current Forecast (NEA)</td>
                        <td className="p-2 text-gray-800">
                          <span className="font-semibold text-blue-700">{parkWeather.forecast}</span> ({parkWeather.temperature}°C, {parkWeather.humidity}% humidity)
                        </td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="p-2 font-semibold text-gray-600">Coordinates</td>
                        <td className="p-2 text-gray-800 font-mono">
                          {selectedPark.lat.toFixed(4)}° N, {selectedPark.lng.toFixed(4)}° E
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Basic Carparks */}
                <div className="mt-4">
                  <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Car className="w-3.5 h-3.5" /> Nearest Carparks (Basic List)
                  </h3>
                  <div className="space-y-2">
                    {selectedPark.nearestCarparks.map((cp) => (
                      <div key={cp.id} className="p-2.5 bg-gray-50 border border-gray-200 rounded text-xs flex justify-between items-center">
                        <div>
                          <div className="font-medium text-gray-800">{cp.name}</div>
                          <div className="text-gray-500 text-[11px]">Agency: {cp.agency} • Rate: {cp.hourlyRate}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-gray-900">{cp.availableLots} / {cp.totalLots} Lots</div>
                          <div className="text-[10px] text-gray-500">~{cp.distanceMeters}m away</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {selectedTab === 'weather' && (
          <div className="md:col-span-3 bg-white border border-gray-300 rounded-md p-5 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Cloud className="w-4 h-4 text-blue-600" /> NEA 2-Hour Nowcast Raw Table
            </h2>
            <div className="overflow-x-auto border border-gray-200 rounded">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-gray-100 border-b border-gray-200 text-gray-700">
                  <tr>
                    <th className="p-2.5 font-semibold">Area / Town</th>
                    <th className="p-2.5 font-semibold">Forecast Condition</th>
                    <th className="p-2.5 font-semibold">Temperature (°C)</th>
                    <th className="p-2.5 font-semibold">Humidity (%)</th>
                    <th className="p-2.5 font-semibold">Last Checked</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {(Object.values(telemetry.nowcast) as WeatherNowcast[]).map((item) => (
                    <tr key={item.area} className="hover:bg-gray-50">
                      <td className="p-2.5 font-medium text-gray-900">{item.area}</td>
                      <td className="p-2.5 text-blue-700 font-medium">{item.forecast}</td>
                      <td className="p-2.5 font-mono">{item.temperature}°C</td>
                      <td className="p-2.5 font-mono">{item.humidity}%</td>
                      <td className="p-2.5 text-gray-500 text-[11px]">{item.lastUpdated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedTab === 'carparks' && (
          <div className="md:col-span-3 bg-white border border-gray-300 rounded-md p-5 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Car className="w-4 h-4 text-blue-600" /> All Park Carparks Overview
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {SINGAPORE_PARKS.flatMap((p) =>
                p.nearestCarparks.map((cp) => ({ ...cp, parkName: p.name }))
              ).map((cp) => (
                <div key={cp.id} className="p-3 bg-gray-50 border border-gray-200 rounded text-xs">
                  <div className="text-[11px] font-semibold text-blue-600 truncate">{cp.parkName}</div>
                  <div className="font-bold text-gray-900 mt-0.5 truncate">{cp.name}</div>
                  <div className="mt-2 flex justify-between items-center text-gray-600">
                    <span>Available:</span>
                    <span className="font-bold font-mono text-gray-900">{cp.availableLots} / {cp.totalLots}</span>
                  </div>
                  <div className="mt-1 text-[11px] text-gray-500">Rate: {cp.hourlyRate}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* V1 Footer */}
      <div className="max-w-5xl mx-auto mt-8 pt-4 border-t border-gray-300 text-center text-xs text-gray-500 flex items-center justify-center gap-1">
        <Info className="w-3.5 h-3.5" /> SG Park v1.0 • Built with HTML/CSS & Data.gov.sg API
      </div>
    </div>
  );
};
