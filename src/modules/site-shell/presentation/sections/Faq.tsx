import { HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { whatsAppLink, ADDRESS_SHORT, HOURS, PHONE_DISPLAY, PHONE_HREF } from '../../../../core/config/site';

const FAQ_ITEMS = [
  {
    question: '¿A quién atienden en Central de Aluminios del Valle?',
    answer:
      'Atendemos talleres de aluminiería, constructoras, ferreterías, distribuidores, arquitectos e instaladores. También despachamos a personas naturales según la referencia y cantidad.',
  },
  {
    question: '¿Venden al detal y al por mayor?',
    answer:
      'Sí. Manejamos precios según volumen y referencia: compras pequeñas para reposición de taller y pedidos mayoristas para proyectos o puntos de venta.',
  },
  {
    question: '¿Cómo consulto disponibilidad y precios?',
    answer:
      'En la sección Inventario puedes filtrar por sistema (5020, 744, 8025, 7038, 4215, tubulares, canales, ALN, mosquiteros), agregar referencias a tu cotización y enviarla por WhatsApp. Te confirmamos existencias y precio actualizado.',
  },
  {
    question: '¿Hacen despachos fuera de Cali?',
    answer:
      'Entregamos en Cali y el Valle del Cauca, y coordinamos despachos a otras ciudades del país según el pedido. El costo y el tiempo se confirman al cotizar.',
  },
  {
    question: '¿Dónde están ubicados y qué horario tienen?',
    answer: `Estamos en ${ADDRESS_SHORT}, cerca a la Galería. Atendemos ${HOURS}.`,
  },
  {
    question: '¿Emiten factura de venta?',
    answer:
      'Sí, emitimos factura de venta. Si tu empresa requiere datos específicos para la facturación, envíalos al momento de confirmar el pedido.',
  },
];

const Faq = () => {
  return (
    <section className="section-pad bg-white dark:bg-surface-dark" id="preguntas-frecuentes">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-400 text-black">
              <HelpCircle className="h-7 w-7" aria-hidden />
            </div>
            <h2 className="mb-4 font-poppins text-3xl font-bold text-gray-900 dark:text-gray-50 md:text-4xl">
              Preguntas frecuentes
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Lo que más nos preguntan los talleres y obras antes de comprar.
            </p>
          </div>

          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-gray-200 bg-gray-50 p-5 transition-colors open:bg-white dark:border-white/10 dark:bg-surface-dark-elevated dark:open:bg-surface-dark"
              >
                <summary className="cursor-pointer list-none font-semibold text-gray-900 marker:hidden dark:text-gray-50">
                  <span className="flex items-start justify-between gap-4">
                    <span>{item.question}</span>
                    <span className="mt-1 shrink-0 text-accent-600 transition-transform group-open:rotate-45 dark:text-accent-400" aria-hidden>
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-gray-600 dark:text-gray-300">{item.answer}</p>
              </details>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="mb-4 text-gray-600 dark:text-gray-300">¿Tienes otra duda sobre referencias o despachos?</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={whatsAppLink('Hola, tengo una consulta sobre perfiles de aluminio y vidrio.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-700"
              >
                Preguntar por WhatsApp
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:bg-surface-dark dark:text-gray-100 dark:hover:bg-white/10"
              >
                Llamar al {PHONE_DISPLAY}
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
              También puedes ver el <Link to="/inventory" className="font-semibold text-accent-600 underline-offset-4 hover:underline dark:text-accent-400">inventario por referencia</Link>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
