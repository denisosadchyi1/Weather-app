import clsx from 'clsx';
import { Loader2, MapPin, Search } from 'lucide-react';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { describePlace, type Place } from '@/features/places/model';
import { MIN_QUERY_LENGTH, useCitySearch } from './useCitySearch';

/** An ARIA 1.2 combobox: the input keeps focus, options are announced via aria-activedescendant. */
export function CitySearch({ onSelect }: { onSelect: (place: Place) => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const optionId = (index: number) => `${listId}-option-${index}`;

  const { data: places = [], isFetching, isError, enabled, isSettled } = useCitySearch(query);
  const showList = open && enabled;
  const noResults = isSettled && !isFetching && !isError && places.length === 0;

  const choose = (place: Place) => {
    onSelect(place);
    setQuery('');
    setOpen(false);
    setActiveIndex(-1);
    inputRef.current?.blur();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, places.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter') {
      const place = places[activeIndex] ?? places[0];
      if (showList && place) {
        event.preventDefault();
        choose(place);
      }
    } else if (event.key === 'Escape') {
      setOpen(false);
      setActiveIndex(-1);
    }
  };

  return (
    <div className="relative flex-1">
      <label htmlFor={`${listId}-input`} className="sr-only">
        Search for a city
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-white/70"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        id={`${listId}-input`}
        type="text"
        role="combobox"
        autoComplete="off"
        spellCheck={false}
        placeholder="Search city"
        value={query}
        aria-expanded={showList}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onKeyDown={onKeyDown}
        className="h-12 w-full rounded-2xl border border-white/15 bg-white/10 pl-12 pr-11 text-base text-white placeholder-white/60 backdrop-blur transition focus:border-white/40 focus:bg-white/15 focus:outline-none"
      />
      {isFetching && (
        <Loader2
          className="absolute right-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 animate-spin text-white/70"
          aria-hidden="true"
        />
      )}

      <ul
        id={listId}
        role="listbox"
        aria-label="Matching places"
        hidden={!showList}
        className="absolute inset-x-0 top-14 z-30 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/95 py-1 shadow-2xl backdrop-blur-xl"
      >
        {places.map((place, index) => (
          <li
            key={place.id}
            id={optionId(index)}
            role="option"
            aria-selected={index === activeIndex}
            // mousedown fires before the input's blur, so the click is not lost.
            onMouseDown={(event) => {
              event.preventDefault();
              choose(place);
            }}
            onMouseEnter={() => setActiveIndex(index)}
            className={clsx(
              'flex cursor-pointer items-center gap-3 px-4 py-2.5',
              index === activeIndex && 'bg-white/10',
            )}
          >
            <MapPin className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block truncate font-medium">{place.name}</span>
              <span className="block truncate text-sm text-white/70">{describePlace(place)}</span>
            </span>
          </li>
        ))}
        {noResults && (
          <li role="presentation" className="px-4 py-3 text-sm text-white/70">
            No places match “{query.trim()}”.
          </li>
        )}
        {isError && (
          <li role="presentation" className="px-4 py-3 text-sm text-red-200">
            Search is unavailable right now.
          </li>
        )}
      </ul>
      {open && query.trim().length > 0 && query.trim().length < MIN_QUERY_LENGTH && (
        <p className="sr-only" aria-live="polite">
          Type at least {MIN_QUERY_LENGTH} characters to search.
        </p>
      )}
    </div>
  );
}
