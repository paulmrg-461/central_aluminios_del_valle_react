import { describe, expect, it, vi } from 'vitest';
import { ok, err } from '../../../src/core/result/result';
import { appError } from '../../../src/core/result/errors';
import { parseSheetValues } from '../../../src/modules/inventory/infrastructure/googleSheetsInventory';
import { createMockInventory } from '../../../src/modules/inventory/infrastructure/mockInventory';
import type { InventoryPort } from '../../../src/modules/inventory/application/ports';

describe('parseSheetValues (frontera no confiable)', () => {
  it('parsea filas [nombre, cantidad]', () => {
    const result = parseSheetValues({ values: [['CABEZAL', '36'], ['SILLAR', 5]] });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value[0]).toEqual({ name: 'CABEZAL', quantity: 36, row: 3 });
      expect(result.value[1].quantity).toBe(5);
    }
  });

  it('descarta filas vacías o malformadas sin lanzar', () => {
    const result = parseSheetValues({ values: [['', '1'], null, 42, ['OK', '2']] });
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toHaveLength(1);
  });

  it('cantidad no numérica cae a 0', () => {
    const result = parseSheetValues({ values: [['PISO', 'abc']] });
    expect(result.ok && result.value[0].quantity).toBe(0);
  });

  it('estructura inesperada devuelve error tipado', () => {
    const result = parseSheetValues({ unexpected: true });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error.code).toBe('parse');
  });

  it('null no lanza', () => {
    expect(parseSheetValues(null).ok).toBe(false);
  });
});

describe('mock inventory adapter (snapshot INVENTARIO.xlsx)', () => {
  it('devuelve items con source mock', async () => {
    const port = createMockInventory();
    const result = await port.fetchInventory();
    expect(result.ok && result.value.source).toBe('mock');
    expect(result.ok && result.value.items.length).toBeGreaterThan(0);
  });

  it('snapshot íntegro: >200 productos, sin duplicados, sin negativos, sin nombres vacíos', async () => {
    const result = await createMockInventory().fetchInventory();
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const { items } = result.value;
    expect(items.length).toBeGreaterThan(200);
    const names = items.map((item) => item.name);
    expect(new Set(names).size).toBe(names.length);
    for (const item of items) {
      expect(item.name.trim()).toBe(item.name);
      expect(item.name).not.toBe('');
      expect(item.quantity).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('InventoryPort contract', () => {
  it('los adaptadores cumplen Result<Inventory, AppError>', async () => {
    const failing: InventoryPort = {
      fetchInventory: vi.fn().mockResolvedValue(err(appError('network', 'offline'))),
    };
    const result = await failing.fetchInventory();
    expect(result.ok).toBe(false);

    const working: InventoryPort = {
      fetchInventory: vi.fn().mockResolvedValue(
        ok({ items: [], updatedAt: new Date().toISOString(), source: 'network' }),
      ),
    };
    const okResult = await working.fetchInventory();
    expect(okResult.ok).toBe(true);
  });
});
