import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { logger } from '../../../core/telemetry/logger';
import { userMessageFor, type AppError } from '../../../core/result/errors';
import type { Inventory } from '../domain/inventory';
import { InventoryContext } from './context';
import type { InventoryPort } from './ports';

export const useInventoryPort = (): InventoryPort => {
  const ctx = useContext(InventoryContext);
  if (!ctx) throw new Error('useInventoryPort debe usarse dentro de <InventoryProvider>');
  return ctx.port;
};

export interface UseInventoryResult {
  readonly data: Inventory | null;
  readonly loading: boolean;
  readonly error: AppError | null;
  /** Refuerza ida a la red; devuelve `true` si tuvo éxito (para toast). */
  readonly refresh: () => Promise<boolean>;
}

export const useInventory = (): UseInventoryResult => {
  const port = useInventoryPort();
  const [data, setData] = useState<Inventory | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<AppError | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const load = useCallback(
    async (forceRefresh: boolean): Promise<boolean> => {
      setLoading(true);
      setError(null);
      const result = await port.fetchInventory({ forceRefresh });
      if (!mounted.current) return false;
      if (result.ok) {
        setData(result.value);
        logger.debug('inventory_loaded', { source: result.value.source, items: result.value.items.length });
      } else {
        setError(result.error);
        logger.warn('inventory_load_failed', { code: result.error.code });
      }
      setLoading(false);
      return result.ok;
    },
    [port],
  );

  useEffect(() => {
    void load(false);
  }, [load]);

  return useMemo(
    () => ({ data, loading, error, refresh: () => load(true) }),
    [data, loading, error, load],
  );
};

export const inventoryErrorMessage = (error: AppError): string => userMessageFor(error);
