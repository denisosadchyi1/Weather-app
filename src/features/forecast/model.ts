import type { ForecastResponse } from './api';

export interface CurrentConditions {
  time: string;
  temperature: number;
  feelsLike: number | null;
  humidity: number | null;
  windSpeed: number;
  windDirection: number;
  weatherCode: number;
  isDay: boolean;
}

export interface HourlyPoint {
  time: string;
  temperature: number;
  precipitation: number;
  weatherCode: number;
  isDay: boolean;
}

export interface DailyForecast {
  date: string;
  weatherCode: number;
  min: number;
  max: number;
  sunrise: string;
  sunset: string;
  precipitation: number;
  windMax: number;
}

export interface Forecast {
  timezone: string;
  current: CurrentConditions;
  /** The next 24 hours, starting with the current hour. */
  hourly: HourlyPoint[];
  daily: DailyForecast[];
}

const HOURS_AHEAD = 24;

function currentHourIndex(hourlyTimes: string[], currentTime: string): number {
  // `current_weather.time` may be at a 15-minute step; hourly times are on the hour.
  const hour = `${currentTime.slice(0, 13)}:00`;
  const index = hourlyTimes.findIndex((time) => time >= hour);
  return index === -1 ? 0 : index;
}

/** Maps Open-Meteo's column-oriented response onto row-oriented domain objects. */
export function toForecast(response: ForecastResponse): Forecast {
  const { current_weather: now, hourly, daily } = response;
  const start = currentHourIndex(hourly.time, now.time);

  const hourlyPoints: HourlyPoint[] = [];
  for (let i = start; i < Math.min(start + HOURS_AHEAD, hourly.time.length); i++) {
    const temperature = hourly.temperature_2m[i];
    const time = hourly.time[i];
    if (temperature == null || time === undefined) continue;
    hourlyPoints.push({
      time,
      temperature,
      precipitation: hourly.precipitation[i] ?? 0,
      weatherCode: hourly.weathercode[i] ?? now.weathercode,
      isDay: (hourly.is_day[i] ?? 1) === 1,
    });
  }

  const dailyForecasts: DailyForecast[] = [];
  daily.time.forEach((date, i) => {
    const min = daily.temperature_2m_min[i];
    const max = daily.temperature_2m_max[i];
    if (min == null || max == null) return;
    dailyForecasts.push({
      date,
      weatherCode: daily.weathercode[i] ?? 0,
      min,
      max,
      sunrise: daily.sunrise[i] ?? '',
      sunset: daily.sunset[i] ?? '',
      precipitation: daily.precipitation_sum[i] ?? 0,
      windMax: daily.windspeed_10m_max[i] ?? 0,
    });
  });

  return {
    timezone: response.timezone,
    current: {
      time: now.time,
      temperature: now.temperature,
      feelsLike: hourly.apparent_temperature[start] ?? null,
      humidity: hourly.relativehumidity_2m[start] ?? null,
      windSpeed: now.windspeed,
      windDirection: now.winddirection,
      weatherCode: now.weathercode,
      isDay: (now.is_day ?? hourly.is_day[start] ?? 1) === 1,
    },
    hourly: hourlyPoints,
    daily: dailyForecasts,
  };
}
