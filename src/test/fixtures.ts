import type { ForecastResponse } from '@/features/forecast/api';

const pad = (value: number) => String(value).padStart(2, '0');

/** Two days of hourly data starting at midnight, with the "now" sample at 14:15 on day one. */
export function forecastResponse(overrides: Partial<ForecastResponse> = {}): ForecastResponse {
  const hours = Array.from({ length: 48 }, (_, index) => index);
  const hourTime = (index: number) =>
    `2024-06-0${1 + Math.floor(index / 24)}T${pad(index % 24)}:00`;

  return {
    timezone: 'Europe/Kyiv',
    utc_offset_seconds: 10800,
    current_weather: {
      time: '2024-06-01T14:15',
      temperature: 21.4,
      windspeed: 12.6,
      winddirection: 270,
      weathercode: 2,
      is_day: 1,
    },
    hourly: {
      time: hours.map(hourTime),
      temperature_2m: hours.map((index) => 10 + (index % 24)),
      apparent_temperature: hours.map((index) => 9 + (index % 24)),
      relativehumidity_2m: hours.map(() => 55),
      precipitation: hours.map((index) => (index === 16 ? 1.2 : 0)),
      weathercode: hours.map((index) => (index === 16 ? 61 : 2)),
      windspeed_10m: hours.map(() => 12),
      is_day: hours.map((index) => (index % 24 >= 6 && index % 24 < 21 ? 1 : 0)),
    },
    daily: {
      time: ['2024-06-01', '2024-06-02', '2024-06-03'],
      weathercode: [2, 61, 0],
      temperature_2m_max: [24.2, 19.8, 26.1],
      temperature_2m_min: [11.3, 12.5, 14.0],
      sunrise: ['2024-06-01T04:49', '2024-06-02T04:48', '2024-06-03T04:48'],
      sunset: ['2024-06-01T21:01', '2024-06-02T21:02', '2024-06-03T21:03'],
      precipitation_sum: [1.2, 6.4, 0],
      windspeed_10m_max: [18.4, 25.1, 9.7],
    },
    ...overrides,
  };
}

export const geocodingResponse = {
  results: [
    {
      id: 702550,
      name: 'Lviv',
      latitude: 49.83826,
      longitude: 24.02324,
      country: 'Ukraine',
      admin1: 'Lviv Oblast',
    },
    {
      id: 702551,
      name: 'Lvivske',
      latitude: 48.1,
      longitude: 33.2,
      country: 'Ukraine',
      admin1: 'Kirovohrad Oblast',
    },
  ],
};
