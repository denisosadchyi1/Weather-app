import { rest } from 'msw';
import { z } from 'zod';
import { server } from '@/test/server';
import { HttpError, InvalidResponseError, describeError, fetchJson } from './http';

const URL = 'https://api.example.test/thing';
const schema = z.object({ value: z.number() });

describe('fetchJson', () => {
  it('returns validated data', async () => {
    server.use(rest.get(URL, (_req, res, ctx) => res(ctx.json({ value: 1, extra: true }))));
    await expect(fetchJson(URL, schema)).resolves.toEqual({ value: 1 });
  });

  it('surfaces the API reason for failed requests', async () => {
    server.use(
      rest.get(URL, (_req, res, ctx) =>
        res(ctx.status(400), ctx.json({ error: true, reason: 'Latitude must be in range' })),
      ),
    );

    const error = await fetchJson(URL, schema).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(HttpError);
    expect(error).toMatchObject({ status: 400, message: 'Latitude must be in range' });
  });

  it('rejects responses that do not match the schema', async () => {
    server.use(rest.get(URL, (_req, res, ctx) => res(ctx.json({ value: 'one' }))));
    await expect(fetchJson(URL, schema)).rejects.toBeInstanceOf(InvalidResponseError);
  });
});

describe('describeError', () => {
  it('explains network failures in plain words', () => {
    expect(describeError(new TypeError('Failed to fetch'))).toMatch(/Check your connection/);
  });
});
