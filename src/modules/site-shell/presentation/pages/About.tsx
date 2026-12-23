import { Target, Eye, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Reveal } from '../../../../design-system';
import { ADDRESS_LANDMARK, ADDRESS_SHORT, whatsAppLink } from '../../../../core/config/site';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Misión',
      description:
        'Abastecer perfiles de aluminio, accesorios y vidrio con importación directa y stock local para talleres, constructoras y distribuidores del Valle del Cauca y Colombia.'
    },
    {
      icon: Eye,
      title: 'Visión',
      description:
        'Ser el proveedor de referencia de perfiles de aluminio y vidrio en el suroccidente colombiano, reconocido por disponibilidad, precio y cumplimiento.'
    },
    {
      icon: Award,
      title: 'Valores',
      description:
        'Cumplimiento, transparencia en precios, asesoría técnica y compromiso con cada taller y proyecto que atendemos.'
    }
  ];

  const stats = [
    { value: '20+', label: 'Años de experiencia' },
    { value: '250+', label: 'Referencias en inventario' },
    { value: '18.000+', label: 'Unidades en stock local' },
    { value: '100+', label: 'Empresas y talleres atendidos en 2025' },
  ];

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container-page">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
            Sobre Nosotros
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto font-open-sans">
            Conoce la historia y el enfoque de Central de Aluminios del Valle, tu proveedor de perfiles
            de aluminio, accesorios y vidrio en Cali.
          </p>
        </div>

        {/* Company Story */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6 font-poppins">
                Nuestra Historia
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 font-open-sans">
                <p>
                  Central de Aluminios del Valle nació en 2003 con el propósito de abastecer de materiales
                  a los talleres de aluminiería y a las obras de la región. Con los años pasamos de la
                  distribución local a la importación directa de perfiles y vidrio desde China.
                </p>
                <p>
                  Hoy operamos desde nuestra bodega en {ADDRESS_SHORT} ({ADDRESS_LANDMARK}), donde
                  mantenemos stock local de sistemas como el 5020, 744, 8025, 7038 y 4215, además de
                  tubulares, canales, línea ALN, mosquiteros y accesorios.
                </p>
                <p>
                  Atendemos talleres de aluminiería, constructoras, ferreterías y distribuidores con
                  precios por volumen, cotización por WhatsApp y despachos en Cali, el Valle del Cauca y
                  otras ciudades del país.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/inventory"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-accent-700"
                >
                  Ver inventario
                </Link>
                <a
                  href={whatsAppLink('Hola, quiero conocer más sobre Central de Aluminios del Valle y sus precios.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:bg-surface-dark dark:text-gray-100 dark:hover:bg-white/10"
                >
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img
                src="/images/11815842-w600.webp"
                alt="Vista de Cali, Valle del Cauca"
                width="600"
                height="400"
                loading="lazy"
                className="w-full h-96 object-cover rounded-xl"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </Reveal>

        {/* Mission, Vision, Values */}
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {values.map((value) => {
              const IconComponent = value.icon;
              return (
                <div key={value.title} className="bg-white p-8 rounded-xl shadow-card border border-gray-100 transition-all duration-300 dark:border-white/10 dark:bg-surface-dark-elevated dark:shadow-none hover:shadow-card-hover hover:-translate-y-1">
                  <div className="bg-brand-400 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                    <IconComponent className="w-8 h-8 text-black" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
                    {value.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 font-open-sans leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Statistics */}
        <Reveal>
          <div className="bg-gray-50 rounded-2xl border border-gray-100 p-8 md:p-12 dark:border-white/10 dark:bg-surface-dark-elevated">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
                Nuestros números
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 font-open-sans">
                Stock local y trayectoria al servicio de la industria del aluminio
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl font-bold text-accent-600 mb-2 dark:text-accent-400">{stat.value}</div>
                  <p className="text-gray-600 dark:text-gray-300 font-open-sans">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
              Cifras de inventario y clientes con corte 2025. Se actualizarán con el cierre 2026.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default About;
