import { describe, expect, it } from 'vitest';
import {
  classifyStock,
  filterItems,
  paginate,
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
