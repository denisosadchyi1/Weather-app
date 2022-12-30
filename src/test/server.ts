import { rest } from 'msw';
import { setupServer } from 'msw/node';
import { FORECAST_URL } from '@/features/forecast/api';
import { GEOCODING_URL } from '@/features/search/api';
import { forecastResponse, geocodingResponse } from './fixtures';

export const handlers = [
  rest.get(FORECAST_URL, (_req, res, ctx) => res(ctx.json(forecastResponse()))),
  rest.get(GEOCODING_URL, (req, res, ctx) => {
    const name = req.url.searchParams.get('name')?.toLowerCase() ?? '';
    const results = geocodingResponse.results.filter((place) =>
      place.name.toLowerCase().startsWith(name),
    );
    // Like the real API: no `results` key at all when nothing matches.
    return res(ctx.json(results.length ? { results } : { generationtime_ms: 0.1 }));
  }),
];

export const server = setupServer(...handlers);
