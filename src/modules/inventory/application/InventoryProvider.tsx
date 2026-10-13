import { useMemo, type ReactNode } from 'react';
import { InventoryContext } from './context';
import type { InventoryPort } from './ports';
import { createInventoryPort } from '../infrastructure/createInventoryPort';

/**
 * Inyección de dependencias vía React Context:
 * el provider recibe el puerto (o usa el factory por defecto) y lo pone a
 * disposición de `useInventory` y de consumidores externos (chatbot).
 */
export const InventoryProvider = ({
  port = createInventoryPort(),
  children,
}: {
  port?: InventoryPort;
  children: ReactNode;
}) => <InventoryContext.Provider value={useMemo(() => ({ port }), [port])}>{children}</InventoryContext.Provider>;
