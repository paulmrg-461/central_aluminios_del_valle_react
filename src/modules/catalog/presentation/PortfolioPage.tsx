import { useMemo, useState } from 'react';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, EmptyState } from '../../../design-system';
import { PROJECTS } from '../domain/data';
import { filterProjects, type ProjectCategory } from '../domain/catalog';

const FILTERS: ReadonlyArray<{ id: 'all' | ProjectCategory; name: string }> = [
  { id: 'all', name: 'Todos' },
  { id: 'residential', name: 'Residencial' },
  { id: 'commercial', name: 'Comercial' },
  { id: 'industrial', name: 'Industrial' },
];

const categoryLabel = (id: string) => FILTERS.find((f) => f.id === id)?.name ?? 'Proyecto';

export const PortfolioPage = () => {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const projects = useMemo(() => filterProjects(PROJECTS, filter), [filter]);

  return (
    <div className="section-pad pt-32">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">Nuestro Portafolio</h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            Descubre los proyectos que hemos realizado con éxito, desde construcciones residenciales hasta
            complejos comerciales e industriales.
          </p>
        </div>

        <div role="group" aria-label="Filtrar proyectos por categoría" className="mb-12 flex flex-wrap justify-center gap-4">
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

        {projects.length === 0 ? (
          <EmptyState
            title="No hay proyectos en esta categoría"
            description="Prueba con otro filtro para ver más proyectos realizados."
            action={
              <Button variant="outline" size="sm" onClick={() => setFilter('all')}>
                Ver todos
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card
                key={project.id}
                padded={false}
                className="group overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    width="600"
                    height="400"
                    loading="lazy"
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute right-4 top-4">
                    <Badge tone="warning">{categoryLabel(project.category)}</Badge>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-50">{project.title}</h2>

                  <div className="mb-2 flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <MapPin className="mr-2 h-4 w-4" aria-hidden />
                    {project.location}
                  </div>
                  <div className="mb-4 flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <Calendar className="mr-2 h-4 w-4" aria-hidden />
                    {project.year}
                  </div>

                  <p className="mb-4 text-gray-600 dark:text-gray-300">{project.description}</p>

                  <div className="mb-4">
                    <h3 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">Detalles del Proyecto:</h3>
                    <ul className="space-y-1">
                      {project.details.map((detail) => (
                        <li key={detail} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                          <span className="mr-3 h-2 w-2 rounded-full bg-accent-500" aria-hidden />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 font-medium text-gray-800 transition-colors hover:bg-gray-200 dark:bg-surface-dark dark:text-gray-200 dark:hover:bg-gray-700"
                  >
                    <span>Ver Detalles</span>
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}

        <div className="mt-16 rounded-2xl bg-accent-500 p-8 text-center text-white md:p-12 dark:bg-accent-600">
          <h2 className="mb-4 text-3xl font-bold">¿Tienes un Proyecto en Mente?</h2>
          <p className="mb-6 text-xl">
            Nos encantaría ser parte de tu próximo proyecto. Contáctanos para una consulta gratuita.
          </p>
          <Link
            to="/contact"
            className="inline-block rounded-lg bg-brand-400 px-8 py-3 font-semibold text-black transition-colors hover:bg-brand-500"
          >
            Iniciar Proyecto
          </Link>
        </div>
      </div>
    </div>
  );
};
