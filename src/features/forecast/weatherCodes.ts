export type WeatherGroup =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'storm';

interface WeatherCondition {
  label: string;
  group: WeatherGroup;
}

/** WMO weather interpretation codes as used by Open-Meteo. */
const CONDITIONS: Record<number, WeatherCondition> = {
  0: { label: 'Clear sky', group: 'clear' },
  1: { label: 'Mainly clear', group: 'clear' },
  2: { label: 'Partly cloudy', group: 'partly' },
  3: { label: 'Overcast', group: 'cloudy' },
  45: { label: 'Fog', group: 'fog' },
  48: { label: 'Freezing fog', group: 'fog' },
  51: { label: 'Light drizzle', group: 'drizzle' },
  53: { label: 'Drizzle', group: 'drizzle' },
  55: { label: 'Heavy drizzle', group: 'drizzle' },
  56: { label: 'Freezing drizzle', group: 'drizzle' },
  57: { label: 'Heavy freezing drizzle', group: 'drizzle' },
  61: { label: 'Light rain', group: 'rain' },
  63: { label: 'Rain', group: 'rain' },
  65: { label: 'Heavy rain', group: 'rain' },
  66: { label: 'Freezing rain', group: 'rain' },
  67: { label: 'Heavy freezing rain', group: 'rain' },
  71: { label: 'Light snow', group: 'snow' },
  73: { label: 'Snow', group: 'snow' },
  75: { label: 'Heavy snow', group: 'snow' },
  77: { label: 'Snow grains', group: 'snow' },
  80: { label: 'Light showers', group: 'rain' },
  81: { label: 'Showers', group: 'rain' },
  82: { label: 'Violent showers', group: 'rain' },
  85: { label: 'Snow showers', group: 'snow' },
  86: { label: 'Heavy snow showers', group: 'snow' },
  95: { label: 'Thunderstorm', group: 'storm' },
  96: { label: 'Thunderstorm with hail', group: 'storm' },
  99: { label: 'Severe thunderstorm with hail', group: 'storm' },
};

const UNKNOWN: WeatherCondition = { label: 'Unknown conditions', group: 'cloudy' };

export function describeWeather(code: number): WeatherCondition {
  return CONDITIONS[code] ?? UNKNOWN;
}

/*
 * Full class names (not string-built) so Tailwind can find them. Every gradient keeps white
 * text above WCAG AA contrast.
 */
const BACKGROUNDS: Record<WeatherGroup, { day: string; night: string }> = {
  clear: {
    day: 'from-sky-600 via-blue-700 to-indigo-800',
    night: 'from-slate-900 via-indigo-950 to-slate-950',
  },
  partly: {
    day: 'from-sky-700 via-slate-600 to-indigo-800',
    night: 'from-slate-800 via-indigo-950 to-slate-950',
  },
  cloudy: {
    day: 'from-slate-600 via-slate-700 to-slate-800',
    night: 'from-slate-800 via-slate-900 to-slate-950',
  },
  fog: {
    day: 'from-slate-500 via-slate-600 to-slate-800',
    night: 'from-slate-700 via-slate-800 to-slate-950',
  },
  drizzle: {
    day: 'from-slate-600 via-sky-800 to-slate-800',
    night: 'from-slate-800 via-sky-950 to-slate-950',
  },
  rain: {
    day: 'from-slate-700 via-sky-900 to-slate-900',
    night: 'from-slate-900 via-sky-950 to-slate-950',
  },
  snow: {
    day: 'from-sky-800 via-slate-600 to-slate-800',
    night: 'from-slate-800 via-slate-900 to-slate-950',
  },
  storm: {
    day: 'from-slate-800 via-violet-900 to-slate-900',
    night: 'from-slate-900 via-violet-950 to-slate-950',
  },
};

export function backgroundFor(code: number, isDay: boolean): string {
  const { day, night } = BACKGROUNDS[describeWeather(code).group];
  return isDay ? day : night;
}
