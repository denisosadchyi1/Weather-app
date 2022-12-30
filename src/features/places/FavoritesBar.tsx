import clsx from 'clsx';
import { X } from 'lucide-react';
import { samePlace, type Place } from './model';
import { usePlacesStore } from './store';

type FavoritesBarProps = {
  current: Place;
  onSelect: (place: Place) => void;
};

export function FavoritesBar({ current, onSelect }: FavoritesBarProps) {
  const favorites = usePlacesStore((state) => state.favorites);
  const removeFavorite = usePlacesStore((state) => state.removeFavorite);

  if (favorites.length === 0) return null;

  return (
    <nav aria-label="Favourite places">
      <ul className="flex gap-2 overflow-x-auto pb-1">
        {favorites.map((place) => {
          const active = samePlace(place, current);
          return (
            <li
              key={place.id}
              className={clsx(
                'flex shrink-0 items-center rounded-full border text-sm transition',
                active
                  ? 'border-white bg-white text-slate-900'
                  : 'border-white/20 bg-white/10 text-white hover:bg-white/20',
              )}
            >
              <button
                type="button"
                onClick={() => onSelect(place)}
                aria-current={active ? 'true' : undefined}
                className="py-1.5 pl-3.5 pr-1 font-medium"
              >
                {place.name}
              </button>
              <button
                type="button"
                onClick={() => removeFavorite(place)}
                aria-label={`Remove ${place.name} from favourites`}
                className="mr-1 rounded-full p-1 opacity-60 transition hover:opacity-100"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
