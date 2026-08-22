export type AppVersion = 'v1' | 'v2' | 'split' | 'changelog' | 'live-embed';
export type DevicePreview = 'responsive' | 'desktop' | 'tablet' | 'mobile';

export type ParkRegion = 'Central' | 'North' | 'South' | 'East' | 'West' | 'North-East' | 'Islands';

export type FacilityType = 
  | 'playground'
  | 'dog_run'
  | 'hiking_trail'
  | 'dining_cafe'
  | 'water_play'
  | 'fitness_area'
  | 'shelter'
  | 'toilets'
  | 'barbecue_pit'
  | 'cycling_track'
  | 'fishing_spot'
  | 'bird_watching'
  | 'wheelchair_accessible'
  | 'heritage_trees'
  | 'camping';

export interface ParkCarpark {
  id: string;
  name: string;
  agency: 'NParks' | 'HDB' | 'URA' | 'LTA';
  totalLots: number;
  availableLots: number;
  hourlyRate: string;
  distanceMeters: number;
}

export interface ParkItem {
  id: string;
  name: string;
  region: ParkRegion;
  address: string;
  description: string;
  longDescription: string;
  lat: number;
  lng: number;
  openingHours: string;
  sizeHectares: number;
  imageUrl: string;
  nparksUrl: string;
  facilities: FacilityType[];
  nearestCarparks: ParkCarpark[];
  trailLengthKm?: number;
  difficulty?: 'Easy' | 'Moderate' | 'Challenging';
  lightningShelterCount: number;
  crowdLevel: 'Low' | 'Moderate' | 'High';
  highlights: string[];
  weatherStationArea: string; // matches NEA 2-hr forecast area
}

export interface WeatherNowcast {
  area: string;
  forecast: string;
  icon: string;
  temperature: number;
  humidity: number;
  rainfallMm: number;
  lastUpdated: string;
}

export interface Weather24Hr {
  temperatureMin: number;
  temperatureMax: number;
  humidityMin: number;
  humidityMax: number;
  generalForecast: string;
  regions: {
    north: string;
    south: string;
    east: string;
    west: string;
    central: string;
  };
}

export interface Weather4Day {
  date: string;
  day: string;
  forecast: string;
  temperatureMin: number;
  temperatureMax: number;
  humidityMin: number;
  humidityMax: number;
}

export interface PSIStatus {
  readings24Hr: number;
  readings3Hr: number;
  pm25: number;
  status: 'Good' | 'Moderate' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';
  advice: string;
}

export interface UVStatus {
  value: number;
  status: 'Low' | 'Moderate' | 'High' | 'Very High' | 'Extreme';
  advice: string;
}

export interface TelemetryData {
  nowcast: Record<string, WeatherNowcast>;
  regional24Hr: Weather24Hr;
  fourDayOutlook: Weather4Day[];
  psi: PSIStatus;
  uv: UVStatus;
  overallTemp: number;
  overallCondition: string;
  lightningAlertActive: boolean;
  rainRadarTimestamp: string;
  dataSource: 'live' | 'cached';
}

export interface VersionFeatureDiff {
  category: string;
  feature: string;
  v1Old: string;
  v2New: string;
  impact: 'High' | 'Medium' | 'UX' | 'Data';
}
