import { Users, Clock, Medal, Headphones, Ship, MapPin } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Ship,
      title: 'Importadores Directos',
      description: 'Traemos vidrio y aluminio directamente desde China, sin intermediarios: mejor precio y disponibilidad.',
      stat: 'Directo'
    },
    {
      icon: Users,
      title: 'Más de 20 Años de Experiencia',
      description: 'Somos líderes en el Valle del Cauca con décadas de experiencia en soluciones de aluminio y vidrio.',
      stat: '20+'
    },
    {
      icon: MapPin,
      title: 'Cobertura Cali y Bogotá',
      description: 'Atendemos proyectos en Cali, Bogotá y todo el Valle del Cauca con el mismo estándar de calidad.',
      stat: 'CO'
    },
    {
      icon: Clock,
      title: 'Entregas Puntuales',
      description: 'Cumplimos con los tiempos acordados, garantizando que tu proyecto se complete según lo planeado.',
      stat: '98%'
    },
    {
      icon: Medal,
      title: 'Calidad Garantizada',
      description: 'Utilizamos materiales de primera calidad y procesos certificados para asegurar la excelencia.',
      stat: '100%'
    },
    {
      icon: Headphones,
      title: 'Soporte Integral',
      description: 'Desde el diseño hasta la instalación, te acompañamos en cada paso del proceso.',
      stat: '24/7'
    }
  ];

  return (
    <section className="section-pad bg-white dark:bg-surface-dark">
      <div className="container-page">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
            ¿Por Qué Elegirnos?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-open-sans">
            Importadores directos de vidrio y aluminio desde China y tu socio confiable
            para proyectos de construcción en Cali, Bogotá y el Valle del Cauca.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            return (
              <div key={index} className="text-center group">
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
                Certificaciones y Garantías
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 font-open-sans leading-relaxed">
                Nuestros productos cumplen con las normas internacionales más exigentes 
                y ofrecemos garantía completa en todos nuestros trabajos.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 dark:bg-surface-dark dark:border-white/10">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-50 mb-2">ISO 9001</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Gestión de Calidad</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 dark:bg-surface-dark dark:border-white/10">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-50 mb-2">ICONTEC</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">Normas Técnicas</p>
                </div>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/2040476/pexels-photo-2040476.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Fachada de vidrio tipo muro cortina"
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