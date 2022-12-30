import { z } from 'zod';
import { fetchJson } from '@/shared/api/http';

export const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

const HOURLY = [
  'temperature_2m',
  'apparent_temperature',
  'relativehumidity_2m',
  'precipitation',
  'weathercode',
  'windspeed_10m',
  'is_day',
] as const;

const DAILY = [
  'weathercode',
  'temperature_2m_max',
  'temperature_2m_min',
  'sunrise',
  'sunset',
  'precipitation_sum',
  'windspeed_10m_max',
] as const;

// Values at the edge of the forecast horizon can be null.
const numbers = z.array(z.number().nullable());

export const forecastResponseSchema = z.object({
  timezone: z.string(),
  utc_offset_seconds: z.number(),
  current_weather: z.object({
    time: z.string(),
    temperature: z.number(),
    windspeed: z.number(),
    winddirection: z.number(),
    weathercode: z.number(),
    is_day: z.number().optional(),
  }),
  hourly: z.object({
    time: z.array(z.string()),
    temperature_2m: numbers,
    apparent_temperature: numbers,
    relativehumidity_2m: numbers,
    precipitation: numbers,
    weathercode: numbers,
    windspeed_10m: numbers,
    is_day: numbers,
  }),
  daily: z.object({
    time: z.array(z.string()),
    weathercode: numbers,
    temperature_2m_max: numbers,
    temperature_2m_min: numbers,
    sunrise: z.array(z.string()),
    sunset: z.array(z.string()),
    precipitation_sum: numbers,
    windspeed_10m_max: numbers,
  }),
});

export type ForecastResponse = z.infer<typeof forecastResponseSchema>;

export function fetchForecast(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<ForecastResponse> {
  const params = new URLSearchParams({
    latitude: latitude.toFixed(4),
    longitude: longitude.toFixed(4),
    current_weather: 'true',
    hourly: HOURLY.join(','),
    daily: DAILY.join(','),
    timezone: 'auto',
    forecast_days: '7',
  });
  return fetchJson(`${FORECAST_URL}?${params}`, forecastResponseSchema, { signal });
}
