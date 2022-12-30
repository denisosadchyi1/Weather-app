import { z } from 'zod';
import { fetchJson } from '@/shared/api/http';
import type { Place } from '@/features/places/model';

export const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

const geocodingResponseSchema = z.object({
  // The API omits `results` entirely when nothing matches.
  results: z
    .array(
      z.object({
        id: z.number(),
        name: z.string(),
        latitude: z.number(),
        longitude: z.number(),
        country: z.string().optional(),
        admin1: z.string().optional(),
      }),
    )
    .default([]),
});

export async function searchPlaces(query: string, signal?: AbortSignal): Promise<Place[]> {
  const params = new URLSearchParams({ name: query, count: '6', language: 'en', format: 'json' });
  const { results } = await fetchJson(`${GEOCODING_URL}?${params}`, geocodingResponseSchema, {
    signal,
  });

  return results.map((result) => ({
    id: String(result.id),
    name: result.name,
    region: result.admin1,
    country: result.country,
    latitude: result.latitude,
    longitude: result.longitude,
  }));
}
