import { z } from 'zod';

export const placeSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  region: z.string().optional(),
  country: z.string().optional(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
});

export type Place = z.infer<typeof placeSchema>;

export const DEFAULT_PLACE: Place = {
  id: '703448',
  name: 'Kyiv',
  region: 'Kyiv City',
  country: 'Ukraine',
  latitude: 50.4547,
  longitude: 30.5238,
};

export function describePlace(place: Place): string {
  return [place.region, place.country].filter((part) => part && part !== place.name).join(', ');
}

/** Two places closer than ~1 km share a forecast and are treated as the same favourite. */
export function samePlace(a: Place, b: Place): boolean {
  return (
    a.latitude.toFixed(2) === b.latitude.toFixed(2) &&
    a.longitude.toFixed(2) === b.longitude.toFixed(2)
  );
}

/** The selected place lives in the URL, so every forecast is a shareable link. */
export function placeToSearchParams(place: Place): URLSearchParams {
  const params = new URLSearchParams({
    lat: place.latitude.toFixed(4),
    lon: place.longitude.toFixed(4),
    name: place.name,
  });
  if (place.region) params.set('region', place.region);
  if (place.country) params.set('country', place.country);
  return params;
}

export function placeFromSearchParams(params: URLSearchParams): Place | null {
  const result = placeSchema.safeParse({
    id: `${params.get('lat')},${params.get('lon')}`,
    name: params.get('name') || 'Selected location',
    region: params.get('region') ?? undefined,
    country: params.get('country') ?? undefined,
    latitude: params.has('lat') ? Number(params.get('lat')) : Number.NaN,
    longitude: params.has('lon') ? Number(params.get('lon')) : Number.NaN,
  });
  return result.success ? result.data : null;
}
