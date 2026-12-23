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

export type InventoryFamily =
  | 'all'
  | '5020'
  | '744'
  | '8025'
  | '7038'
  | '4215'
  | 'tubulares'
  | 'canales'
  | 'aln'
  | 'mosquiteros'
  | 'otros';

export const FAMILY_LABELS: Readonly<Record<InventoryFamily, string>> = {
  all: 'Todos',
  '5020': 'Sistema 5020',
  '744': 'Sistema 744',
  '8025': 'Sistema 8025',
  '7038': 'Sistema 7038',
  '4215': 'Sistema 4215',
  tubulares: 'Tubulares',
  canales: 'Canales',
  aln: 'Línea ALN',
  mosquiteros: 'Mosquiteros',
  otros: 'Otros',
};

/** Clasifica una referencia por sistema/línea a partir de su nombre (heurística estable). */
export function classifyFamily(name: string): InventoryFamily {
  const upper = name.toUpperCase();
  for (const system of ['5020', '744', '8025', '7038', '4215'] as const) {
    if (upper.includes(system)) return system;
  }
  if (upper.includes('MOSQUITER')) return 'mosquiteros';
  if (/^T\s*\d/.test(upper)) return 'tubulares';
  if (/^U\s*\d/.test(upper) || upper.includes('CANAL')) return 'canales';
  if (/^ALN/.test(upper) || /^A\s?\d/.test(upper)) return 'aln';
  return 'otros';
}

/** Color/acabado visible en el nombre (NAT, BP, NEG, CRUDO) — informativo. */
export function classifyFinish(name: string): string {
  const upper = name.toUpperCase();
  if (/\bCRUDO\b/.test(upper)) return 'Crudo';
  if (/\bNAT\b/.test(upper)) return 'Natural';
  if (/\bBP\b/.test(upper)) return 'Blanco';
  if (/\bNEG\b/.test(upper)) return 'Negro';
  return '';
}

export interface InventoryQuery {
  readonly text: string;
  readonly stock: StockFilter;
  readonly family?: InventoryFamily;
}

/** Filtro combinado (búsqueda + estado de stock + familia) — puro y testeable. */
export function filterItems(items: readonly InventoryItem[], query: InventoryQuery): InventoryItem[] {
  const text = query.text.trim().toLowerCase();
  const family = query.family ?? 'all';
  return items.filter((item) => {
    const matchesText = text === '' || item.name.toLowerCase().includes(text);
    if (!matchesText) return false;
    if (family !== 'all' && classifyFamily(item.name) !== family) return false;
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

/** Línea de cotización (referencia + cantidad pedida). */
export interface QuoteLine {
  readonly name: string;
  readonly quantity: number;
}

/** Agrega una referencia o suma una unidad si ya existe. */
export function addQuoteLine(lines: readonly QuoteLine[], name: string): QuoteLine[] {
  const existing = lines.find((line) => line.name === name);
  if (!existing) return [...lines, { name, quantity: 1 }];
  return lines.map((line) =>
    line.name === name ? { ...line, quantity: line.quantity + 1 } : line,
  );
}

export function setQuoteQuantity(
  lines: readonly QuoteLine[],
  name: string,
  quantity: number,
): QuoteLine[] {
  if (quantity <= 0) return lines.filter((line) => line.name !== name);
  return lines.map((line) => (line.name === name ? { ...line, quantity } : line));
}

/** Mensaje listo para WhatsApp con la lista de referencias seleccionadas. */
export function buildQuoteMessage(lines: readonly QuoteLine[]): string {
  if (lines.length === 0) return 'Hola, quiero cotizar perfiles de aluminio y vidrio.';
  const detail = lines
    .map((line) => `• ${line.quantity} x ${line.name}`)
    .join('\n');
  return `Hola, quiero cotizar los siguientes productos:\n${detail}\n\n¿Me confirman disponibilidad y precio?`;
}
