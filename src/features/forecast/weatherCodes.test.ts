import { backgroundFor, describeWeather } from './weatherCodes';

describe('describeWeather', () => {
  it.each([
    [0, 'Clear sky', 'clear'],
    [3, 'Overcast', 'cloudy'],
    [63, 'Rain', 'rain'],
    [75, 'Heavy snow', 'snow'],
    [95, 'Thunderstorm', 'storm'],
  ])('describes WMO code %i', (code, label, group) => {
    expect(describeWeather(code)).toEqual({ label, group });
  });

  it('falls back for codes it does not know', () => {
    expect(describeWeather(42).label).toBe('Unknown conditions');
  });
});

describe('backgroundFor', () => {
  it('uses a darker palette at night', () => {
    expect(backgroundFor(0, true)).not.toBe(backgroundFor(0, false));
    expect(backgroundFor(0, false)).toContain('slate-900');
  });
});
