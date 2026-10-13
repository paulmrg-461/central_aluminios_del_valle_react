import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, Database, Package, RefreshCw } from 'lucide-react';
import { Badge, Button, Card, DataSection, EmptyState, SearchField, SkeletonList } from '../../../design-system';
import { useToast } from '../../../notifications';
import { logger } from '../../../core/telemetry/logger';
import { classifyStock, filterItems, paginate, summarize, type InventoryItem, type StockFilter } from '../domain/inventory';
import { useInventory } from '../application/useInventory';

const PAGE_SIZE = 15;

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

const FILTERS: ReadonlyArray<{ value: StockFilter; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 'low', label: 'Stock bajo' },
  { value: 'out', label: 'Sin stock' },
];

export const InventoryPage = () => {
  const { data, loading, error, refresh } = useInventory();
  const { push } = useToast();
  const [query, setQuery] = useState('');
  const [stock, setStock] = useState<StockFilter>('all');
  const [visiblePages, setVisiblePages] = useState(1);
  const sentinel = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () => filterItems(data?.items ?? [], { text: query, stock }),
    [data, query, stock],
  );
  const visible = useMemo(() => paginate(filtered, visiblePages, PAGE_SIZE), [filtered, visiblePages]);
  const summary = useMemo(() => summarize(data?.items ?? []), [data]);

  useEffect(() => setVisiblePages(1), [query, stock]);

  useEffect(() => {
    const node = sentinel.current;
    if (!node || visible.length >= filtered.length) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) setVisiblePages((page) => page + 1);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible.length, filtered.length]);

  const onSearch = (text: string) => {
    setQuery(text);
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

  return (
    <div className="min-h-screen bg-gray-50 py-8 dark:bg-surface-dark">
      <div className="container-page">
        <Card className="mb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="flex items-center text-3xl font-bold text-gray-900 dark:text-gray-50">
                <Package className="mr-3 text-brand-500" aria-hidden />
                Inventario
              </h1>
              <p className="mt-1 text-gray-600 dark:text-gray-300">Sistema 5020 — existencias en tiempo real</p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {data && (
                <span className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                  <Clock className="mr-1 h-4 w-4" aria-hidden />
                  Actualizado: {new Date(data.updatedAt).toLocaleString('es-CO')}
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
              <strong>Snapshot local:</strong> Google Sheets no está configurada. Se muestran los datos reales de{' '}
              <code>docs/INVENTARIO.xlsx</code> (ver fecha de actualización arriba) — pueden no reflejar el stock más
              reciente.
            </p>
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Total productos', value: summary.totalItems.toLocaleString('es-CO'), Icon: Package },
            { label: 'Unidades totales', value: summary.totalQuantity.toLocaleString('es-CO'), Icon: Database },
            { label: 'Stock bajo', value: summary.lowStock.toLocaleString('es-CO'), Icon: AlertTriangle },
            { label: 'Sin stock', value: summary.outOfStock.toLocaleString('es-CO'), Icon: AlertTriangle },
          ].map(({ label, value, Icon }) => (
            <Card key={label}>
              <div className="flex items-center">
                <div className="rounded-full bg-brand-100 p-3 text-brand-700 dark:bg-brand-400/15 dark:text-brand-400">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-300">{label}</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-50" aria-live="polite">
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
              placeholder="Buscar producto…"
              label="Buscar productos del inventario"
              className="md:max-w-sm md:flex-1"
            />
            <div role="group" aria-label="Filtrar por estado de stock" className="flex flex-wrap gap-2">
              {FILTERS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={stock === value}
                  onClick={() => setStock(value)}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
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
                  query || stock !== 'all'
                    ? 'No hay productos que coincidan con tu búsqueda o filtro.'
                    : 'El inventario está vacío.'
                }
                action={
                  query || stock !== 'all' ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setQuery('');
                        setStock('all');
                      }}
                    >
                      Limpiar filtros
                    </Button>
                  ) : undefined
                }
              />
            }
          >
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-surface-dark-elevated">
                  <tr>
                    {['Producto', 'Cantidad', 'Estado', 'Fila'].map((heading) => (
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
                    return (
                      <tr key={`${item.name}-${item.row}`} className="hover:bg-gray-50 dark:hover:bg-surface-dark-elevated/60">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">{item.name}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-gray-100">{item.quantity.toLocaleString('es-CO')}</td>
                        <td className="px-6 py-4">
                          <Badge tone={tone} icon={<Icon className="h-3 w-3" aria-hidden />}>
                            {STOCK_LABEL[classifyStock(item.quantity)]}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">Fila {item.row}</td>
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
      </div>
    </div>
  );
};
