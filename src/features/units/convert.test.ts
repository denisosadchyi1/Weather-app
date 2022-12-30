import {
  compassDirection,
  formatPrecipitation,
  formatTemperature,
  formatWindSpeed,
  toDisplayTemperature,
} from './convert';

describe('units', () => {
  it('converts temperatures', () => {
    expect(toDisplayTemperature(100, 'imperial')).toBe(212);
    // Rounds to 0°, never the confusing "-0°".
    expect(formatTemperature(-0.4, 'metric')).toBe('0°');
    expect(formatTemperature(21.6, 'imperial')).toBe('71°');
  });

  it('formats wind and precipitation in both systems', () => {
    expect(formatWindSpeed(10, 'metric')).toBe('10 km/h');
    expect(formatWindSpeed(10, 'imperial')).toBe('6 mph');
    expect(formatPrecipitation(2.54, 'metric')).toBe('2.5 mm');
    expect(formatPrecipitation(25.4, 'imperial')).toBe('1.00 in');
  });

  it.each([
    [0, 'N'],
    [44, 'NE'],
    [180, 'S'],
    [292, 'W'],
    [359, 'N'],
    [-90, 'W'],
  ])('maps %i° to %s', (degrees, direction) => {
    expect(compassDirection(degrees)).toBe(direction);
  });
});
