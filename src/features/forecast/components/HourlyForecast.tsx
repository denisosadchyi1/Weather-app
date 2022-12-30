import { lazy, Suspense, useMemo } from 'react';
import { formatTemperature, toDisplayTemperature, type Units } from '@/features/units/convert';
import { useMediaQuery } from '@/shared/hooks/useMediaQuery';
import { formatHour } from '@/shared/lib/time';
import type { HourlyPoint } from '../model';
import type { ChartPoint } from './TemperatureChart';
import { WeatherIcon } from './WeatherIcon';

const TemperatureChart = lazy(() => import('./TemperatureChart'));

type HourlyForecastProps = { hours: HourlyPoint[]; units: Units };

export function HourlyForecast({ hours, units }: HourlyForecastProps) {
  // Phones get the hour strip only, and never download the chart library.
  const showChart = useMediaQuery('(min-width: 640px)');
  const data = useMemo<ChartPoint[]>(
    () =>
      hours.map((hour, index) => ({
        label: index === 0 ? 'Now' : formatHour(hour.time),
        temperature: toDisplayTemperature(hour.temperature, units),
        code: hour.weatherCode,
      })),
    [hours, units],
  );

  return (
    <section aria-labelledby="hourly-heading" className="glass p-5 sm:p-6">
      <h2 id="hourly-heading" className="text-sm font-medium uppercase tracking-wide text-white/70">
        Next 24 hours
      </h2>

      {showChart && (
        <Suspense fallback={<div className="mt-4 h-40" />}>
          <TemperatureChart data={data} />
        </Suspense>
      )}

      <ol className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {hours.map((hour, index) => (
          <li
            key={hour.time}
            className="flex w-16 shrink-0 flex-col items-center gap-1.5 rounded-2xl bg-white/5 py-3 text-sm"
          >
            <span className="text-white/80">{index === 0 ? 'Now' : formatHour(hour.time)}</span>
            <WeatherIcon code={hour.weatherCode} isDay={hour.isDay} className="h-6 w-6" labelled />
            <span className="font-semibold">{formatTemperature(hour.temperature, units)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
