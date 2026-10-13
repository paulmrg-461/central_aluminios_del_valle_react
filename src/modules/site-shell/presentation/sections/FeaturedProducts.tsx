import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Wrench, Award } from 'lucide-react';

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      title: 'Perfiles de Aluminio',
      description: 'Perfiles estructurales y decorativos de alta calidad para todo tipo de construcciones.',
      image: 'https://images.pexels.com/photos/19825178/pexels-photo-19825178.jpeg?auto=compress&cs=tinysrgb&w=500',
      features: ['Resistencia superior', 'Múltiples acabados', 'Fácil instalación'],
      icon: Shield
    },
    {
      id: 2,
      title: 'Soluciones en Vidrio',
      description: 'Vidrio templado, laminado y decorativo para espacios modernos y funcionales.',
      image: 'https://images.pexels.com/photos/210158/pexels-photo-210158.jpeg?auto=compress&cs=tinysrgb&w=500',
      features: ['Vidrio templado', 'Diseños personalizados', 'Instalación profesional'],
      icon: Award
    },
    {
      id: 3,
      title: 'Fabricación Personalizada',
      description: 'Diseños únicos adaptados a tus necesidades específicas con la mejor calidad.',
      image: 'https://images.pexels.com/photos/1117452/pexels-photo-1117452.jpeg?auto=compress&cs=tinysrgb&w=500',
      features: ['Diseño exclusivo', 'Medidas precisas', 'Acabados premium'],
      icon: Wrench
    }
  ];

  return (
    <section className="section-pad bg-gray-50 dark:bg-surface-dark-elevated">
      <div className="container-page">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
            Nuestros Productos Destacados
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-open-sans">
            Importamos directamente desde China y fabricamos soluciones en aluminio y vidrio
            para los proyectos más exigentes de Colombia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => {
            const IconComponent = product.icon;
            return (
              <div
                key={product.id}
                className="group bg-white border border-gray-200 rounded-xl shadow-card dark:bg-surface-dark dark:border-white/10 overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-brand-400 p-2 rounded-lg shadow-md">
                    <IconComponent className="w-6 h-6 text-black" aria-hidden="true" />
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-3 font-poppins">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 font-open-sans leading-relaxed">
                    {product.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                        <div className="w-2 h-2 bg-brand-400 rounded-full mr-3 shrink-0" aria-hidden="true"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 rounded-md py-1 -my-1 text-accent-600 font-semibold transition-colors duration-300 hover:text-accent-700 hover:underline underline-offset-4 dark:text-accent-400 dark:hover:text-accent-100"
                  >
                    Ver más detalles
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-accent-600 text-white px-8 py-3.5 rounded-lg font-semibold shadow-md transition-all duration-300 hover:bg-accent-700 hover:shadow-lg"
          >
            Ver Todos los Productos
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;