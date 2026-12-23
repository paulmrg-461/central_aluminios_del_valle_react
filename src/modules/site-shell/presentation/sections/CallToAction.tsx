import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { logger } from '../../../../core/telemetry/logger';
import { whatsAppLink, PHONE_DISPLAY, PHONE_HREF } from '../../../../core/config/site';

const CallToAction = () => {
  return (
    <section className="section-pad bg-linear-to-r from-accent-600 to-accent-700 text-white">
      <div className="container-page">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-poppins">
            ¿Necesitas perfiles, accesorios o vidrio?
          </h2>
          <p className="text-xl mb-8 font-open-sans leading-relaxed">
            Envíanos tu lista por WhatsApp o visítanos en El Porvenir, Cali. Te confirmamos disponibilidad,
            precio y tiempo de entrega para tu taller o proyecto.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href={whatsAppLink('Hola, quiero cotizar perfiles de aluminio y vidrio.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logger.info('whatsapp_click', { source: 'cta' })}
              className="bg-brand-400 text-black px-8 py-4 rounded-lg font-bold shadow-lg transition-all duration-300 hover:bg-brand-500 hover:shadow-xl flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Cotizar por WhatsApp</span>
            </a>
            <a
              href={PHONE_HREF}
              onClick={() => logger.info('call_click', { source: 'cta' })}
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-300 hover:bg-white hover:text-accent-700 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-2xl font-bold mb-2 font-poppins">250+</h3>
              <p className="text-red-50">Referencias en inventario</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2 font-poppins">18.000+</h3>
              <p className="text-red-50">Unidades en stock local</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2 font-poppins">20+ años</h3>
              <p className="text-red-50">De experiencia en el sector</p>
            </div>
          </div>

          <div className="mt-10">
            <Link
              to="/inventory"
              className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:text-brand-200"
            >
              Ver inventario y armar tu cotización
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
