import type { AppError } from '../../../core/result/errors';
import type { Result } from '../../../core/result/result';
import type { Inventory } from '../domain/inventory';

/**
 * Puerto de salida del inventario (Application → Infrastructure).
 * El dominio sólo conoce esta interfaz; la implementación decide red/caché/mock.
 */
export interface InventoryPort {
  fetchInventory(options?: { forceRefresh?: boolean }): Promise<Result<Inventory, AppError>>;
}
