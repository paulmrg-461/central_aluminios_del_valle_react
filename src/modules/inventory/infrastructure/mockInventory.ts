import { ok } from '../../../core/result/result';
import type { Inventory } from '../domain/inventory';
import type { InventoryPort } from '../application/ports';
import { INVENTORY_SNAPSHOT_DATE, INVENTORY_SNAPSHOT_ITEMS } from './inventoryData';

/**
 * Fallback local cuando no hay Google Sheets configurada (AC9 — nunca secretos).
 * No son datos de demostración: es un snapshot real del XLSX de inventario
 * más reciente en docs/ (hoy INVENTARIO 2025.xlsx), generado por
 * scripts/extract_inventory.py (`npm run data:inventory`).
 * Se conserva `source: 'mock'` para señalar "sin conexión en vivo".
 */
export const createMockInventory = (): InventoryPort => ({
  async fetchInventory() {
    const inventory: Inventory = {
      items: INVENTORY_SNAPSHOT_ITEMS,
      updatedAt: new Date(`${INVENTORY_SNAPSHOT_DATE}T12:00:00Z`).toISOString(),
      source: 'mock',
    };
    return ok(inventory);
  },
});
