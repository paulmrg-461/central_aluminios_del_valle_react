import { Users, Clock, MapPin, Ship, Package, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';
import { whatsAppLink } from '../../../../core/config/site';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Ship,
      title: 'Importadores directos',
      description: 'Traemos vidrio y aluminio directamente desde China, sin intermediarios: precio de fábrica y disponibilidad real.',
      stat: 'Directo'
    },
    {
      icon: Package,
      title: 'Stock local en Cali',
      description: 'Más de 250 referencias de perfiles, accesorios y vidrio para despachar desde nuestra bodega en El Porvenir.',
      stat: '250+'
    },
    {
      icon: Users,
      title: 'Enfoque B2B',
      description: 'Atendemos talleres de aluminiería, constructoras, ferreterías y distribuidores, con precios por volumen.',
      stat: 'B2B'
    },
    {
      icon: MapPin,
      title: 'Despachos y entregas',
      description: 'Entregas en Cali y el Valle del Cauca, con despachos a otras ciudades según el pedido.',
      stat: 'Cali'
    },
    {
      icon: Clock,
      title: 'Más de 20 años',
      description: 'Dos décadas acompañando proyectos de aluminio y vidrio en la región, con atención directa.',
      stat: '20+'
    },
    {
      icon: Headphones,
      title: 'Asesoría técnica',
      description: 'Te ayudamos a elegir el sistema, calcular cantidades y completar tu lista de materiales.',
      stat: '1:1'
    }
  ];

  return (
    <section className="section-pad bg-white dark:bg-surface-dark">
      <div className="container-page">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
            ¿Por Qué Comprar con Nosotros?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-open-sans">
            Importadores directos de vidrio y aluminio desde China, con bodega y atención en Cali para
            talleres, constructoras y distribuidores del Valle del Cauca.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason) => {
            const IconComponent = reason.icon;
            return (
              <div key={reason.title} className="text-center group">
                <div className="relative mx-auto w-20 h-20 bg-brand-400 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 group-hover:bg-brand-500">
                  <IconComponent className="w-8 h-8 text-black" aria-hidden="true" />
                  <div className="absolute -top-2 -right-2 bg-accent-600 text-white text-xs font-bold px-2 py-1 rounded-full shadow-md">
                    {reason.stat}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 font-poppins">
                  {reason.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 font-open-sans leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gray-50 rounded-2xl dark:bg-surface-dark-elevated p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
                Así de fácil es comprar
              </h3>
              <ol className="space-y-4 text-gray-600 dark:text-gray-300 font-open-sans">
                <li>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">1. Consulta el inventario</span>{' '}
                  por sistema o referencia y agrega lo que necesitas a tu cotización.
                </li>
                <li>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">2. Envía tu lista por WhatsApp</span>{' '}
                  y te confirmamos disponibilidad, precio y tiempo de entrega.
                </li>
                <li>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">3. Recoge en Cali o coordina el despacho</span>{' '}
                  en nuestra bodega de El Porvenir, cerca a la Galería.
                </li>
              </ol>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/inventory"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-accent-700"
                >
                  Ver inventario
                </Link>
                <a
                  href={whatsAppLink('Hola, quiero cotizar perfiles de aluminio y vidrio.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:bg-surface-dark dark:text-gray-100 dark:hover:bg-white/10"
                >
                  Cotizar por WhatsApp
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img
                src="/images/2040476-w600.webp"
                alt="Perfiles de aluminio y vidrio para ventanería"
                width="600"
                height="400"
                loading="lazy"
                className="w-full h-64 object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
