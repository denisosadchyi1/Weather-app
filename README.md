# Weather

A fast, installable weather app: search any city, use your location, and see current conditions,
an hourly temperature chart and a 7-day outlook. Favourite places, unit preferences and the last
viewed city are remembered; the forecast keeps working offline.

Data comes from [Open-Meteo](https://open-meteo.com/), which needs no API key, so there is no
secret to leak and no backend to run.

## Features

- **City search** with debounced, cancellable requests and an accessible ARIA combobox
  (arrow keys, Enter, Escape).
- **Your location** via the Geolocation API, with clear messages when access is denied.
- **Current conditions**, feels-like, humidity, wind with direction, precipitation, sunrise and sunset
  in the place's local time.
- **Hourly chart** for the next 24 hours (desktop) and a scrollable hour strip (everywhere).
- **7-day forecast** with min/max bars on a shared weekly scale.
- **°C / °F** switch that converts at render time, so it never refetches.
- **Favourites** and the last viewed place, persisted and validated on load.
- **Shareable URLs**: the selected place lives in the query string.
- **Offline-ready PWA**: forecasts are cached with a network-first strategy.
- Background that follows the weather and time of day.

## Tech stack

| Concern      | Choice                                                                |
| ------------ | --------------------------------------------------------------------- |
| UI           | React 18, TypeScript (strict), Tailwind CSS, lucide icons             |
| Build        | Vite 4, vite-plugin-pwa (Workbox)                                     |
| Server state | TanStack Query 4: caching, background refresh, request cancelling     |
| Client state | Zustand with `persist` (favourites, units)                            |
| Validation   | zod at the API boundary and for persisted data                        |
| Routing      | React Router 6 data router                                            |
| Charts       | Recharts, lazy-loaded on wide screens only                            |
| Testing      | Vitest, Testing Library, MSW                                          |
| Quality      | ESLint (TypeScript, React, hooks, jsx-a11y), Prettier, GitHub Actions |

## Architecture

```
src/
  app/          providers, router, query client
  pages/        route components
  features/
    forecast/   API client + zod schema, domain model, WMO weather codes, components
    search/     geocoding API, debounced search hook, combobox
    places/     place model, URL state, favourites store, geolocation
    units/      unit conversion and preference store
  shared/       HTTP helper, hooks, time formatting, UI primitives
  test/         MSW server, fixtures, render helpers
```

Some decisions worth calling out:

- **Validate at the edge.** `fetchJson` parses every response with a zod schema. Components only
  receive typed domain objects (`toForecast` turns Open-Meteo's column arrays into rows), so an API
  change fails loudly in one place instead of rendering `NaN°`.
- **The URL is the source of truth** for the selected place; the store only remembers the last one
  for the next visit. Links can be shared and the back button works.
- **One cache key per ~1 km.** Coordinates are rounded to two decimals in the query key, so nearby
  lookups reuse the same forecast.
- **Metric in, any units out.** The API is always queried in metric and values are converted for
  display, which keeps a single cache entry per place.
- **Pay for the chart only where it is shown.** Recharts is the largest dependency; it is split out
  and loaded only on screens at least 640 px wide.

## Getting started

```bash
npm ci
npm run dev        # http://localhost:5173
```

| Script              | Purpose                            |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Development server with hot reload |
| `npm run build`     | Type-check and build to `dist/`    |
| `npm run preview`   | Serve the production build         |
| `npm test`          | Run the test suite                 |
| `npm run coverage`  | Test coverage report               |
| `npm run lint`      | ESLint                             |
| `npm run typecheck` | TypeScript                         |

### Docker

```bash
docker build -t weather .
docker run --rm -p 8080:80 weather   # http://localhost:8080
```

## Testing

Tests run against MSW handlers that mimic Open-Meteo, including its quirks (no `results` key when a
search matches nothing, `{ error, reason }` bodies on bad requests). They cover the domain mapping,
unit conversion, URL state, the favourites store, the search combobox's keyboard behaviour and the
home page end to end: loading, switching units, favouriting, error and retry.

## Credits

Weather and geocoding data by [Open-Meteo.com](https://open-meteo.com/), licensed under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
