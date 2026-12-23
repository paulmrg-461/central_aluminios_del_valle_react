import { useMemo, useState } from 'react';
import { ArrowRight, Filter, Layers, Frame, Box } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, EmptyState, SearchField } from '../../../design-system';
import { whatsAppLink } from '../../../core/config/site';
import { logger } from '../../../core/telemetry/logger';
import { PRODUCTS } from '../domain/data';
import { filterProducts, paginate, type ProductCategory } from '../domain/catalog';

const PAGE_SIZE = 4;

const CATEGORIES: ReadonlyArray<{ id: 'all' | ProductCategory; name: string }> = [
  { id: 'all', name: 'Todos' },
  { id: 'aluminum', name: 'Sistemas y perfiles' },
  { id: 'glass', name: 'Vidrio y accesorios' },
  { id: 'custom', name: 'Fabricación especial' },
];

const CATEGORY_LABEL = (id: string) => CATEGORIES.find((c) => c.id === id)?.name ?? 'Producto';

const productCode = (name: string, category: ProductCategory): string => {
  const match = name.match(/\d{3,4}/);
  if (match) return match[0];
  if (category === 'glass') return 'VIDRIO';
  if (category === 'custom') return 'ESPECIAL';
  return 'PERFILES';
};

const CategoryIcon = ({ category }: { category: ProductCategory }) => {
  const Icon = category === 'aluminum' ? Layers : category === 'glass' ? Frame : Box;
  return <Icon className="h-8 w-8 shrink-0" aria-hidden />;
};

const productInventoryHref = (name: string, category: ProductCategory): string => {
  const code = productCode(name, category);
  return /^\d+$/.test(code) ? `/inventory?q=${encodeURIComponent(code)}` : '/inventory';
};

export const ProductsPage = () => {
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [text, setText] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => filterProducts(PRODUCTS, { text, category }), [text, category]);
  const visible = useMemo(() => paginate(filtered, page, PAGE_SIZE), [filtered, page]);
  const hasFilters = text.trim() !== '' || category !== 'all';

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">Nuestros Productos</h1>
          <p className="mx-auto max-w-2xl text-xl text-gray-600 dark:text-gray-300">
            Sistemas de perfiles de aluminio, tubulares, canales, accesorios y vidrio para talleres de
            aluminiería y constructoras. Consulta existencias en el inventario y pide tu cotización por WhatsApp.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/inventory"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-400 px-6 py-3 font-semibold text-black transition-colors hover:bg-brand-500"
            >
              Ver inventario
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={whatsAppLink('Hola, quiero recibir la lista de precios y disponibilidad de productos.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:text-gray-100 dark:hover:bg-white/10"
            >
              Pedir lista de precios
            </a>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <SearchField
              value={text}
              onValueChange={(next) => {
                setText(next);
                setPage(1);
              }}
              placeholder="Buscar sistema o producto…"
              label="Buscar productos"
              className="w-full md:max-w-md"
            />
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Filter className="h-5 w-5" aria-hidden />
              <span className="font-medium">Filtrar por:</span>
            </div>
          </div>

          <div role="group" aria-label="Filtrar por categoría" className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={category === id}
                onClick={() => {
                  setCategory(id);
                  setPage(1);
                }}
                className={`rounded-full px-4 py-2.5 font-medium transition-colors ${
                  category === id
                    ? 'bg-brand-400 text-black shadow-sm'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-surface-dark-elevated dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {filtered.length} productos encontrados
        </p>

        {filtered.length === 0 ? (
          <EmptyState
            title="No se encontraron productos"
            description="No hay productos que coincidan con tu búsqueda o categoría seleccionada."
            action={
              hasFilters ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setText('');
                    setCategory('all');
                    setPage(1);
                  }}
                >
                  Limpiar filtros
                </Button>
              ) : undefined
            }
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {visible.map((product) => (
                <Card
                  key={product.id}
                  padded={false}
                  className="group overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
                >
                  <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gray-900 dark:bg-gray-950">
                    <div className="relative flex items-center gap-3 text-brand-400">
                      <CategoryIcon category={product.category} />
                      <span className="font-poppins text-4xl font-extrabold tracking-tight text-white">
                        {productCode(product.name, product.category)}
                      </span>
                    </div>
                    <div className="absolute right-4 top-4">
                      <Badge tone="danger">{CATEGORY_LABEL(product.category)}</Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-50">{product.name}</h2>
                    <p className="mb-4 text-gray-600 dark:text-gray-300">{product.description}</p>

                    <div className="mb-4">
                      <h3 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">Incluye:</h3>
                      <ul className="space-y-1">
                        {product.features.map((feature) => (
                          <li key={feature} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                            <span className="mr-3 h-2 w-2 rounded-full bg-brand-400" aria-hidden />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div className="space-y-1">
                        <span className="block text-sm font-semibold text-accent-600 dark:text-accent-400">{product.price}</span>
                        <Link
                          to={productInventoryHref(product.name, product.category)}
                          className="inline-block text-sm font-semibold text-gray-700 underline-offset-4 hover:text-accent-600 hover:underline dark:text-gray-200 dark:hover:text-accent-400"
                        >
                          Ver existencias
                        </Link>
                      </div>
                      <a
                        href={whatsAppLink(
                          `Hola, quiero cotizar ${product.name}. ¿Me confirman disponibilidad y precio?`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => logger.info('whatsapp_click', { source: 'product', product: product.name })}
                        className="flex items-center gap-2 rounded-lg bg-brand-400 px-4 py-2.5 font-semibold text-black shadow-sm transition-colors hover:bg-brand-500"
                      >
                        <span>Cotizar</span>
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </a>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {visible.length < filtered.length && (
              <div className="mt-10 text-center">
                <Button variant="outline" onClick={() => setPage((p) => p + 1)}>
                  Cargar más ({filtered.length - visible.length} restantes)
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
