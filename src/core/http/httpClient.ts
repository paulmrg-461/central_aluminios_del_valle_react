import { appError, type AppError } from '../result/errors';
import { err, ok, type Result } from '../result/result';
import type { TtlCache } from '../cache/ttlCache';

/**
 * Cliente HTTP con:
 *  - timeout configurable
 *  - reintentos con backoff exponencial (sólo red/timeout/5xx/429)
 *  - caché stale-while-revalidate por `cacheKey`
 *
 * Implementado sobre `fetch` (nativo) e inyectable para tests.
 */

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export interface HttpClientOptions {
  readonly baseUrl?: string;
  readonly timeoutMs?: number;
  /** Reintentos adicionales tras el intento inicial (default 3: 250ms, 500ms, 1000ms). */
  readonly retries?: number;
  readonly baseBackoffMs?: number;
  readonly fetchImpl?: FetchLike;
}

export interface RequestOptions {
  readonly params?: Record<string, string | number | undefined>;
  readonly body?: unknown;
  readonly headers?: Record<string, string>;
  readonly signal?: AbortSignal;
  /** Habilita SWR en `localStorage` para esta petición. */
  readonly cacheKey?: string;
  /** Fuerza ida a la red (refresh manual) — el resultado sí actualiza la caché. */
  readonly skipCacheRead?: boolean;
}

export interface HttpSuccess<T> {
  readonly data: T;
  readonly stale: boolean;
  readonly source: 'network' | 'cache';
}

export interface HttpClient {
  get<T>(path: string, options?: RequestOptions): Promise<Result<HttpSuccess<T>, AppError>>;
  post<T>(path: string, options?: RequestOptions): Promise<Result<HttpSuccess<T>, AppError>>;
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

const buildUrl = (baseUrl: string, path: string, params?: RequestOptions['params']): string => {
  const url = new URL(path, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) url.searchParams.set(key, String(value));
    });
  }
  return url.toString();
};

const isRetryable = (error: AppError): boolean =>
  error.code === 'network' ||
  error.code === 'timeout' ||
  (error.code === 'http' && (error.status === undefined || error.status >= 500 || error.status === 429));

export const createHttpClient = (
  options: HttpClientOptions = {},
  cache?: TtlCache<unknown>,
): HttpClient => {
  const {
    baseUrl = '',
    timeoutMs = 10_000,
    retries = 3,
    baseBackoffMs = 250,
    fetchImpl = (...args) => fetch(...args),
  } = options;

  const execute = async <T>(
    method: 'GET' | 'POST',
    path: string,
    opts: RequestOptions = {},
  ): Promise<Result<HttpSuccess<T>, AppError>> => {
    // 1. Caché fresh ⇒ sin red.
    if (method === 'GET' && opts.cacheKey && cache && !opts.skipCacheRead) {
      const entry = cache.get(opts.cacheKey);
      if (entry && cache.isFresh(entry)) {
        return ok({ data: entry.value as T, stale: false, source: 'cache' });
      }
      // 2. Caché stale ⇒ servir ya y revalidar en background (SWR).
      if (entry) {
        void revalidate<T>('GET', path, opts).catch(() => undefined);
        return ok({ data: entry.value as T, stale: true, source: 'cache' });
      }
    }
    return revalidate<T>(method, path, opts);
  };

  const revalidate = async <T>(
    method: 'GET' | 'POST',
    path: string,
    opts: RequestOptions,
  ): Promise<Result<HttpSuccess<T>, AppError>> => {
    const url = buildUrl(baseUrl, path, opts.params);
    let lastError: AppError = appError('unknown', 'Sin intentos ejecutados');

    for (let attempt = 0; attempt <= retries; attempt += 1) {
      if (attempt > 0) {
        const delay = Math.min(baseBackoffMs * 2 ** (attempt - 1), 1000);
        await sleep(delay);
      }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      const onExternalAbort = () => controller.abort();
      opts.signal?.addEventListener('abort', onExternalAbort);

      try {
        const response = await fetchImpl(url, {
          method,
          headers: {
            'Content-Type': 'application/json',
            ...opts.headers,
          },
          body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
          signal: controller.signal,
        });

        if (!response.ok) {
          lastError = appError('http', `HTTP ${response.status}`, { status: response.status });
          if (isRetryable(lastError)) continue;
          return err(lastError);
        }

        let data: T;
        try {
          data = (await response.json()) as T;
        } catch (cause) {
          return err(appError('parse', 'Respuesta no JSON', { cause }));
        }

        if (opts.cacheKey && cache && method === 'GET') cache.set(opts.cacheKey, data);
        return ok({ data, stale: false, source: 'network' });
      } catch (cause) {
        const aborted = cause instanceof DOMException && cause.name === 'AbortError';
        lastError = aborted
          ? opts.signal?.aborted
            ? appError('network', 'Solicitud cancelada', { cause })
            : appError('timeout', 'Tiempo de espera agotado', { cause })
          : appError('network', 'Fallo de red', { cause });
        if (opts.signal?.aborted) return err(lastError);
      } finally {
        clearTimeout(timer);
        opts.signal?.removeEventListener('abort', onExternalAbort);
      }
    }

    // Reintentos agotados sin caché disponible ⇒ error tipado.
    return err(lastError);
  };

  return {
    get: (path, opts) => execute('GET', path, opts),
    post: (path, opts) => execute('POST', path, opts),
  };
};
