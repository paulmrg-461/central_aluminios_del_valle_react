import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Layers, ExternalLink } from 'lucide-react';
import { Badge, Button, EmptyState } from '../../../design-system';
import { SITE_NAME, whatsAppLink } from '../../../core/config/site';
import { setDetailPageMeta } from '../../../core/seo/meta';
import { PROJECTS } from '../domain/data';

const CATEGORY_LABEL: Record<string, string> = {
  residential: 'Residencial',
  commercial: 'Comercial',
  industrial: 'Especiales',
};

export const ProjectPage = () => {
  const { projectId } = useParams();
  const application = PROJECTS.find((item) => item.id === Number(projectId));

  useEffect(() => {
    if (application) {
      setDetailPageMeta(
        `${application.title} | ${SITE_NAME}`,
        `${application.description} Sistemas: ${application.systems}. Cotiza por WhatsApp en Cali.`,
      );
    } else {
      setDetailPageMeta(
        `Aplicación no encontrada | ${SITE_NAME}`,
        'La aplicación que buscas no existe o fue movida.',
      );
    }
  }, [application]);

  if (!application) {
    return (
      <div className="container-page section-pad pt-28 lg:pt-36">
        <EmptyState
          title="Aplicación no encontrada"
          titleAs="h1"
          description="La aplicación que buscas no existe o fue movida."
          action={
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-accent-700"
            >
              Volver a aplicaciones
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container-page">
        <Link
          to="/portfolio"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors duration-300 hover:text-accent-600 dark:text-gray-300 dark:hover:text-accent-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Volver a aplicaciones
        </Link>

        <article className="mx-auto max-w-3xl">
          <img
            src={application.image}
            alt={application.title}
            width="600"
            height="400"
            className="mb-8 w-full rounded-xl object-cover"
          />
          <div className="mb-4">
            <Badge tone="warning">{CATEGORY_LABEL[application.category] ?? application.category}</Badge>
          </div>
          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-50 md:text-4xl">
            {application.title}
          </h1>
          <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600 dark:text-gray-300">
            <span className="flex items-center">
              <Layers className="mr-2 h-4 w-4" aria-hidden />
              {application.systems}
            </span>
          </div>

          <p className="mb-8 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            {application.description}
          </p>

          <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-50">
            Qué incluye
          </h2>
          <ul className="mb-10 space-y-2">
            {application.details.map((detail) => (
              <li key={detail} className="flex items-center text-gray-700 dark:text-gray-300">
                <span className="mr-3 h-2 w-2 rounded-full bg-accent-500" aria-hidden />
                {detail}
              </li>
            ))}
          </ul>

          <div className="rounded-xl bg-accent-500 p-8 text-center text-white dark:bg-accent-600">
            <h2 className="mb-3 text-2xl font-bold">¿Necesitas materiales para esta aplicación?</h2>
            <p className="mb-6">Escríbenos por WhatsApp y te confirmamos referencias, disponibilidad y precio.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/inventory">
                <Button variant="secondary">Ver inventario</Button>
              </Link>
              <a
                href={whatsAppLink(
                  `Hola, quiero cotizar materiales para ${application.title}. ¿Me ayudan?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-accent-700"
              >
                <ExternalLink className="h-5 w-5" aria-hidden />
                Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default ProjectPage;
