import { useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DEFAULT_PLACE, placeFromSearchParams, placeToSearchParams, type Place } from './model';
import { usePlacesStore } from './store';

/**
 * The place shown on the page: taken from the URL when present, otherwise the last place the
 * user looked at, otherwise a sensible default.
 */
export function useSelectedPlace(): [Place, (place: Place) => void] {
  const [searchParams, setSearchParams] = useSearchParams();
  const lastViewed = usePlacesStore((state) => state.lastViewed);
  const setLastViewed = usePlacesStore((state) => state.setLastViewed);

  const fromUrl = useMemo(() => placeFromSearchParams(searchParams), [searchParams]);
  const place = fromUrl ?? lastViewed ?? DEFAULT_PLACE;

  useEffect(() => {
    setLastViewed(place);
  }, [place, setLastViewed]);

  const selectPlace = useCallback(
    (next: Place) => setSearchParams(placeToSearchParams(next)),
    [setSearchParams],
  );

  return [place, selectPlace];
}
