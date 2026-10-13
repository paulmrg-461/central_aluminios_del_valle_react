import { describe, expect, it } from 'vitest';
import { Container, createToken } from '../../src/app/di/container';

interface Greeter {
  greet(): string;
}

describe('DI Container', () => {
  it('registra y resuelve por token tipado', () => {
    const c = new Container();
    const TOKEN = createToken<Greeter>('greeter');
    c.register(TOKEN, () => ({ greet: () => 'hola' }));

    expect(c.resolve(TOKEN).greet()).toBe('hola');
  });

  it('singleton por defecto: una sola instancia', () => {
    const c = new Container();
    const TOKEN = createToken<{ id: number }>('obj');
    let count = 0;
    c.register(TOKEN, () => ({ id: ++count }));

    expect(c.resolve(TOKEN).id).toBe(c.resolve(TOKEN).id);
    expect(count).toBe(1);
  });

  it('factory no-singleton crea instancias nuevas', () => {
    const c = new Container();
    const TOKEN = createToken<{ id: number }>('obj');
    let count = 0;
    c.register(TOKEN, () => ({ id: ++count }), { singleton: false });

    expect(c.resolve(TOKEN).id).toBe(1);
    expect(c.resolve(TOKEN).id).toBe(2);
  });

  it('override sustituye implementación (tests)', () => {
    const c = new Container();
    const TOKEN = createToken<Greeter>('greeter');
    c.register(TOKEN, () => ({ greet: () => 'real' }));
    c.override(TOKEN, { greet: () => 'fake' });

    expect(c.resolve(TOKEN).greet()).toBe('fake');
  });

  it('lanza error claro con token no registrado', () => {
    const c = new Container();
    const TOKEN = createToken<Greeter>('missing');
    expect(() => c.resolve(TOKEN)).toThrow(/no registrado/);
  });

  it('resolve puede depender de otros tokens', () => {
    const c = new Container();
    const A = createToken<string>('a');
    const B = createToken<string>('b');
    c.register(A, () => 'valor');
    c.register(B, (container) => `${container.resolve(A)}!`);

    expect(c.resolve(B)).toBe('valor!');
  });
});
