import type { AppConfig } from '../../../core/config/env';
import { appError, type AppError } from '../../../core/result/errors';
import { err, ok, type Result } from '../../../core/result/result';
import { createTtlCache } from '../../../core/cache/ttlCache';
import { createHttpClient, type HttpClient } from '../../../core/http/httpClient';
import type { InventoryItem } from '../domain/inventory';
import type { InventoryPort } from '../application/ports';

const CACHE_KEY = 'inventory';
const TTL_MS = 5 * 60 * 1000;

/**
 * Validación en la frontera: la respuesta de Google Sheets es datos externos
 * no confiables — se parsea antes de tocar el dominio.
 */
export function parseSheetValues(raw: unknown): Result<InventoryItem[], AppError> {
  const container = raw as { values?: unknown } | null;
  if (!container || !Array.isArray(container.values)) {
    return err(appError('parse', 'Respuesta de Sheets sin campo values'));
  }

  const items: InventoryItem[] = [];
  container.values.forEach((row: unknown, index: number) => {
    if (!Array.isArray(row)) return;
    const [name, quantity] = row as [unknown, unknown];
    if (typeof name !== 'string' || name.trim() === '') return;
    const parsedQuantity =
      typeof quantity === 'number' ? quantity : parseInt(String(quantity ?? ''), 10);
    items.push({
      name: name.trim(),
      quantity: Number.isFinite(parsedQuantity) ? parsedQuantity : 0,
      row: index + 3,
    });
  });

  return ok(items);
}

export interface SheetsAdapterDeps {
  readonly config: AppConfig;
  readonly http?: HttpClient;
}

export const createGoogleSheetsInventory = ({ config, http }: SheetsAdapterDeps): InventoryPort => {
  const client =
    http ??
    createHttpClient(
      { baseUrl: 'https://sheets.googleapis.com/v4', timeoutMs: 10_000 },
      createTtlCache<unknown>({ ttlMs: TTL_MS, prefix: 'inv:' }),
    );

  return {
    async fetchInventory(options) {
      if (!config.sheets.apiKey || !config.sheets.spreadsheetId) {
        return err(appError('not-configured', 'Google Sheets no configurado'));
      }

      const path = `/spreadsheets/${config.sheets.spreadsheetId}/values/${encodeURIComponent(config.sheets.range)}`;
      const response = await client.get<unknown>(path, {
        params: { key: config.sheets.apiKey, majorDimension: 'ROWS' },
        cacheKey: CACHE_KEY,
        skipCacheRead: options?.forceRefresh,
      });

      if (!response.ok) return response;
      const parsed = parseSheetValues(response.value.data);
      if (!parsed.ok) return parsed;

      return ok({
        items: parsed.value,
        updatedAt: new Date().toISOString(),
        source: response.value.stale ? 'cache' : 'network',
      });
    },
  };
};
