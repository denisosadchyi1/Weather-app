import clsx from 'clsx';
import type { Units } from './convert';
import { useUnitsStore } from './store';

const OPTIONS: { value: Units; label: string; description: string }[] = [
  { value: 'metric', label: '°C', description: 'Celsius, km/h' },
  { value: 'imperial', label: '°F', description: 'Fahrenheit, mph' },
];

export function UnitsToggle() {
  const units = useUnitsStore((state) => state.units);
  const setUnits = useUnitsStore((state) => state.setUnits);

  return (
    <div
      role="radiogroup"
      aria-label="Units"
      className="flex h-12 items-center rounded-2xl border border-white/15 bg-white/10 p-1 backdrop-blur"
    >
      {OPTIONS.map((option) => {
        const checked = option.value === units;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={option.description}
            onClick={() => setUnits(option.value)}
            className={clsx(
              'h-full rounded-xl px-3 text-sm font-semibold transition',
              checked ? 'bg-white text-slate-900' : 'text-white/80 hover:text-white',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
