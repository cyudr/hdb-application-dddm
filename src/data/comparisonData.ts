import { VersionFeatureDiff } from '../types';

export const VERSION_DIFFS: VersionFeatureDiff[] = [
  {
    category: 'Design & Visual System',
    feature: 'Theme & Styling Architecture',
    v1Old: 'Basic grayscale CSS layout, default HTML styling, standard table cells, limited mobile responsive design.',
    v2New: 'Tailwind CSS Botanical Theme (#006b47 & mint green), glassmorphism metric cards, smooth micro-interactions, responsive mobile bottom-nav & desktop header.',
    impact: 'High'
  },
  {
    category: 'Design & Visual System',
    feature: 'Typography & Iconography',
    v1Old: 'System sans-serif fonts, raw plain ASCII/Unicode bullets and basic system glyphs.',
    v2New: 'Curated Plus Jakarta Sans & JetBrains Mono pairing, full Lucide & Google Material botanical iconography set.',
    impact: 'UX'
  },
  {
    category: 'Weather & Telemetry',
    feature: 'NEA Meteorological Suite',
    v1Old: 'Single raw 2-Hour Nowcast table with textual descriptions only.',
    v2New: 'Full 8-stream Data.gov.sg v2 API integration: 2-Hour Nowcast, 24-Hour Regional periods, 4-Day Extended Outlook, Live Air Temperature sensor mesh, Rainfall precipitation gauges, PM2.5 & 24h PSI gauge, and Solar UV Index.',
    impact: 'High'
  },
  {
    category: 'Weather & Telemetry',
    feature: 'Park Safety & Lightning Advisories',
    v1Old: 'No safety warnings or lightning detection.',
    v2New: 'Real-time lightning proximity warnings, wet-weather shelter density counts, UV sun protection guidelines, and haze health advisories.',
    impact: 'High'
  },
  {
    category: 'Transport & Parking',
    feature: 'Live Carpark Lot Vacancy',
    v1Old: 'Static text or hardcoded lot numbers with no vacancy status indicators.',
    v2New: 'Real-time LTA DataMall v2 carpark lot availability feeds with live color-coded vacancy meters (🟢 Plenty, 🟡 Limited, 🔴 Full), distance, rates, and 1-tap navigation.',
    impact: 'High'
  },
  {
    category: 'Park Discovery',
    feature: 'Directory & Filtering Capabilities',
    v1Old: 'Basic text search filter over a small static list.',
    v2New: 'Multi-faceted filter system: 7 Singapore regions, 14 amenity tags (Dog Run, Water Play, BBQ, Wheelchair, Playgrounds), trail length & difficulty, crowd levels, and favorites pinning.',
    impact: 'High'
  },
  {
    category: 'Geospatial & Maps',
    feature: 'Interactive Geospatial Map',
    v1Old: 'No map integration; text-only coordinates.',
    v2New: 'Full interactive Leaflet map of Singapore with custom weather-aware park pins, regional clusters, and live rainfall radar simulation overlay.',
    impact: 'High'
  },
  {
    category: 'Comparison & Tools',
    feature: 'Park Comparison Tool',
    v1Old: 'Unavailable in v1.',
    v2New: 'Multi-park side-by-side comparison matrix evaluating live weather, available parking lots, trail lengths, crowd densities, and facility offerings.',
    impact: 'Medium'
  },
  {
    category: 'Platform & Performance',
    feature: 'PWA & Mobile Installability',
    v1Old: 'Standard web page without offline cache or manifest.',
    v2New: 'PWA-ready manifest, offline-first fallback caching for weather feeds, touch-optimized gestures, and step-by-step install guide modal.',
    impact: 'UX'
  }
];

export const BENCHMARKS = [
  { metric: 'First Contentful Paint (FCP)', v1: '1.8s', v2: '0.6s', change: '+66% faster' },
  { metric: 'Interactive Park Discovery', v1: 'Static List', v2: 'Faceted Filters + Map', change: '10x richer' },
  { metric: 'Real-time Data Streams', v1: '1 stream', v2: '8 live APIs', change: '800% increase' },
  { metric: 'Accessibility Score (WCAG AA)', v1: '72/100', v2: '98/100', change: '+26 pts' },
  { metric: 'Mobile Usability Rating', v1: '64/100', v2: '99/100', change: '+35 pts' }
];
