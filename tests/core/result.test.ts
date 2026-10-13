import { describe, expect, it } from 'vitest';
import { isErr, isOk, mapErr, mapResult, ok, err, unwrapOr } from '../../src/core/result/result';

describe('Result', () => {
  it('ok/err construyen variantes discriminadas', () => {
    expect(ok(1)).toEqual({ ok: true, value: 1 });
    expect(err('boom')).toEqual({ ok: false, error: 'boom' });
  });

  it('isOk/isErr estrechan el tipo', () => {
    const result = ok<number, string>(42);
    if (isOk(result)) expect(result.value).toBe(42);
    else throw new Error('debía ser ok');

    const failure = err<number>('boom');
    if (isErr(failure)) expect(failure.error).toBe('boom');
    else throw new Error('debía ser err');
  });

  it('mapResult transforma sólo el valor', () => {
    expect(mapResult(ok(2), (n) => n * 2)).toEqual(ok(4));
    expect(mapResult(err<string>('e'), (n: number) => n * 2)).toEqual(err('e'));
  });

  it('mapErr transforma sólo el error', () => {
    expect(mapErr(err('e'), (e) => e.toUpperCase())).toEqual(err('E'));
    expect(mapErr(ok(1), (e: string) => e)).toEqual(ok(1));
  });

  it('unwrapOr devuelve fallback en error', () => {
    expect(unwrapOr(ok(7), 0)).toBe(7);
    expect(unwrapOr(err<string>('x'), 0)).toBe(0);
  });
});
