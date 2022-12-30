import { z } from 'zod';
import create from 'zustand';
import { persist } from 'zustand/middleware';
import { placeSchema, samePlace, type Place } from './model';

const MAX_FAVORITES = 8;

interface PlacesState {
  favorites: Place[];
  lastViewed: Place | null;
  toggleFavorite: (place: Place) => void;
  removeFavorite: (place: Place) => void;
  setLastViewed: (place: Place) => void;
}

const persistedSchema = z.object({
  favorites: z.array(placeSchema).max(MAX_FAVORITES),
  lastViewed: placeSchema.nullable(),
});

export const usePlacesStore = create<PlacesState>()(
  persist(
    (set) => ({
      favorites: [],
      lastViewed: null,
      toggleFavorite: (place) =>
        set((state) => ({
          favorites: state.favorites.some((saved) => samePlace(saved, place))
            ? state.favorites.filter((saved) => !samePlace(saved, place))
            : [place, ...state.favorites].slice(0, MAX_FAVORITES),
        })),
      removeFavorite: (place) =>
        set((state) => ({
          favorites: state.favorites.filter((saved) => !samePlace(saved, place)),
        })),
      setLastViewed: (lastViewed) => set({ lastViewed }),
    }),
    {
      name: 'weather:places',
      version: 1,
      partialize: ({ favorites, lastViewed }) => ({ favorites, lastViewed }),
      // localStorage is user-editable and survives app updates: validate before trusting it.
      merge: (persisted, current) => {
        const parsed = persistedSchema.safeParse(persisted);
        return parsed.success ? { ...current, ...parsed.data } : current;
      },
    },
  ),
);

export function useIsFavorite(place: Place): boolean {
  return usePlacesStore((state) => state.favorites.some((saved) => samePlace(saved, place)));
}
