import { beforeEach, describe, expect, it } from 'vitest';
import { createTtlCache } from '../../src/core/cache/ttlCache';
import { MemoryStore } from '../../src/core/storage/safeStorage';

describe('ttlCache (SWR)', () => {
  let store: MemoryStore;

  beforeEach(() => {
    store = new MemoryStore();
  });

  it('almacena y recupera valores', () => {
    const cache = createTtlCache<string>({ ttlMs: 1000, store });
    cache.set('k', 'v');
    expect(cache.get('k')?.value).toBe('v');
  });

  it('entrada fresh dentro del TTL', () => {
    const cache = createTtlCache<number>({ ttlMs: 5000, store });
    cache.set('n', 1);
    const entry = cache.get('n');
    expect(entry).not.toBeNull();
    expect(cache.isFresh(entry!, entry!.storedAt + 1000)).toBe(true);
  });

  it('entrada stale después del TTL', () => {
    const cache = createTtlCache<number>({ ttlMs: 5000, store });
    cache.set('n', 1);
    const entry = cache.get('n');
    expect(cache.isFresh(entry!, entry!.storedAt + 6000)).toBe(false);
  });

  it('remove y clear limpian el namespace', () => {
    const cache = createTtlCache<number>({ ttlMs: 1000, store, prefix: 'inv:' });
    cache.set('a', 1);
    cache.remove('a');
    expect(cache.get('a')).toBeNull();

    cache.set('b', 2);
    cache.clear();
    expect(cache.get('b')).toBeNull();
  });

  it('no lanza si el storage contiene basura', () => {
    store.set('cache:bad', { corrupto: true });
    const cache = createTtlCache<number>({ ttlMs: 1000, store });
    expect(cache.get('bad')).toBeNull();
  });
});
