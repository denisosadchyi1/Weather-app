import { format, isSameDay, parseISO } from 'date-fns';

/*
 * Open-Meteo returns wall-clock times of the place itself (`timezone=auto`) without an offset.
 * Parsing and formatting them in the same (browser) zone keeps those digits unchanged, so the
 * UI shows local time at the place rather than the viewer's time.
 */

export function formatHour(localIso: string): string {
  return format(parseISO(localIso), 'HH:mm');
}

export function formatWeekday(localDate: string, today: string): string {
  const date = parseISO(localDate);
  return isSameDay(date, parseISO(today)) ? 'Today' : format(date, 'EEE');
}

export function formatLongDate(localIso: string): string {
  return format(parseISO(localIso), 'EEEE, d MMMM');
}
