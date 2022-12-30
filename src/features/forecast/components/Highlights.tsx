import { Droplets, Navigation2, Sunrise, Sunset, Thermometer, Umbrella } from 'lucide-react';

import type { ReactNode } from 'react';
import {
  compassDirection,
  formatPrecipitation,
  formatTemperature,
  formatWindSpeed,
  type Units,
} from '@/features/units/convert';
import { formatHour } from '@/shared/lib/time';
import type { Forecast } from '../model';

/** lucide-react 0.104 does not export an icon component type yet. */
type LucideIcon = typeof Droplets;

function Tile({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="glass flex flex-col gap-2 p-4">
      <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-white/70">
        <Icon className="h-4 w-4" aria-hidden="true" />
        {label}
      </dt>
      <dd className="text-2xl font-semibold">{children}</dd>
    </div>
  );
}

export function Highlights({ forecast, units }: { forecast: Forecast; units: Units }) {
  const { current } = forecast;
  const today = forecast.daily[0];

  return (
    <section aria-labelledby="highlights-heading">
      <h2 id="highlights-heading" className="sr-only">
        Today’s highlights
      </h2>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Tile icon={Thermometer} label="Feels like">
          {current.feelsLike === null ? '—' : formatTemperature(current.feelsLike, units)}
        </Tile>
        <Tile icon={Droplets} label="Humidity">
          {current.humidity === null ? '—' : `${Math.round(current.humidity)}%`}
        </Tile>
        <Tile icon={Navigation2} label="Wind">
          <span className="flex flex-wrap items-center gap-x-2">
            <span className="whitespace-nowrap">{formatWindSpeed(current.windSpeed, units)}</span>
            <Navigation2
              className="h-4 w-4 text-white/70"
              // The arrow points where the wind blows to, i.e. away from its origin.
              style={{ transform: `rotate(${current.windDirection + 180}deg)` }}
              aria-hidden="true"
            />
            <span className="sr-only">from the {compassDirection(current.windDirection)}</span>
            <span className="text-sm font-normal text-white/70" aria-hidden="true">
              {compassDirection(current.windDirection)}
            </span>
          </span>
        </Tile>
        <Tile icon={Umbrella} label="Precipitation">
          {today ? formatPrecipitation(today.precipitation, units) : '—'}
        </Tile>
        <Tile icon={Sunrise} label="Sunrise">
          {today?.sunrise ? formatHour(today.sunrise) : '—'}
        </Tile>
        <Tile icon={Sunset} label="Sunset">
          {today?.sunset ? formatHour(today.sunset) : '—'}
        </Tile>
      </dl>
    </section>
  );
}
