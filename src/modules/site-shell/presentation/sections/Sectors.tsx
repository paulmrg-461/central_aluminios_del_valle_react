import { Link } from 'react-router-dom';
import { Building2, HardHat, Store, Ruler, ArrowRight } from 'lucide-react';
import { logger } from '../../../../core/telemetry/logger';
import { whatsAppLink } from '../../../../core/config/site';

const Sectors = () => {
  const sectors = [
    {
      icon: Building2,
      title: 'Talleres de aluminiería',
      description: 'Compra recurrente de perfiles, accesorios y vidrio por referencia. Precios por volumen y disponibilidad para tu taller.',
    },
    {
      icon: HardHat,
      title: 'Constructoras y obra',
      description: 'Materiales para ventanería, divisiones y cerramientos con cotización según despiece y fechas del proyecto.',
    },
    {
      icon: Store,
      title: 'Ferreterías y distribuidores',
      description: 'Abastecimiento mayorista para tu punto de venta, con referencias de rotación y despachos coordinados.',
    },
    {
      icon: Ruler,
      title: 'Arquitectos e instaladores',
      description: 'Asesoría para elegir el sistema y la referencia correcta según medidas, acabado y aplicación.',
    },
  ];

  return (
    <section className="section-pad bg-gray-50 dark:bg-surface-dark-elevated">
      <div className="container-page">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
            ¿Para quién trabajamos?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-open-sans">
            Central de Aluminios del Valle abastece talleres, obras y puntos de venta en Cali, el Valle del
            Cauca y otras ciudades del país.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {sectors.map((sector) => {
            const Icon = sector.icon;
            return (
              <div
                key={sector.title}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/10 dark:bg-surface-dark"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-400 text-black">
                  <Icon className="h-7 w-7" aria-hidden />
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-gray-50">{sector.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{sector.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href={whatsAppLink('Hola, quiero conocer precios y condiciones para compra mayorista.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => logger.info('whatsapp_click', { source: 'sectors' })}
            className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-8 py-3.5 font-semibold text-white shadow-md transition-colors hover:bg-accent-700"
          >
            <span>Hablar de precios mayoristas</span>
            <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            ¿Ya sabes qué necesitas? <Link to="/inventory" className="font-semibold text-accent-600 underline-offset-4 hover:underline dark:text-accent-400">Consulta el inventario</Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Sectors;
