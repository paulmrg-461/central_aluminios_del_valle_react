import { describe, expect, it, vi } from 'vitest';
import { createHttpClient } from '../../src/core/http/httpClient';
import { createTtlCache } from '../../src/core/cache/ttlCache';
import { MemoryStore } from '../../src/core/storage/safeStorage';
import { isErr, isOk } from '../../src/core/result/result';

const jsonResponse = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

describe('httpClient', () => {
  it('hace GET y parsea JSON', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ hola: 'mundo' }));
    const client = createHttpClient({ baseUrl: 'https://api.test/', fetchImpl });

    const result = await client.get<{ hola: string }>('/saludo');

    expect(isOk(result) && result.value.data).toEqual({ hola: 'mundo' });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it('reintenta ante fallo de red y tiene éxito', async () => {
    const fetchImpl = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('network'))
      .mockResolvedValue(jsonResponse({ ok: true }));
    const client = createHttpClient({ baseUrl: 'https://api.test/', fetchImpl, baseBackoffMs: 1 });

    const result = await client.get<{ ok: boolean }>('/x');

    expect(isOk(result) && result.value.data.ok).toBe(true);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it('NO reintenta ante 4xx', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ error: 'no' }, 404));
    const client = createHttpClient({ baseUrl: 'https://api.test/', fetchImpl, baseBackoffMs: 1 });

    const result = await client.get('/x');

    expect(isErr(result) && result.error.status).toBe(404);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it('agota reintentos en 5xx y devuelve error tipado', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({}, 500));
    const client = createHttpClient({
      baseUrl: 'https://api.test/',
      fetchImpl,
      retries: 2,
      baseBackoffMs: 1,
    });

    const result = await client.get('/x');

    expect(isErr(result) && result.error.code).toBe('http');
    expect(fetchImpl).toHaveBeenCalledTimes(3);
  });

  it('sirve caché fresh sin ir a red', async () => {
    const store = new MemoryStore();
    const cache = createTtlCache<{ n: number }>({ ttlMs: 60_000, store });
    cache.set('inv', { n: 1 });
    const fetchImpl = vi.fn();
    const client = createHttpClient({ baseUrl: 'https://api.test/', fetchImpl }, cache);

    const result = await client.get<{ n: number }>('/inv', { cacheKey: 'inv' });

    expect(isOk(result) && result.value.source).toBe('cache');
    expect(isOk(result) && result.value.stale).toBe(false);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('en fallo de red total sirve caché stale como fallback', async () => {
    const store = new MemoryStore();
    const cache = createTtlCache<{ n: number }>({ ttlMs: 0, store });
    cache.set('inv', { n: 7 });
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('offline'));
    const client = createHttpClient(
      { baseUrl: 'https://api.test/', fetchImpl, retries: 1, baseBackoffMs: 1 },
      cache,
    );

    const result = await client.get<{ n: number }>('/inv', { cacheKey: 'inv' });

    expect(isOk(result) && result.value.data.n).toBe(7);
    expect(isOk(result) && result.value.stale).toBe(true);
  });

  it('rechaza si no hay caché y la red falla', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('offline'));
    const client = createHttpClient({ baseUrl: 'https://api.test/', fetchImpl, retries: 1, baseBackoffMs: 1 });

    const result = await client.get('/x');

    expect(isErr(result) && result.error.code).toBe('network');
  });

  it('POST envía body JSON y no usa caché', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ id: 1 }));
    const client = createHttpClient({ baseUrl: 'https://api.test/', fetchImpl });

    const result = await client.post<{ id: number }>('/contact', {
      body: { name: 'Ana' },
      cacheKey: 'nope',
    });

    expect(isOk(result) && result.value.data.id).toBe(1);
    const init = fetchImpl.mock.calls[0][1] as RequestInit;
    expect(init.method).toBe('POST');
    expect(init.body).toBe(JSON.stringify({ name: 'Ana' }));
  });
});
