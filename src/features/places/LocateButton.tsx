import { LocateFixed, Loader2 } from 'lucide-react';
import type { Place } from './model';
import { useGeolocation } from './useGeolocation';

export function LocateButton({ onLocated }: { onLocated: (place: Place) => void }) {
  const { locate, status, error } = useGeolocation(onLocated);
  const locating = status === 'locating';

  return (
    <div className="relative">
      <button
        type="button"
        onClick={locate}
        disabled={locating}
        aria-label="Use my location"
        title="Use my location"
        className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur transition hover:bg-white/20 disabled:opacity-60"
      >
        {locating ? (
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
        ) : (
          <LocateFixed className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
      {error && (
        <p
          role="alert"
          className="absolute right-0 top-14 z-20 w-64 rounded-2xl bg-slate-900/95 p-3 text-sm text-white shadow-xl"
        >
          {error}
        </p>
      )}
    </div>
  );
}
