import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle, Clock, Database, Package, Plus, RefreshCw, Send, Trash2 } from 'lucide-react';
import { Badge, Button, Card, DataSection, EmptyState, SearchField, SkeletonList } from '../../../design-system';
import { useToast } from '../../../notifications';
import { logger } from '../../../core/telemetry/logger';
import { whatsAppLink } from '../../../core/config/site';
import { appStorage } from '../../../core/storage/safeStorage';
import {
  addQuoteLine,
  buildQuoteMessage,
  classifyStock,
  FAMILY_LABELS,
  filterItems,
  paginate,
  setQuoteQuantity,
  summarize,
  type InventoryFamily,
  type InventoryItem,
  type QuoteLine,
  type StockFilter,
} from '../domain/inventory';
import { useInventory } from '../application/useInventory';

const PAGE_SIZE = 15;
const QUOTE_STORAGE_KEY = 'quote-lines';

const loadStoredQuote = (): readonly QuoteLine[] => {
  const stored = appStorage.get<readonly QuoteLine[]>(QUOTE_STORAGE_KEY);
  if (!Array.isArray(stored)) return [];
  return stored.filter(
    (line) =>
      typeof line?.name === 'string' &&
      line.name.trim() !== '' &&
      typeof line.quantity === 'number' &&
      line.quantity > 0,
  );
};

const STOCK_LABEL: Record<ReturnType<typeof classifyStock>, string> = {
  out: 'Sin stock',
  low: 'Stock bajo',
  healthy: 'Stock bueno',
};

const stockBadge = (quantity: number) => {
  const level = classifyStock(quantity);
  if (level === 'out') return { tone: 'danger' as const, Icon: AlertTriangle };
  if (level === 'low') return { tone: 'warning' as const, Icon: AlertTriangle };
  return { tone: 'success' as const, Icon: CheckCircle };
};

const STOCK_FILTERS: ReadonlyArray<{ value: StockFilter; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 'low', label: 'Stock bajo' },
  { value: 'out', label: 'Sin stock' },
];

const FAMILY_FILTERS: ReadonlyArray<InventoryFamily> = [
  'all',
  '5020',
  '744',
  '8025',
  '7038',
  '4215',
  'tubulares',
  'canales',
  'aln',
  'mosquiteros',
  'otros',
];

const parseStock = (value: string | null): StockFilter =>
  value === 'low' || value === 'out' ? value : 'all';

const parseFamily = (value: string | null): InventoryFamily =>
  value ? FAMILY_FILTERS.find((family) => family === value) ?? 'all' : 'all';

