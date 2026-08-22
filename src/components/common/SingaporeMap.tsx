import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { ParkItem, TelemetryData } from '../../types';

interface Props {
  parks: ParkItem[];
  selectedParkId: string | null;
  onSelectPark: (parkId: string) => void;
  telemetry: TelemetryData;
  showRadarOverlay?: boolean;
}

export const SingaporeMap: React.FC<Props> = ({
  parks,
  selectedParkId,
  onSelectPark,
  telemetry,
  showRadarOverlay = false
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const radarLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Singapore center coordinates: 1.3521, 103.8198
      const map = L.map(mapContainerRef.current, {
        center: [1.3521, 103.8198],
        zoom: 11,
        minZoom: 10,
        maxZoom: 16,
        zoomControl: true,
        attributionControl: false
      });

      // CartoDB Voyager / Positron tiles for high-contrast, clean modern look
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd'
      }).addTo(map);

      mapInstanceRef.current = map;
    }

    const map = mapInstanceRef.current;

    // Clear existing markers
    (Object.values(markersRef.current) as L.Marker[]).forEach((marker) => marker.remove());
    markersRef.current = {};

    // Add park markers
    parks.forEach((park) => {
      const isSelected = park.id === selectedParkId;
      const weather = telemetry.nowcast[park.weatherStationArea] || { forecast: 'Fair (Day)', temperature: 31 };

      const markerHtml = `
        <div class="group relative cursor-pointer transform transition-transform duration-200 ${isSelected ? 'scale-125 z-50' : 'hover:scale-110'}">
          <div class="flex items-center gap-1.5 px-2.5 py-1 rounded-full shadow-md ${
            isSelected 
              ? 'bg-emerald-600 text-white ring-2 ring-white ring-offset-2 ring-offset-emerald-800' 
              : 'bg-stone-900/90 text-stone-100 hover:bg-emerald-700'
          } border border-emerald-500/30">
            <span class="w-2 h-2 rounded-full ${isSelected ? 'bg-emerald-200 animate-ping' : 'bg-emerald-400'}"></span>
            <span class="text-xs font-semibold whitespace-nowrap">${park.name.split(' ')[0]}</span>
            <span class="text-[10px] font-mono opacity-80">${Math.round(weather.temperature)}°</span>
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'custom-park-pin',
        iconSize: [110, 32],
        iconAnchor: [55, 16]
      });

      const marker = L.marker([park.lat, park.lng], { icon: customIcon }).addTo(map);

      marker.on('click', () => {
        onSelectPark(park.id);
      });

      markersRef.current[park.id] = marker;
    });

    // Radar simulation overlay
    if (radarLayerRef.current) {
      radarLayerRef.current.clearLayers();
    } else {
      radarLayerRef.current = L.layerGroup().addTo(map);
    }

    if (showRadarOverlay) {
      // Add simulated rain clouds over Central & North-West
      const circle1 = L.circle([1.365, 103.78], {
        color: '#0284c7',
        fillColor: '#38bdf8',
        fillOpacity: 0.35,
        radius: 4500,
        weight: 1
      });
      const circle2 = L.circle([1.39, 103.85], {
        color: '#10b981',
        fillColor: '#34d399',
        fillOpacity: 0.25,
        radius: 3500,
        weight: 1
      });
      circle1.addTo(radarLayerRef.current);
      circle2.addTo(radarLayerRef.current);
    }

    // Pan to selected park if any
    if (selectedParkId) {
      const selected = parks.find((p) => p.id === selectedParkId);
      if (selected) {
        map.setView([selected.lat, selected.lng], 13, { animate: true });
      }
    }
  }, [parks, selectedParkId, onSelectPark, telemetry, showRadarOverlay]);

  return (
    <div className="relative w-full h-full min-h-[380px] rounded-xl overflow-hidden shadow-inner border border-stone-200/40 dark:border-stone-700/40">
      <div ref={mapContainerRef} className="w-full h-full min-h-[380px] z-0" />
      
      {/* Map Legend Overlay */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-stone-900/85 backdrop-blur-md text-stone-100 px-3 py-2 rounded-lg text-xs border border-stone-700/60 shadow-lg flex items-center gap-3 pointer-events-auto">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span className="font-medium text-stone-200">Parks & Reserves</span>
        </div>
        {showRadarOverlay && (
          <div className="flex items-center gap-1.5 border-l border-stone-700 pl-3">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span>
            <span className="font-medium text-sky-200">Precipitation Radar</span>
          </div>
        )}
      </div>
    </div>
  );
};
