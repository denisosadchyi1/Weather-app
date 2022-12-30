import { useCallback, useState } from 'react';
import type { Place } from './model';

type Status = 'idle' | 'locating' | 'error';

const MESSAGES: Record<number, string> = {
  1: 'Location access was denied. Allow it in your browser settings or search for a city.',
  2: 'Your location is not available right now.',
  3: 'Finding your location took too long. Try again.',
};

export function useGeolocation(onLocated: (place: Place) => void) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const locate = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setStatus('error');
      setError('Your browser does not support location access.');
      return;
    }

    setStatus('locating');
    setError(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setStatus('idle');
        onLocated({
          id: `${coords.latitude.toFixed(4)},${coords.longitude.toFixed(4)}`,
          name: 'My location',
          latitude: coords.latitude,
          longitude: coords.longitude,
        });
      },
      (positionError) => {
        setStatus('error');
        setError(MESSAGES[positionError.code] ?? MESSAGES[2] ?? null);
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 10 * 60_000 },
    );
  }, [onLocated]);

  return { locate, status, error };
}
