import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Frame, Package } from 'lucide-react';

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      title: 'Sistemas de perfiles',
      description: 'Líneas 5020, 744, 8025, 7038 y 4215 con disponibilidad por referencia y acabado.',
      image: '/images/19825178-w500.webp',
      features: ['Cabezal, sillar, jamba y traslape', 'Enganches y horizontales', 'NAT, BP y NEG'],
      icon: Layers
    },
    {
      id: 2,
      title: 'Tubulares, canales y línea ALN',
      description: 'Tubulares T, canales U y referencias ALN para cerramientos y divisiones.',
      image: '/images/1117452-w500.webp',
      features: ['T244, T215, T103 y más', 'Canales U66, U68, U71, U78', 'Línea ALN y mosquiteros'],
      icon: Frame
    },
    {
      id: 3,
      title: 'Accesorios y vidrio',
      description: 'Todo lo necesario para completar tu pedido en un solo lugar: accesorios por sistema y vidrio a medida.',
      image: '/images/2040476-w500.webp',
      features: ['Enganches, traslapes y sillares', 'Rodamientos, chapas y empaques', 'Cotización de vidrio según medida'],
      icon: Package
    }
  ];

  return (
    <section className="section-pad bg-gray-50 dark:bg-surface-dark-elevated">
      <div className="container-page">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4 font-poppins">
            Qué encuentras en Central de Aluminios del Valle
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-open-sans">
            Importamos directamente desde China y mantenemos stock local en Cali para que tu taller no
            pare por una referencia faltante.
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
                    width="500"
                    height="333"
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
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                        <div className="w-2 h-2 bg-brand-400 rounded-full mr-3 shrink-0" aria-hidden="true"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/inventory"
                    className="inline-flex items-center gap-2 rounded-md py-1 -my-1 text-accent-600 font-semibold transition-colors duration-300 hover:text-accent-700 hover:underline underline-offset-4 dark:text-accent-400 dark:hover:text-accent-100"
                  >
                    Consultar existencias
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-2 bg-accent-600 text-white px-8 py-3.5 rounded-lg font-semibold shadow-md transition-all duration-300 hover:bg-accent-700 hover:shadow-lg"
          >
            Ver líneas y productos
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
          <Link
            to="/inventory"
            className="inline-flex items-center justify-center gap-2 border border-gray-300 bg-white px-8 py-3.5 rounded-lg font-semibold text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:bg-surface-dark dark:text-gray-100 dark:hover:bg-white/10"
          >
            Inventario por referencia
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
