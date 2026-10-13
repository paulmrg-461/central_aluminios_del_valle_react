/**
 * Contenedor de DI ligero (sin dependencias de React).
 * Los adaptadores se registran una vez en `app/di/container.ts`;
 * la presentación sólo resuelve contratos (interfaces) tipados.
 */

export interface Token<T> {
  readonly key: string;
  readonly _type?: T;
}

export const createToken = <T>(key: string): Token<T> => ({ key });

type Factory<T> = (container: Container) => T;

export class Container {
  private readonly factories = new Map<string, Factory<unknown>>();
  private readonly singletons = new Map<string, unknown>();

  register<T>(token: Token<T>, factory: Factory<T>, options: { singleton?: boolean } = {}): void {
    const singleton = options.singleton ?? true;
    this.factories.set(token.key, singleton ? (container) => factory(container) : factory);
    if (singleton) this.singletons.delete(token.key);
    this.singletonFlags.set(token.key, singleton);
  }

  private readonly singletonFlags = new Map<string, boolean>();

  /** Sustituye una implementación (tests / overrides de infraestructura). */
  override<T>(token: Token<T>, value: T): void {
    this.singletons.set(token.key, value);
    this.singletonFlags.set(token.key, true);
  }

  resolve<T>(token: Token<T>): T {
    const factory = this.factories.get(token.key);
    if (factory) {
      if (this.singletonFlags.get(token.key)) {
        if (!this.singletons.has(token.key)) {
          this.singletons.set(token.key, factory(this));
        }
        return this.singletons.get(token.key) as T;
      }
      return factory(this) as T;
    }
    const existing = this.singletons.get(token.key);
    if (existing !== undefined) return existing as T;
    throw new Error(`DI: token no registrado "${token.key}"`);
  }

  has<T>(token: Token<T>): boolean {
    return this.factories.has(token.key) || this.singletons.has(token.key);
  }

  reset(): void {
    this.factories.clear();
    this.singletons.clear();
    this.singletonFlags.clear();
  }
}

export const container = new Container();
