import { forecastResponse } from '@/test/fixtures';
import { toForecast } from './model';

describe('toForecast', () => {
  it('starts the hourly forecast at the current hour', () => {
    const forecast = toForecast(forecastResponse());

    expect(forecast.hourly).toHaveLength(24);
    expect(forecast.hourly[0]?.time).toBe('2024-06-01T14:00');
    expect(forecast.hourly.at(-1)?.time).toBe('2024-06-02T13:00');
  });

  it('fills current feels-like and humidity from the current hour', () => {
    const { current } = toForecast(forecastResponse());

    expect(current).toMatchObject({
      temperature: 21.4,
      feelsLike: 23,
      humidity: 55,
      weatherCode: 2,
      isDay: true,
    });
  });

  it('skips hours and days the API has no values for', () => {
    const response = forecastResponse();
    response.hourly.temperature_2m[15] = null;
    response.daily.temperature_2m_max[2] = null;

    const forecast = toForecast(response);

    expect(forecast.hourly.map((hour) => hour.time)).not.toContain('2024-06-01T15:00');
    expect(forecast.daily.map((day) => day.date)).toEqual(['2024-06-01', '2024-06-02']);
  });

  it('maps daily columns into rows', () => {
    expect(toForecast(forecastResponse()).daily[1]).toEqual({
      date: '2024-06-02',
      weatherCode: 61,
      min: 12.5,
      max: 19.8,
      sunrise: '2024-06-02T04:48',
      sunset: '2024-06-02T21:02',
      precipitation: 6.4,
      windMax: 25.1,
    });
  });
});
