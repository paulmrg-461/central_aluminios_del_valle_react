import type { KeyValueStore } from '../storage/safeStorage';
import { appStorage } from '../storage/safeStorage';

/**
 * Caché con TTL y semántica stale-while-revalidate (SWR).
 *
 * - `fresh`: dentro de `ttlMs` ⇒ se sirve sin red.
 * - `stale`: pasó el TTL pero existe ⇒ se sirve igual y se revalida en background.
 * - `missing`: sin entrada ⇒ petición de red.
 */

export interface CacheEntry<T> {
  readonly value: T;
  readonly storedAt: number;
  readonly staleAt: number;
}

export interface TtlCacheOptions {
  readonly ttlMs: number;
  readonly store?: KeyValueStore;
  readonly prefix?: string;
}

export interface TtlCache<T> {
  get(key: string): CacheEntry<T> | null;
  set(key: string, value: T): void;
  remove(key: string): void;
  clear(): void;
  isFresh(entry: CacheEntry<T>, now?: number): boolean;
}

export const createTtlCache = <T>(options: TtlCacheOptions): TtlCache<T> => {
  const { ttlMs, store = appStorage, prefix = 'cache:' } = options;

  const namespaced = (key: string) => `${prefix}${key}`;

  return {
    get(key) {
      const entry = store.get<CacheEntry<T>>(namespaced(key));
      if (!entry || typeof entry.storedAt !== 'number') return null;
      return entry;
    },
    set(key, value) {
      const storedAt = Date.now();
      store.set<CacheEntry<T>>(namespaced(key), { value, storedAt, staleAt: storedAt + ttlMs });
    },
    remove(key) {
      store.remove(namespaced(key));
    },
    clear() {
      store.keys().filter((k) => k.startsWith(prefix)).forEach((k) => store.remove(k));
    },
    isFresh(entry, now = Date.now()) {
      return now < entry.staleAt;
    },
  };
};
