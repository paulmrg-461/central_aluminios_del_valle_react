/**
 * Storage seguro: JSON con try/catch para entornos donde Storage falla
 * (modo privado de Safari, cuota excedida, iframe sandboxed).
 */

export interface KeyValueStore {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T): void;
  remove(key: string): void;
  keys(): string[];
}

class SafeStorage implements KeyValueStore {
  constructor(private readonly prefix: string) {}

  private fullKey(key: string): string {
    return `${this.prefix}${key}`;
  }

  get<T>(key: string): T | null {
    try {
      const raw = window.localStorage.getItem(this.fullKey(key));
      return raw === null ? null : (JSON.parse(raw) as T);
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    try {
      window.localStorage.setItem(this.fullKey(key), JSON.stringify(value));
    } catch {
      /* storage no disponible o lleno — degradar en silencio */
    }
  }

  remove(key: string): void {
    try {
      window.localStorage.removeItem(this.fullKey(key));
    } catch {
      /* noop */
    }
  }

  keys(): string[] {
    try {
      const found: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith(this.prefix)) found.push(key.slice(this.prefix.length));
      }
      return found;
    } catch {
      return [];
    }
  }
}

/** Store en memoria para tests o cuando localStorage no existe. */
export class MemoryStore implements KeyValueStore {
  private readonly map = new Map<string, string>();

  get<T>(key: string): T | null {
    const raw = this.map.get(key);
    if (raw === undefined) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    this.map.set(key, JSON.stringify(value));
  }

  remove(key: string): void {
    this.map.delete(key);
  }

  keys(): string[] {
    return [...this.map.keys()];
  }
}

export const appStorage: KeyValueStore = new SafeStorage('cadv:');
