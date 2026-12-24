import { appStorage } from './safeStorage';

/** Persistencia y evento para compartir la cotización entre inventario y header. */

export interface StoredQuoteLine {
  readonly name: string;
  readonly quantity: number;
}

export const QUOTE_STORAGE_KEY = 'quote-lines';
export const QUOTE_UPDATED_EVENT = 'cadv:quote-updated';

export function readStoredQuoteLines(): readonly StoredQuoteLine[] {
  const stored = appStorage.get<readonly StoredQuoteLine[]>(QUOTE_STORAGE_KEY);
  if (!Array.isArray(stored)) return [];
  return stored.filter(
    (line) =>
      typeof line?.name === 'string' &&
      line.name.trim() !== '' &&
      typeof line.quantity === 'number' &&
      line.quantity > 0,
  );
}

export function saveQuoteLines(lines: readonly StoredQuoteLine[]): void {
  appStorage.set(QUOTE_STORAGE_KEY, lines);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUOTE_UPDATED_EVENT));
  }
}

export function countQuoteUnits(lines: readonly StoredQuoteLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}
