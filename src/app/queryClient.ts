import { QueryClient } from '@tanstack/react-query';
import { HttpError } from '@/shared/api/http';

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // A 4xx will not fix itself; network blips and 5xx get one more try.
        retry: (failureCount, error) =>
          !(error instanceof HttpError && error.status < 500) && failureCount < 1,
      },
    },
  });
}
