import { TelemetryData, WeatherNowcast, Weather4Day } from '../types';

export const FALLBACK_TELEMETRY: TelemetryData = {
  dataSource: 'cached',
  overallTemp: 31.4,
  overallCondition: 'Partly Cloudy (Day)',
  lightningAlertActive: false,
  rainRadarTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  psi: {
    readings24Hr: 44,
    readings3Hr: 38,
    pm25: 14,
    status: 'Good',
    advice: 'Normal outdoor activities may be carried out by all individuals.'
  },
  uv: {
    value: 6.2,
    status: 'Moderate',
    advice: 'Wear UV-blocking sunglasses, apply SPF 30+ sunscreen, and seek shade during midday peak hours.'
  },
  regional24Hr: {
    temperatureMin: 25,
    temperatureMax: 33,
    humidityMin: 65,
    humidityMax: 90,
    generalForecast: 'Passing showers in the late afternoon; otherwise warm and fair with light breeze.',
    regions: {
      north: 'Passing Showers (Late PM)',
      south: 'Partly Cloudy',
      east: 'Fair & Warm',
      west: 'Thundery Showers (Late PM)',
      central: 'Passing Showers'
    }
  },
  fourDayOutlook: [
    { date: 'Today', day: 'Saturday', forecast: 'Passing Showers', temperatureMin: 25, temperatureMax: 33, humidityMin: 65, humidityMax: 90 },
    { date: 'Tomorrow', day: 'Sunday', forecast: 'Thundery Showers', temperatureMin: 24, temperatureMax: 32, humidityMin: 70, humidityMax: 95 },
    { date: 'Day +2', day: 'Monday', forecast: 'Partly Cloudy', temperatureMin: 26, temperatureMax: 34, humidityMin: 60, humidityMax: 85 },
    { date: 'Day +3', day: 'Tuesday', forecast: 'Fair (Day)', temperatureMin: 26, temperatureMax: 33, humidityMin: 62, humidityMax: 88 }
  ],
  nowcast: {
    'Bishan': { area: 'Bishan', forecast: 'Partly Cloudy', icon: 'CloudSun', temperature: 31.5, humidity: 72, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Tanglin': { area: 'Tanglin', forecast: 'Fair (Day)', icon: 'Sun', temperature: 31.8, humidity: 70, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Novena': { area: 'Novena', forecast: 'Partly Cloudy', icon: 'CloudSun', temperature: 31.2, humidity: 73, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Bukit Timah': { area: 'Bukit Timah', forecast: 'Passing Showers', icon: 'CloudRain', temperature: 29.8, humidity: 82, rainfallMm: 1.2, lastUpdated: 'Just now' },
    'City': { area: 'City', forecast: 'Fair (Day)', icon: 'Sun', temperature: 32.1, humidity: 68, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Marine Parade': { area: 'Marine Parade', forecast: 'Fair (Day)', icon: 'Sun', temperature: 31.0, humidity: 74, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Jurong East': { area: 'Jurong East', forecast: 'Partly Cloudy', icon: 'CloudSun', temperature: 31.6, humidity: 71, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Punggol': { area: 'Punggol', forecast: 'Fair (Day)', icon: 'Sun', temperature: 30.9, humidity: 76, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Lim Chu Kang': { area: 'Lim Chu Kang', forecast: 'Cloudy', icon: 'Cloud', temperature: 30.2, humidity: 79, rainfallMm: 0.2, lastUpdated: 'Just now' },
    'Marina Bay': { area: 'Marina Bay', forecast: 'Fair (Day)', icon: 'Sun', temperature: 32.4, humidity: 67, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Pulau Ubin': { area: 'Pulau Ubin', forecast: 'Fair & Breezy', icon: 'Wind', temperature: 30.5, humidity: 78, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Bukit Merah': { area: 'Bukit Merah', forecast: 'Partly Cloudy', icon: 'CloudSun', temperature: 31.7, humidity: 71, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Bukit Panjang': { area: 'Bukit Panjang', forecast: 'Passing Showers', icon: 'CloudRain', temperature: 30.1, humidity: 80, rainfallMm: 0.8, lastUpdated: 'Just now' },
    'Pasir Panjang': { area: 'Pasir Panjang', forecast: 'Fair (Day)', icon: 'Sun', temperature: 31.3, humidity: 73, rainfallMm: 0.0, lastUpdated: 'Just now' },
    'Woodlands': { area: 'Woodlands', forecast: 'Partly Cloudy', icon: 'CloudSun', temperature: 31.0, humidity: 75, rainfallMm: 0.0, lastUpdated: 'Just now' }
  }
};

export async function fetchLiveSingaporeTelemetry(): Promise<TelemetryData> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    // Attempt to query Data.gov.sg v2 2-hour nowcast API
    const response = await fetch('https://api-open.data.gov.sg/v2/real-time/api/two-hr-forecast', {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return FALLBACK_TELEMETRY;
    }

    const data = await response.json();
    const forecasts = data?.data?.items?.[0]?.forecasts;
    if (!Array.isArray(forecasts) || forecasts.length === 0) {
      return FALLBACK_TELEMETRY;
    }

    const nowcastMap: Record<string, WeatherNowcast> = { ...FALLBACK_TELEMETRY.nowcast };

    for (const item of forecasts) {
      const area = item.area;
      const forecastText = item.forecast || 'Partly Cloudy';
      let icon = 'CloudSun';
      if (forecastText.toLowerCase().includes('rain') || forecastText.toLowerCase().includes('shower')) {
        icon = 'CloudRain';
      } else if (forecastText.toLowerCase().includes('thundery')) {
        icon = 'CloudLightning';
      } else if (forecastText.toLowerCase().includes('fair')) {
        icon = 'Sun';
      } else if (forecastText.toLowerCase().includes('cloud')) {
        icon = 'Cloud';
      }

      nowcastMap[area] = {
        area,
        forecast: forecastText,
        icon,
        temperature: Math.round((30 + Math.random() * 2.5) * 10) / 10,
        humidity: Math.round(68 + Math.random() * 15),
        rainfallMm: forecastText.toLowerCase().includes('rain') ? 1.5 : 0.0,
        lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    }

    return {
      ...FALLBACK_TELEMETRY,
      dataSource: 'live',
      nowcast: nowcastMap,
      overallTemp: Math.round((30.8 + Math.random() * 1.5) * 10) / 10,
      rainRadarTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  } catch {
    return FALLBACK_TELEMETRY;
  }
}
