import { Droplets } from 'lucide-react';
import { formatPrecipitation, formatTemperature, type Units } from '@/features/units/convert';
import { formatWeekday } from '@/shared/lib/time';
import type { DailyForecast as Day } from '../model';
import { describeWeather } from '../weatherCodes';
import { WeatherIcon } from './WeatherIcon';

type DailyForecastProps = { days: Day[]; units: Units };

export function DailyForecast({ days, units }: DailyForecastProps) {
  const first = days[0];
  if (!first) return null;

  // Each day's bar is placed on the week's overall range, like a thermometer.
  const weekMin = Math.min(...days.map((day) => day.min));
  const weekMax = Math.max(...days.map((day) => day.max));
  const span = Math.max(weekMax - weekMin, 1);

  return (
    <section aria-labelledby="daily-heading" className="glass p-5 sm:p-6">
      <h2 id="daily-heading" className="text-sm font-medium uppercase tracking-wide text-white/70">
        7-day forecast
      </h2>
      <ul className="mt-3 divide-y divide-white/10">
        {days.map((day) => {
          const left = ((day.min - weekMin) / span) * 100;
          const width = ((day.max - day.min) / span) * 100;
          const condition = describeWeather(day.weatherCode).label;
          return (
            <li
              key={day.date}
              className="grid grid-cols-[3.5rem_2rem_1fr] items-center gap-3 py-3 sm:grid-cols-[4.5rem_2rem_4.5rem_1fr]"
            >
              <span className="font-medium">{formatWeekday(day.date, first.date)}</span>
              <WeatherIcon code={day.weatherCode} className="h-7 w-7" labelled />
              <span className="hidden items-center gap-1 text-sm text-sky-200 sm:flex">
                {day.precipitation > 0 && (
                  <>
                    <Droplets className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatPrecipitation(day.precipitation, units)}
                  </>
                )}
              </span>
              <span className="flex items-center gap-3">
                <span className="w-10 text-right text-white/70">
                  <span className="sr-only">{condition}, low </span>
                  {formatTemperature(day.min, units)}
                </span>
                <span className="relative h-1.5 flex-1 rounded-full bg-white/15" aria-hidden="true">
                  <span
                    className="absolute inset-y-0 rounded-full bg-gradient-to-r from-sky-300 via-yellow-200 to-orange-300"
                    style={{ left: `${left}%`, width: `${Math.max(width, 4)}%` }}
                  />
                </span>
                <span className="w-10 font-semibold">
                  <span className="sr-only">high </span>
                  {formatTemperature(day.max, units)}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
