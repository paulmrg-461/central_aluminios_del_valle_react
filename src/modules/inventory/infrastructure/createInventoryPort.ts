import { appConfig } from '../../../core/config/env';
import type { InventoryPort } from '../application/ports';
import { createGoogleSheetsInventory } from './googleSheetsInventory';
import { createMockInventory } from './mockInventory';

/** Factory: Sheets si hay configuración, mock si no (AC9 — nunca secretos). */
export const createInventoryPort = (): InventoryPort =>
  appConfig.sheets.apiKey && appConfig.sheets.spreadsheetId
    ? createGoogleSheetsInventory({ config: appConfig })
    : createMockInventory();
