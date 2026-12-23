import { describe, expect, it } from 'vitest';
import {
  addQuoteLine,
  buildQuoteMessage,
  classifyFamily,
  classifyStock,
  filterItems,
  paginate,
  setQuoteQuantity,
  summarize,
  type InventoryItem,
} from '../../../src/modules/inventory/domain/inventory';

const items: InventoryItem[] = [
  { name: 'CABEZAL 5020 NAT', quantity: 36, row: 4 },
  { name: 'SILLAR 5020 NAT', quantity: 3, row: 7 },
  { name: 'JAMBA 5020 NAT', quantity: 0, row: 10 },
  { name: 'PERFIL T', quantity: 100, row: 11 },
];

describe('classifyStock', () => {
  it('out para 0 y negativos', () => {
    expect(classifyStock(0)).toBe('out');
    expect(classifyStock(-5)).toBe('out');
  });

  it('low para 1..20', () => {
    expect(classifyStock(1)).toBe('low');
    expect(classifyStock(20)).toBe('low');
  });

  it('healthy por encima del umbral', () => {
    expect(classifyStock(21)).toBe('healthy');
  });
});

describe('filterItems', () => {
  it('búsqueda case-insensitive por nombre', () => {
    expect(filterItems(items, { text: 'cabezal', stock: 'all' })).toHaveLength(1);
    expect(filterItems(items, { text: '5020', stock: 'all' })).toHaveLength(3);
  });

  it('combina búsqueda con filtro de stock', () => {
    const result = filterItems(items, { text: '5020', stock: 'low' });
    expect(result.map((i) => i.name)).toEqual(['SILLAR 5020 NAT']);
  });

  it('texto vacío devuelve todo con stock=all', () => {
    expect(filterItems(items, { text: '   ', stock: 'all' })).toHaveLength(4);
  });

  it('sin coincidencias devuelve vacío', () => {
    expect(filterItems(items, { text: 'xyz', stock: 'all' })).toEqual([]);
  });
});

describe('summarize', () => {
  it('acumula totales y contadores por estado', () => {
    expect(summarize(items)).toEqual({
      totalItems: 4,
      totalQuantity: 139,
      lowStock: 1,
      outOfStock: 1,
    });
  });
});

describe('paginate', () => {
  it('page=1 devuelve la primera ventana', () => {
    expect(paginate(items, 1, 2)).toHaveLength(2);
  });

  it('page creciente expande la ventana', () => {
    expect(paginate(items, 2, 2)).toHaveLength(4);
    expect(paginate(items, 3, 2)).toHaveLength(4);
  });
});

describe('classifyFamily / filtro por familia', () => {
  it('detecta sistemas, tubulares, canales, ALN y mosquiteros', () => {
    expect(classifyFamily('CABEZAL 5020 NAT')).toBe('5020');
    expect(classifyFamily('T244 BP')).toBe('tubulares');
    expect(classifyFamily('U78 BP')).toBe('canales');
    expect(classifyFamily('ALN315 NEG')).toBe('aln');
    expect(classifyFamily('MOSQUITERO 5020')).toBe('5020');
    expect(classifyFamily('RODAMIENTO 744 NYLON')).toBe('744');
    expect(classifyFamily('PERFIL T')).toBe('otros');
    expect(classifyFamily('T244 BP')).toBe('tubulares');
    expect(classifyFamily('OTRA COSA')).toBe('otros');
  });

  it('filtra por familia combinada con búsqueda', () => {
    expect(filterItems(items, { text: '', stock: 'all', family: '5020' })).toHaveLength(3);
    expect(filterItems(items, { text: 'SILLAR', stock: 'all', family: '5020' })).toHaveLength(1);
    expect(filterItems(items, { text: '', stock: 'all', family: 'otros' })).toHaveLength(1);
  });
});

describe('lista de cotización', () => {
  it('agrega, suma cantidades y elimina en 0', () => {
    let lines = addQuoteLine([], 'CABEZAL 5020 BP');
    lines = addQuoteLine(lines, 'T244 NEG');
    lines = addQuoteLine(lines, 'CABEZAL 5020 BP');
    expect(lines).toEqual([
      { name: 'CABEZAL 5020 BP', quantity: 2 },
      { name: 'T244 NEG', quantity: 1 },
    ]);
    expect(setQuoteQuantity(lines, 'T244 NEG', 5)[1].quantity).toBe(5);
    expect(setQuoteQuantity(lines, 'T244 NEG', 0)).toHaveLength(1);
  });

  it('construye mensaje de WhatsApp con referencias', () => {
    const message = buildQuoteMessage([{ name: 'CABEZAL 5020 BP', quantity: 2 }]);
    expect(message).toContain('2 x CABEZAL 5020 BP');
    expect(buildQuoteMessage([])).toContain('quiero cotizar');
  });
});
