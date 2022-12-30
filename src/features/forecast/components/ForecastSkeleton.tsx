import { Skeleton } from '@/shared/ui/Skeleton';

export function ForecastSkeleton() {
  return (
    <div
      className="grid gap-4 lg:grid-cols-[1.4fr_1fr]"
      aria-busy="true"
      aria-label="Loading forecast"
    >
      <div className="flex flex-col gap-4">
        <Skeleton className="h-72" />
        <Skeleton className="h-56" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-24" />
          ))}
        </div>
        <Skeleton className="h-80" />
      </div>
    </div>
  );
}
