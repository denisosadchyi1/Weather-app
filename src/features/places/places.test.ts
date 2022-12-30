import { act } from '@testing-library/react';
import { DEFAULT_PLACE, placeFromSearchParams, placeToSearchParams, samePlace } from './model';
import { usePlacesStore } from './store';

const lviv = {
  id: '702550',
  name: 'Lviv',
  region: 'Lviv Oblast',
  country: 'Ukraine',
  latitude: 49.8383,
  longitude: 24.0232,
};

describe('place URL state', () => {
  it('round-trips through search params', () => {
    const restored = placeFromSearchParams(placeToSearchParams(lviv));
    expect(restored).toMatchObject({ name: 'Lviv', region: 'Lviv Oblast', latitude: 49.8383 });
  });

  it('ignores missing or out-of-range coordinates', () => {
    expect(placeFromSearchParams(new URLSearchParams('name=Nowhere'))).toBeNull();
    expect(placeFromSearchParams(new URLSearchParams('lat=91&lon=10'))).toBeNull();
    expect(placeFromSearchParams(new URLSearchParams('lat=abc&lon=10'))).toBeNull();
  });

  it('treats places within ~1 km as the same', () => {
    expect(samePlace(lviv, { ...lviv, id: 'other', latitude: 49.8401 })).toBe(true);
    expect(samePlace(lviv, DEFAULT_PLACE)).toBe(false);
  });
});

describe('favourites store', () => {
  beforeEach(() => usePlacesStore.setState({ favorites: [], lastViewed: null }));

  it('toggles a favourite on and off', () => {
    act(() => usePlacesStore.getState().toggleFavorite(lviv));
    expect(usePlacesStore.getState().favorites).toEqual([lviv]);

    act(() => usePlacesStore.getState().toggleFavorite({ ...lviv, id: 'nearby' }));
    expect(usePlacesStore.getState().favorites).toEqual([]);
  });

  it('keeps at most eight favourites, newest first', () => {
    act(() => {
      for (let i = 0; i < 10; i++) {
        usePlacesStore.getState().toggleFavorite({ ...lviv, id: String(i), latitude: i });
      }
    });

    const { favorites } = usePlacesStore.getState();
    expect(favorites).toHaveLength(8);
    expect(favorites[0]?.id).toBe('9');
  });

  it('ignores corrupted persisted data', async () => {
    localStorage.setItem(
      'weather:places',
      JSON.stringify({ state: { favorites: [{ name: 42 }], lastViewed: null }, version: 1 }),
    );
    await usePlacesStore.persist.rehydrate();
    expect(usePlacesStore.getState().favorites).toEqual([]);
  });
});
