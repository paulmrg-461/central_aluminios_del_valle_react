import { useMemo, useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, EmptyState } from '../../../design-system';
import { whatsAppLink } from '../../../core/config/site';
import { PROJECTS } from '../domain/data';
import { filterProjects, type ProjectCategory } from '../domain/catalog';

const FILTERS: ReadonlyArray<{ id: 'all' | ProjectCategory; name: string }> = [
  { id: 'all', name: 'Todas' },
  { id: 'residential', name: 'Residencial' },
  { id: 'commercial', name: 'Comercial' },
  { id: 'industrial', name: 'Especiales' },
];

const CATEGORY_LABEL = (id: string) => FILTERS.find((f) => f.id === id)?.name ?? 'Aplicación';

export const PortfolioPage = () => {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const applications = useMemo(() => filterProjects(PROJECTS, filter), [filter]);

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">
            Aplicaciones y sistemas
          </h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            Conoce las aplicaciones más comunes de nuestros perfiles, accesorios y vidrio. Si tu proyecto
            requiere una referencia específica, te ayudamos a identificarla y cotizarla.
          </p>
        </div>

        <div role="group" aria-label="Filtrar aplicaciones por tipo" className="mb-12 flex flex-wrap justify-center gap-4">
          {FILTERS.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={`rounded-full px-6 py-3 font-medium transition-all duration-300 ${
                filter === id
                  ? 'bg-accent-500 text-white shadow-lg'
                  : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-surface-dark-elevated dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {applications.length === 0 ? (
          <EmptyState
            title="No hay aplicaciones en esta categoría"
            description="Prueba con otra categoría para ver más aplicaciones."
            action={
              <Button variant="outline" size="sm" onClick={() => setFilter('all')}>
                Ver todas
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {applications.map((application) => (
              <Card
                key={application.id}
                padded={false}
                className="group overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={application.image}
                    alt={application.title}
                    width="600"
                    height="400"
                    loading="lazy"
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute right-4 top-4">
                    <Badge tone="warning">{CATEGORY_LABEL(application.category)}</Badge>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-50">{application.title}</h2>

                  <div className="mb-4 flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <Layers className="mr-2 h-4 w-4" aria-hidden />
                    {application.systems}
                  </div>

                  <p className="mb-4 text-gray-600 dark:text-gray-300">{application.description}</p>

                  <div className="mb-4">
                    <h3 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">Incluye:</h3>
                    <ul className="space-y-1">
                      {application.details.map((detail) => (
                        <li key={detail} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                          <span className="mr-3 h-2 w-2 rounded-full bg-accent-500" aria-hidden />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/portfolio/${application.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 font-medium text-gray-800 transition-colors hover:bg-gray-200 dark:bg-surface-dark dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    <span>Ver Detalles</span>
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-16 rounded-2xl bg-accent-500 p-8 text-center text-white md:p-12 dark:bg-accent-600">
          <h2 className="mb-4 text-3xl font-bold">¿Buscas materiales para tu proyecto?</h2>
          <p className="mb-6 text-xl">
            Revisa nuestro inventario o envíanos tu lista por WhatsApp y te confirmamos disponibilidad y precio.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/inventory"
              className="inline-block rounded-lg bg-brand-400 px-8 py-3 font-semibold text-black transition-colors hover:bg-brand-500"
            >
              Ver inventario
            </Link>
            <a
              href={whatsAppLink('Hola, quiero cotizar materiales para un proyecto de aluminio y vidrio.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg border-2 border-white px-8 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-accent-700"
            >
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
