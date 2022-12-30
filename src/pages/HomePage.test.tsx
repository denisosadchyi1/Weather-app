import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import { FORECAST_URL } from '@/features/forecast/api';
import { usePlacesStore } from '@/features/places/store';
import { useUnitsStore } from '@/features/units/store';
import { renderRoute } from '@/test/render';
import { server } from '@/test/server';
import { HomePage } from './HomePage';

const LVIV_URL = '/?lat=49.8383&lon=24.0232&name=Lviv&region=Lviv+Oblast&country=Ukraine';

beforeEach(() => {
  usePlacesStore.setState({ favorites: [], lastViewed: null });
  useUnitsStore.setState({ units: 'metric' });
});

describe('HomePage', () => {
  it('shows the forecast for the place in the URL', async () => {
    renderRoute(<HomePage />, { url: LVIV_URL });

    const current = await screen.findByRole('region', { name: 'Lviv' });
    expect(within(current).getByText('Lviv Oblast, Ukraine')).toBeInTheDocument();
    expect(within(current).getByText('21°')).toBeInTheDocument();
    expect(within(current).getByText('Partly cloudy')).toBeInTheDocument();

    const week = screen.getByRole('region', { name: '7-day forecast' });
    expect(within(week).getAllByRole('listitem')).toHaveLength(3);
    expect(within(week).getByText('Today')).toBeInTheDocument();
    expect(document.title).toBe('21° Lviv · Weather');
  });

  it('switches units without refetching', async () => {
    const user = userEvent.setup();
    renderRoute(<HomePage />, { url: LVIV_URL });
    const current = await screen.findByRole('region', { name: 'Lviv' });

    await user.click(screen.getByRole('radio', { name: 'Fahrenheit, mph' }));

    expect(within(current).getByText('71°')).toBeInTheDocument();
    expect(screen.getByText('8 mph')).toBeInTheDocument();
  });

  it('adds the place to favourites', async () => {
    const user = userEvent.setup();
    renderRoute(<HomePage />, { url: LVIV_URL });

    await user.click(await screen.findByRole('button', { name: 'Add Lviv to favourites' }));

    const favourites = screen.getByRole('navigation', { name: 'Favourite places' });
    expect(within(favourites).getByRole('button', { name: 'Lviv' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(usePlacesStore.getState().favorites).toHaveLength(1);
  });

  it('offers a retry when the forecast cannot be loaded', async () => {
    const user = userEvent.setup();
    server.use(
      rest.get(FORECAST_URL, (_req, res, ctx) =>
        res(ctx.status(500), ctx.json({ error: true, reason: 'Upstream unavailable' })),
      ),
    );
    renderRoute(<HomePage />, { url: LVIV_URL });

    expect(await screen.findByRole('alert')).toHaveTextContent('Upstream unavailable');

    server.resetHandlers();
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Lviv' })).toBeInTheDocument();
  });

  it('falls back to the last viewed place without URL parameters', async () => {
    usePlacesStore.setState({
      lastViewed: { id: '1', name: 'Odesa', latitude: 46.48, longitude: 30.72 },
    });
    renderRoute(<HomePage />);
    expect(await screen.findByRole('heading', { level: 1, name: 'Odesa' })).toBeInTheDocument();
  });
});
