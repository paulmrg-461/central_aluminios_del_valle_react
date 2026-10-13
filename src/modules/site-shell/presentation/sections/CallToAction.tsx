import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="section-pad bg-linear-to-r from-accent-600 to-accent-700 text-white">
      <div className="container-page">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-poppins">
            ¿Listo para Comenzar tu Proyecto?
          </h2>
          <p className="text-xl mb-8 font-open-sans leading-relaxed">
            Obtén una cotización personalizada y descubre cómo podemos transformar 
            tus ideas en realidad con nuestras soluciones en aluminio y vidrio para
            proyectos en Cali y Bogotá.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/contact"
              className="bg-brand-400 text-black px-8 py-4 rounded-lg font-bold shadow-lg transition-all duration-300 hover:bg-brand-500 hover:shadow-xl flex items-center justify-center gap-2"
            >
              <span>Solicitar Cotización</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <a
              href="tel:+573013318155"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-300 hover:bg-white hover:text-accent-700 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>Llamar Ahora</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-2xl font-bold mb-2 font-poppins">500+</h3>
              <p className="text-red-50">Proyectos Completados</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2 font-poppins">98%</h3>
              <p className="text-red-50">Satisfacción del Cliente</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2 font-poppins">20+</h3>
              <p className="text-red-50">Años de Experiencia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;