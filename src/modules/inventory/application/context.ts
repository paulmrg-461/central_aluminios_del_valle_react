import { createContext } from 'react';
import type { InventoryPort } from './ports';

export interface InventoryContextValue {
  readonly port: InventoryPort;
}

export const InventoryContext = createContext<InventoryContextValue | null>(null);
