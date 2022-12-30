import '@testing-library/jest-dom';
import { Headers, Request, Response, fetch as xhrFetch } from 'whatwg-fetch';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import { server } from './server';

// Node 18+ ships a native fetch that MSW 0.x cannot intercept. Routing fetch through
// XMLHttpRequest (jsdom) lets MSW see every request, and keeps AbortSignal from jsdom working.
Object.assign(globalThis, { fetch: xhrFetch, Headers, Request, Response });

// jsdom has no matchMedia; tests run as a narrow screen (no chart, like a phone).
window.matchMedia = vi.fn((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  addListener: vi.fn(),
  removeListener: vi.fn(),
  dispatchEvent: vi.fn(),
}));

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => {
  server.resetHandlers();
  cleanup();
  localStorage.clear();
});
afterAll(() => server.close());
