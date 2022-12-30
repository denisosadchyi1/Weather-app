import clsx from 'clsx';
import { CloudSun, WifiOff } from 'lucide-react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CurrentConditions } from '@/features/forecast/components/CurrentConditions';
import { DailyForecast } from '@/features/forecast/components/DailyForecast';
import { ForecastSkeleton } from '@/features/forecast/components/ForecastSkeleton';
import { Highlights } from '@/features/forecast/components/Highlights';
import { HourlyForecast } from '@/features/forecast/components/HourlyForecast';
import { useForecast } from '@/features/forecast/useForecast';
import { backgroundFor } from '@/features/forecast/weatherCodes';
import { FavoritesBar } from '@/features/places/FavoritesBar';
import { LocateButton } from '@/features/places/LocateButton';
import { useSelectedPlace } from '@/features/places/useSelectedPlace';
import { CitySearch } from '@/features/search/CitySearch';
import { formatTemperature } from '@/features/units/convert';
import { useUnits } from '@/features/units/store';
import { UnitsToggle } from '@/features/units/UnitsToggle';
import { describeError } from '@/shared/api/http';
import { useOnlineStatus } from '@/shared/hooks/useOnlineStatus';
import { ErrorState } from '@/shared/ui/ErrorState';

const NEUTRAL_BACKGROUND = 'from-slate-800 via-slate-900 to-slate-950';

export function HomePage() {
  const [place, selectPlace] = useSelectedPlace();
  const units = useUnits();
  const forecast = useForecast(place);
  const online = useOnlineStatus();
  const data = forecast.data;

  useEffect(() => {
    document.title = data
      ? `${formatTemperature(data.current.temperature, units)} ${place.name} · Weather`
      : `${place.name} · Weather`;
  }, [data, place.name, units]);

  return (
    <div
      className={clsx(
        'min-h-screen bg-gradient-to-br transition-colors duration-700',
        data ? backgroundFor(data.current.weatherCode, data.current.isDay) : NEUTRAL_BACKGROUND,
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6 lg:py-10">
        <header className="flex flex-col gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="mr-1 hidden items-center gap-2 text-lg font-semibold md:flex"
              aria-label="Weather home"
            >
              <CloudSun className="h-7 w-7 text-yellow-300" aria-hidden="true" />
              Weather
            </Link>
            <CitySearch onSelect={selectPlace} />
            <LocateButton onLocated={selectPlace} />
            <UnitsToggle />
          </div>
          <FavoritesBar current={place} onSelect={selectPlace} />
        </header>

        {!online && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-2xl bg-amber-300/90 px-4 py-2 text-sm font-medium text-slate-900"
          >
            <WifiOff className="h-4 w-4" aria-hidden="true" />
            You are offline. Showing the last forecast saved on this device.
          </p>
        )}

        <main>
          {forecast.isLoading ? (
            <ForecastSkeleton />
          ) : !data ? (
            <ErrorState
              title={`No forecast for ${place.name}`}
              message={describeError(forecast.error)}
              onRetry={() => forecast.refetch()}
            />
          ) : (
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
              <div className="flex min-w-0 flex-col gap-4">
                <CurrentConditions place={place} forecast={data} units={units} />
                <HourlyForecast hours={data.hourly} units={units} />
              </div>
              <div className="flex min-w-0 flex-col gap-4">
                <Highlights forecast={data} units={units} />
                <DailyForecast days={data.daily} units={units} />
              </div>
            </div>
          )}
        </main>

        <footer className="pt-2 text-center text-xs text-white/70">
          Weather data by{' '}
          <a href="https://open-meteo.com/" className="underline underline-offset-2">
            Open-Meteo.com
          </a>{' '}
          (CC BY 4.0)
        </footer>
      </div>
    </div>
  );
}
