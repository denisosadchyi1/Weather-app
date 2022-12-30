import create from 'zustand';
import { persist } from 'zustand/middleware';
import type { Units } from './convert';

interface UnitsState {
  units: Units;
  setUnits: (units: Units) => void;
}

function preferredUnits(): Units {
  // The US, Liberia and Myanmar use Fahrenheit; everyone else gets metric by default.
  const region = navigator.language.split('-')[1]?.toUpperCase();
  return region && ['US', 'LR', 'MM'].includes(region) ? 'imperial' : 'metric';
}

export const useUnitsStore = create<UnitsState>()(
  persist(
    (set) => ({
      units: preferredUnits(),
      setUnits: (units) => set({ units }),
    }),
    {
      name: 'weather:units',
      merge: (persisted, current) => {
        const units = (persisted as Partial<UnitsState> | undefined)?.units;
        return units === 'metric' || units === 'imperial' ? { ...current, units } : current;
      },
    },
  ),
);

export function useUnits(): Units {
  return useUnitsStore((state) => state.units);
}
