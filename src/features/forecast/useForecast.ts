import { useQuery } from '@tanstack/react-query';
import type { Place } from '@/features/places/model';
import { fetchForecast } from './api';
import { toForecast } from './model';

export const forecastKey = (place: Pick<Place, 'latitude' | 'longitude'>) =>
  // ~1 km precision: nearby lookups share a cache entry.
  ['forecast', place.latitude.toFixed(2), place.longitude.toFixed(2)] as const;

export function useForecast(place: Place) {
  return useQuery({
    queryKey: forecastKey(place),
    queryFn: ({ signal }) => fetchForecast(place.latitude, place.longitude, signal),
    select: toForecast,
    staleTime: 10 * 60_000,
    refetchInterval: 15 * 60_000,
  });
}