export const InventoryPage = () => {
  const { data, loading, error, refresh } = useInventory();
  const { push } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [stock, setStock] = useState<StockFilter>(() => parseStock(searchParams.get('stock')));
  const [family, setFamily] = useState<InventoryFamily>(() => parseFamily(searchParams.get('family')));
  const [quote, setQuote] = useState<readonly QuoteLine[]>(loadStoredQuote);
  const [visiblePages, setVisiblePages] = useState(1);
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    appStorage.set(QUOTE_STORAGE_KEY, quote);
  }, [quote]);

  const filtered = useMemo(
    () => filterItems(data?.items ?? [], { text: query, stock, family }),
    [data, query, stock, family],
  );
  const visible = useMemo(() => paginate(filtered, visiblePages, PAGE_SIZE), [filtered, visiblePages]);
  const summary = useMemo(() => summarize(data?.items ?? []), [data]);
  const period = data ? new Date(data.updatedAt).getFullYear() : null;

  useEffect(() => setVisiblePages(1), [query, stock, family]);

  useEffect(() => {
    const node = sentinel.current;
    if (!node || visible.length >= filtered.length) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) setVisiblePages((page) => page + 1);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible.length, filtered.length]);

  const syncUrl = (next: { query?: string; stock?: StockFilter; family?: InventoryFamily }) => {
    const nextQuery = next.query ?? query;
    const nextStock = next.stock ?? stock;
    const nextFamily = next.family ?? family;
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (nextStock !== 'all') params.set('stock', nextStock);
    if (nextFamily !== 'all') params.set('family', nextFamily);
    setSearchParams(params, { replace: true });
  };

  const clearFilters = () => {
    setQuery('');
    setStock('all');
    setFamily('all');
    setSearchParams({}, { replace: true });
  };

  const onSearch = (text: string) => {
    setQuery(text);
    syncUrl({ query: text });
    if (text.trim()) logger.info('inventory_search', { query: text.trim() });
  };

  const onRefresh = async () => {
    const success = await refresh();
    push(
      success
        ? { variant: 'success', title: 'Inventario actualizado' }
        : { variant: 'error', title: 'No se pudo actualizar', description: 'Intenta de nuevo en unos segundos.' },
    );
  };

  const addToQuote = (name: string) => {
    setQuote((lines) => addQuoteLine(lines, name));
    logger.info('quote_add_item', { name });
    push({ variant: 'success', title: 'Referencia agregada a tu cotización', description: name });
  };

  const onChangeQuantity = (name: string, raw: string) => {
    setQuote((lines) => setQuoteQuantity(lines, name, Number.parseInt(raw, 10) || 0));
  };

  const quoteQuantityByName = useMemo(
    () => new Map(quote.map((line) => [line.name, line.quantity])),
    [quote],
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-28 pt-28 dark:bg-surface-dark lg:pt-36">
      <div className="container-page">
        <Card className="mb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="flex items-center text-3xl font-bold text-gray-900 dark:text-gray-50">
                <Package className="mr-3 text-brand-500" aria-hidden />
                Inventario
              </h1>
              <p className="mt-1 text-gray-600 dark:text-gray-300">
                Perfiles, accesorios y vidrio — corte {period ?? '2025'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {data && (
                <span className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="mr-1 h-4 w-4" aria-hidden />
                  Actualizado: {new Date(data.updatedAt).toLocaleDateString('es-CO')}
                </span>
              )}
              <Button variant="secondary" onClick={() => void onRefresh()} loading={loading} icon={<RefreshCw className="h-4 w-4" aria-hidden />}>
                {loading ? 'Actualizando…' : 'Actualizar'}
              </Button>
            </div>
          </div>
        </Card>

        {data?.source === 'mock' && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-900 dark:border-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-200" role="status">
            <Database className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>
              <strong>Corte {period ?? '2025'}:</strong> no hay conexión en vivo con Google Sheets. Se muestran
              las existencias del último archivo de inventario cargado ({period ?? '2025'}). Confirma disponibilidad
              y precios por WhatsApp antes de comprar.
            </p>
          </div>
        )}

        <div className="mb-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {[
            { label: 'Total referencias', value: summary.totalItems.toLocaleString('es-CO'), Icon: Package },
            { label: 'Unidades totales', value: summary.totalQuantity.toLocaleString('es-CO'), Icon: Database },
            { label: 'Stock bajo', value: summary.lowStock.toLocaleString('es-CO'), Icon: AlertTriangle },
            { label: 'Sin stock', value: summary.outOfStock.toLocaleString('es-CO'), Icon: AlertTriangle },
          ].map(({ label, value, Icon }) => (
            <Card key={label} padded={false} className="p-4 sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="w-fit rounded-full bg-brand-100 p-2.5 text-brand-700 sm:p-3 dark:bg-brand-400/15 dark:text-brand-400">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                </div>
                <div className="min-w-0 sm:ml-4">
                  <p className="text-xs font-medium text-gray-600 sm:text-sm dark:text-gray-300">{label}</p>
                  <p className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-gray-50" aria-live="polite">
                    {value}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <SearchField
              value={query}
              onValueChange={onSearch}
              placeholder="Buscar por referencia (ej. CABEZAL 5020, T244)…"
              label="Buscar productos del inventario"
              className="md:max-w-sm md:flex-1"
            />
            <div role="group" aria-label="Filtrar por estado de stock" className="flex flex-wrap gap-2">
              {STOCK_FILTERS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={stock === value}
                  onClick={() => {
                    setStock(value);
                    syncUrl({ stock: value });
                  }}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors sm:px-4 sm:py-3 sm:text-sm ${
                    stock === value
                      ? 'bg-brand-400 text-black shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-surface-dark-elevated dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div role="group" aria-label="Filtrar por sistema o línea" className="scrollbar-thin mt-4 flex gap-2 overflow-x-auto pb-1">
            {FAMILY_FILTERS.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={family === value}
                onClick={() => {
                  setFamily(value);
                  syncUrl({ family: value });
                }}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                  family === value
                    ? 'bg-accent-600 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-surface-dark-elevated dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {FAMILY_LABELS[value]}
              </button>
            ))}
          </div>
        </Card>

        <Card padded={false}>
          <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
              Productos <span className="text-gray-500 dark:text-gray-400">({filtered.length})</span>
            </h2>
          </div>

          <DataSection
            loading={loading}
            error={error ? (error.code === 'not-configured' ? null : error.message) : null}
            data={data ? filtered : null}
            onRetry={() => void onRefresh()}
            skeleton={
              <div className="p-6">
                <SkeletonList rows={6} label="Cargando inventario" />
              </div>
            }
            empty={
              <EmptyState
                title="Sin resultados"
                description={
                  query || stock !== 'all' || family !== 'all'
                    ? 'No hay productos que coincidan con tu búsqueda o filtros.'
                    : 'El inventario está vacío.'
                }
                action={
                  query || stock !== 'all' || family !== 'all' ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearFilters}
                    >
                      Limpiar filtros
                    </Button>
                  ) : undefined
                }
              />
            }
          >
            <ul className="divide-y divide-gray-100 md:hidden dark:divide-gray-700/60">
              {visible.map((item: InventoryItem) => {
                const { tone, Icon } = stockBadge(item.quantity);
                const inQuote = quoteQuantityByName.get(item.name) ?? 0;
                return (
                  <li key={`${item.name}-${item.row}`} className="space-y-3 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{item.name}</p>
                      <Badge tone={tone} icon={<Icon className="h-3 w-3" aria-hidden />}>
                        {STOCK_LABEL[classifyStock(item.quantity)]}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Cantidad: <span className="font-semibold text-gray-900 dark:text-gray-100">{item.quantity.toLocaleString('es-CO')}</span>
                      </p>
                      <Button
                        variant={inQuote > 0 ? 'secondary' : 'outline'}
                        size="sm"
                        icon={inQuote > 0 ? <CheckCircle className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
                        onClick={() => addToQuote(item.name)}
                        aria-label={`Agregar ${item.name} a la cotización`}
                      >
                        {inQuote > 0 ? `En cotización (${inQuote})` : 'Agregar'}
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="hidden overflow-x-auto md:block">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-surface-dark-elevated">
                  <tr>
                    {['Producto', 'Cantidad', 'Estado', 'Cotizar'].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700/60">
                  {visible.map((item: InventoryItem) => {
                    const { tone, Icon } = stockBadge(item.quantity);
                    const inQuote = quoteQuantityByName.get(item.name) ?? 0;
                    return (
                      <tr key={`${item.name}-${item.row}`} className="hover:bg-gray-50 dark:hover:bg-surface-dark-elevated/60">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">{item.name}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-gray-100">{item.quantity.toLocaleString('es-CO')}</td>
                        <td className="px-6 py-4">
                          <Badge tone={tone} icon={<Icon className="h-3 w-3" aria-hidden />}>
                            {STOCK_LABEL[classifyStock(item.quantity)]}
                          </Badge>
                        </td>
                        <td className="px-6 py-4">
                          <Button
                            variant={inQuote > 0 ? 'secondary' : 'outline'}
                            size="sm"
                            icon={inQuote > 0 ? <CheckCircle className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
                            onClick={() => addToQuote(item.name)}
                            aria-label={`Agregar ${item.name} a la cotización`}
                          >
                            {inQuote > 0 ? `En cotización (${inQuote})` : 'Agregar'}
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {visible.length < filtered.length && (
              <div ref={sentinel} className="flex justify-center py-6">
                <Button onClick={() => setVisiblePages((page) => page + 1)}>
                  Cargar más ({filtered.length - visible.length} restantes)
                </Button>
              </div>
            )}
          </DataSection>
        </Card>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Las cantidades son de referencia del corte {period ?? '2025'}. Las referencias se agrupan por sistema
          ({FAMILY_LABELS['5020']}, {FAMILY_LABELS['744']}, {FAMILY_LABELS['8025']}, {FAMILY_LABELS['7038']}, {FAMILY_LABELS['4215']}) y línea
          ({FAMILY_LABELS.tubulares}, {FAMILY_LABELS.canales}, {FAMILY_LABELS.aln}, {FAMILY_LABELS.mosquiteros}).
        </p>
      </div>

      {quote.length > 0 && (
        <div className="fixed bottom-6 left-4 right-20 z-40 rounded-xl border border-gray-200 bg-white p-4 shadow-card-hover md:right-auto md:w-[440px] dark:border-white/10 dark:bg-surface-dark-elevated">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-50">
              Cotización: {quote.reduce((total, line) => total + line.quantity, 0)} unidades · {quote.length} referencias
            </p>
            <button
              type="button"
              onClick={() => setQuote([])}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
              aria-label="Vaciar cotización"
            >
              <Trash2 className="h-4 w-4" aria-hidden />
              Vaciar
            </button>
          </div>
          <ul className="mb-3 max-h-32 space-y-1 overflow-y-auto text-sm text-gray-700 dark:text-gray-200">
            {quote.map((line) => (
              <li key={line.name} className="flex items-center justify-between gap-2">
                <span className="truncate">{line.name}</span>
                <label className="flex shrink-0 items-center gap-1">
                  <span className="sr-only">Cantidad de {line.name}</span>
                  <input
                    type="number"
                    min={0}
                    value={line.quantity}
                    onChange={(event) => onChangeQuantity(line.name, event.target.value)}
                    className="w-16 rounded-md border border-gray-300 bg-white px-2 py-1 text-right text-sm text-gray-900 dark:border-gray-600 dark:bg-surface-dark dark:text-gray-100"
                  />
                </label>
              </li>
            ))}
          </ul>
          <a
            href={whatsAppLink(buildQuoteMessage(quote))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => logger.info('quote_whatsapp_click', { references: quote.length })}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe57]"
          >
            <Send className="h-4 w-4" aria-hidden />
            Enviar cotización por WhatsApp
          </a>
        </div>
      )}
    </div>
  );
};
