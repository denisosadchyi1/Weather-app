export type Units = 'metric' | 'imperial';

/*
 * The API is always queried in metric. Converting at render time means switching units is
 * instant and never refetches or splits the cache.
 */

export function toDisplayTemperature(celsius: number, units: Units): number {
  return units === 'metric' ? celsius : (celsius * 9) / 5 + 32;
}

export function formatTemperature(celsius: number, units: Units): string {
  return `${Math.round(toDisplayTemperature(celsius, units))}°`;
}

export function formatWindSpeed(kmh: number, units: Units): string {
  return units === 'metric' ? `${Math.round(kmh)} km/h` : `${Math.round(kmh * 0.621371)} mph`;
}

export function formatPrecipitation(mm: number, units: Units): string {
  return units === 'metric' ? `${mm.toFixed(1)} mm` : `${(mm / 25.4).toFixed(2)} in`;
}

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const;

export function compassDirection(degrees: number): string {
  const index = Math.round((((degrees % 360) + 360) % 360) / 45) % COMPASS.length;
  return COMPASS[index] ?? 'N';
}
