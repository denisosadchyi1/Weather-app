import { FavoriteButton } from '@/features/places/FavoriteButton';
import { describePlace, type Place } from '@/features/places/model';
import { formatTemperature, type Units } from '@/features/units/convert';
import { formatLongDate } from '@/shared/lib/time';
import type { Forecast } from '../model';
import { describeWeather } from '../weatherCodes';
import { WeatherIcon } from './WeatherIcon';

type CurrentConditionsProps = {
  place: Place;
  forecast: Forecast;
  units: Units;
};

export function CurrentConditions({ place, forecast, units }: CurrentConditionsProps) {
  const { current } = forecast;
  const today = forecast.daily[0];
  const condition = describeWeather(current.weatherCode);
  const subtitle = describePlace(place);

  return (
    <section
      aria-labelledby="current-heading"
      className="glass relative overflow-hidden p-6 sm:p-8"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 id="current-heading" className="truncate text-3xl font-semibold sm:text-4xl">
            {place.name}
          </h1>
          {subtitle && <p className="truncate text-white/80">{subtitle}</p>}
          <p className="mt-1 text-sm text-white/70">{formatLongDate(current.time)}</p>
        </div>
        <FavoriteButton place={place} />
      </div>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-7xl font-light leading-none tracking-tight sm:text-8xl">
            {formatTemperature(current.temperature, units)}
          </p>
          <p className="mt-3 text-xl font-medium">{condition.label}</p>
          {today && (
            <p className="mt-1 text-white/80">
              H: {formatTemperature(today.max, units)} · L: {formatTemperature(today.min, units)}
              {current.feelsLike !== null && (
                <> · Feels like {formatTemperature(current.feelsLike, units)}</>
              )}
            </p>
          )}
        </div>
        <WeatherIcon
          code={current.weatherCode}
          isDay={current.isDay}
          className="h-28 w-28 drop-shadow-xl sm:h-36 sm:w-36"
        />
      </div>
    </section>
  );
}
