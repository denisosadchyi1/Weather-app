import clsx from 'clsx';
import { Star } from 'lucide-react';
import type { Place } from './model';
import { useIsFavorite, usePlacesStore } from './store';

export function FavoriteButton({ place }: { place: Place }) {
  const isFavorite = useIsFavorite(place);
  const toggleFavorite = usePlacesStore((state) => state.toggleFavorite);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(place)}
      aria-pressed={isFavorite}
      aria-label={
        isFavorite ? `Remove ${place.name} from favourites` : `Add ${place.name} to favourites`
      }
      className="rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
    >
      <Star
        aria-hidden="true"
        className={clsx('h-6 w-6', isFavorite && 'fill-yellow-300 text-yellow-300')}
      />
    </button>
  );
}
