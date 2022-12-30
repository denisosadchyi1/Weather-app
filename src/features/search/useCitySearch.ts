import { useQuery } from '@tanstack/react-query';
import { useDebouncedValue } from '@/shared/hooks/useDebouncedValue';
import { searchPlaces } from './api';

export const MIN_QUERY_LENGTH = 2;

export function useCitySearch(query: string) {
  const debounced = useDebouncedValue(query.trim(), 250);
  const enabled = debounced.length >= MIN_QUERY_LENGTH;

  const result = useQuery({
    queryKey: ['places', debounced.toLowerCase()],
    // React Query aborts the request when a newer keystroke makes it obsolete.
    queryFn: ({ signal }) => searchPlaces(debounced, signal),
    enabled,
    staleTime: 60 * 60_000,
    keepPreviousData: true,
  });

  return { ...result, enabled, isSettled: debounced === query.trim() };
}
