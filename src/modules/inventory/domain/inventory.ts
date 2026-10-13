/**
 * Domain puro del inventario — sin React, sin red, sin storage.
 */

export interface InventoryItem {
  readonly name: string;
  readonly quantity: number;
  readonly row: number;
}

export type InventorySource = 'network' | 'cache' | 'mock';

export interface Inventory {
  readonly items: readonly InventoryItem[];
  readonly updatedAt: string;
  readonly source: InventorySource;
}

export type StockLevel = 'out' | 'low' | 'healthy';

export const LOW_STOCK_THRESHOLD = 20;

export function classifyStock(quantity: number): StockLevel {
  if (quantity <= 0) return 'out';
  if (quantity <= LOW_STOCK_THRESHOLD) return 'low';
  return 'healthy';
}

export type StockFilter = 'all' | 'out' | 'low';

export interface InventoryQuery {
  readonly text: string;
  readonly stock: StockFilter;
}

/** Filtro combinado (búsqueda + estado de stock) — puro y testeable. */
export function filterItems(items: readonly InventoryItem[], query: InventoryQuery): InventoryItem[] {
  const text = query.text.trim().toLowerCase();
  return items.filter((item) => {
    const matchesText = text === '' || item.name.toLowerCase().includes(text);
    if (!matchesText) return false;
    if (query.stock === 'all') return true;
    return classifyStock(item.quantity) === query.stock;
  });
}

export interface InventorySummary {
  readonly totalItems: number;
  readonly totalQuantity: number;
  readonly lowStock: number;
  readonly outOfStock: number;
}

export function summarize(items: readonly InventoryItem[]): InventorySummary {
  return items.reduce<InventorySummary>(
    (acc, item) => ({
      totalItems: acc.totalItems + 1,
      totalQuantity: acc.totalQuantity + item.quantity,
      lowStock: acc.lowStock + (classifyStock(item.quantity) === 'low' ? 1 : 0),
      outOfStock: acc.outOfStock + (classifyStock(item.quantity) === 'out' ? 1 : 0),
    }),
    { totalItems: 0, totalQuantity: 0, lowStock: 0, outOfStock: 0 },
  );
}

/** Paginación incremental ("cargar más"). */
export function paginate<T>(items: readonly T[], page: number, pageSize: number): T[] {
  return items.slice(0, Math.max(page, 1) * pageSize);
}
