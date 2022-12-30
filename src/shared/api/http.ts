import type { z } from 'zod';

export class HttpError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
    this.name = 'HttpError';
  }
}

export class InvalidResponseError extends Error {
  constructor(readonly issues: z.ZodIssue[]) {
    super('The weather service returned an unexpected response');
    this.name = 'InvalidResponseError';
  }
}

/**
 * Fetches JSON and validates it at the boundary, so the rest of the app only ever sees
 * typed data. Third-party APIs change; a clear error beats `undefined is not an object`.
 */
export async function fetchJson<T>(
  url: string,
  // Input is `unknown` so T is inferred from the schema's output (after defaults/transforms).
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
  { signal }: { signal?: AbortSignal } = {},
): Promise<T> {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const reason = (body as { reason?: unknown } | null)?.reason;
    throw new HttpError(
      response.status,
      typeof reason === 'string' ? reason : `Request failed with status ${response.status}`,
    );
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) throw new InvalidResponseError(parsed.error.issues);
  return parsed.data;
}

export function describeError(error: unknown): string {
  if (error instanceof HttpError || error instanceof InvalidResponseError) return error.message;
  if (error instanceof TypeError) return 'Cannot reach the weather service. Check your connection.';
  return 'Something went wrong. Please try again.';
}
