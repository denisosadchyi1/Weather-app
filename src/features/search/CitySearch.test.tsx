import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CitySearch } from './CitySearch';

function renderSearch() {
  const onSelect = vi.fn();
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <CitySearch onSelect={onSelect} />
    </QueryClientProvider>,
  );
  return { onSelect, user: userEvent.setup() };
}

describe('CitySearch', () => {
  it('suggests places and picks one with the keyboard', async () => {
    const { onSelect, user } = renderSearch();
    const input = screen.getByRole('combobox', { name: 'Search for a city' });

    await user.type(input, 'Lv');
    expect(await screen.findByRole('option', { name: /Lviv Lviv Oblast/ })).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-expanded', 'true');

    await user.keyboard('{ArrowDown}{ArrowDown}');
    expect(input).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: /Lvivske/ }).id,
    );

    await user.keyboard('{Enter}');
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ name: 'Lvivske' }));
    expect(input).toHaveValue('');
  });

  it('says so when nothing matches', async () => {
    const { user } = renderSearch();
    await user.type(screen.getByRole('combobox'), 'Atlantis');
    expect(await screen.findByText('No places match “Atlantis”.')).toBeInTheDocument();
  });

  it('does not search for a single character', async () => {
    const { user } = renderSearch();
    await user.type(screen.getByRole('combobox'), 'L');
    await waitFor(() =>
      expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false'),
    );
  });
});
