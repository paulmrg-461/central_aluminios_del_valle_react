import { ArrowRight, CheckCircle, MapPin, MessageCircle, Package, Ship, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ADDRESS_LANDMARK,
  ADDRESS_LINES,
  HOURS,
  MAP_LINK,
  PHONE_DISPLAY,
  PHONE_HREF,
  whatsAppLink,
} from '../../../../core/config/site';

type LocalLandingProps = {
  readonly variant: 'perfiles' | 'porvenir';
};

const SYSTEMS = [
  'Sistema 5020 (cabezal, sillar, jamba, traslape, enganche y horizontal)',
  'Sistema 744 (línea completa en natural, blanco y negro)',
  'Sistema 8025 (perfiles y accesorios de ensamble)',
  'Sistema 7038 (perfiles rectos y curvos, adaptadores)',
  'Sistema 4215, tubulares T, canales U y línea ALN',
  'Mosquiteros, rodamientos, chapas y accesorios',
];

const PerfilesPage = () => (
  <>
    <section className="bg-gray-50 pt-28 pb-16 lg:pt-36 dark:bg-surface-dark">
      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full bg-brand-400 px-4 py-1.5 text-sm font-semibold text-black">
            Importadores directos · Cali, Valle del Cauca
          </span>
          <h1 className="mb-5 font-poppins text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">
            Perfiles de aluminio en Cali: sistemas 5020, 744, 8025 y más
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            Compra perfiles de aluminio, accesorios y vidrio con stock local en Cali para talleres de
            aluminiería, constructoras y distribuidores. Importación directa desde China y precios según
            volumen.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/inventory"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-400 px-7 py-3.5 font-semibold text-black shadow-md transition-colors hover:bg-brand-500"
            >
              Ver inventario por referencia
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <a
              href={whatsAppLink('Hola, busco perfiles de aluminio en Cali. ¿Me comparten disponibilidad y precios?')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-7 py-3.5 font-semibold text-white shadow-md transition-colors hover:bg-accent-700"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <section className="section-pad bg-white dark:bg-surface-dark">
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 font-poppins text-3xl font-bold text-gray-900 dark:text-gray-50">
            Sistemas y líneas que manejamos
          </h2>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Manejamos las referencias de mayor rotación en aluminiería, con acabados natural, blanco y
            negro. Consulta el inventario para ver cantidades por referencia y confirmar disponibilidad.
          </p>
          <ul className="space-y-3">
            {SYSTEMS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-600 dark:text-accent-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-surface-dark-elevated">
            <Package className="mb-3 h-7 w-7 text-accent-600 dark:text-accent-400" aria-hidden />
            <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-50">Stock local en Cali</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Más de 250 referencias y 18.000 unidades en inventario (corte 2025), con bodega en el
              barrio El Porvenir, cerca a la Galería.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-surface-dark-elevated">
            <Ship className="mb-3 h-7 w-7 text-accent-600 dark:text-accent-400" aria-hidden />
            <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-50">Precios por volumen</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Atendemos compras de reposición y pedidos mayoristas. Envía tu lista de referencias y
              cantidades por WhatsApp para recibir precio y tiempo de entrega.
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-surface-dark-elevated">
            <Clock className="mb-3 h-7 w-7 text-accent-600 dark:text-accent-400" aria-hidden />
            <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-50">Horario de atención</h2>
            <p className="text-gray-600 dark:text-gray-300">{HOURS}</p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {PHONE_DISPLAY} · {ADDRESS_LINES[0]}, {ADDRESS_LINES[1]}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="section-pad bg-gray-50 dark:bg-surface-dark-elevated">
      <div className="container-page">
        <h2 className="mb-10 text-center font-poppins text-3xl font-bold text-gray-900 dark:text-gray-50">
          Cómo comprar perfiles de aluminio con nosotros
        </h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Identifica tu referencia',
              body: 'Busca por sistema (5020, 744, 8025, 7038, 4215) o por nombre de la pieza en el inventario.',
            },
            {
              step: '02',
              title: 'Arma tu lista',
              body: 'Agrega las referencias y cantidades a la cotización y envíala por WhatsApp.',
            },
            {
              step: '03',
              title: 'Confirma y recoge',
              body: 'Te confirmamos disponibilidad y precio. Recoges en Cali o coordinamos el despacho.',
            },
          ].map((item) => (
            <div key={item.step} className="rounded-xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-surface-dark">
              <div className="mb-3 font-poppins text-3xl font-bold text-brand-500">{item.step}</div>
              <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-gray-50">{item.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{item.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            to="/inventory"
            className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-accent-700"
          >
            Empezar por el inventario
            <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  </>
);

const PorvenirPage = () => (
  <>
    <section className="bg-gray-50 pt-28 pb-16 lg:pt-36 dark:bg-surface-dark">
      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full bg-brand-400 px-4 py-1.5 text-sm font-semibold text-black">
            Bodega y atención en Cali
          </span>
          <h1 className="mb-5 font-poppins text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">
            Distribuidor de aluminio y vidrio en El Porvenir, Cali
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            Visítanos en {ADDRESS_LINES[0]}, {ADDRESS_LANDMARK}. Perfiles de aluminio, accesorios y vidrio
            para talleres, constructoras y distribuidores en Cali y el Valle del Cauca.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-400 px-7 py-3.5 font-semibold text-black shadow-md transition-colors hover:bg-brand-500"
            >
              <MapPin className="h-5 w-5" aria-hidden />
              Cómo llegar en Google Maps
            </a>
            <a
              href={whatsAppLink('Hola, quiero visitar la bodega en El Porvenir, Cali. ¿Me confirman dirección y horario?')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-7 py-3.5 font-semibold text-white shadow-md transition-colors hover:bg-accent-700"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <section className="section-pad bg-white dark:bg-surface-dark">
      <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 font-poppins text-3xl font-bold text-gray-900 dark:text-gray-50">
            Qué encuentras en nuestra bodega
          </h2>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Somos importadores directos de perfiles de aluminio, accesorios y vidrio desde China. En
            nuestra bodega de El Porvenir mantenemos stock local para despachos y recogidas en el día,
            sujeto a confirmación de disponibilidad.
          </p>
          <ul className="space-y-3">
            {[
              'Sistemas 5020, 744, 8025, 7038 y 4215',
              'Tubulares T, canales U, línea ALN y mosquiteros',
              'Accesorios: enganches, traslapes, jambas, sillares, horizontales y rodamientos',
              'Vidrio y soluciones a medida según proyecto',
              'Atención a talleres, constructoras, ferreterías y distribuidores',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-600 dark:text-accent-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Link
              to="/inventory"
              className="inline-flex items-center gap-2 font-semibold text-accent-600 underline-offset-4 hover:underline dark:text-accent-400"
            >
              Consultar inventario por referencia
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-surface-dark-elevated">
            <MapPin className="mb-3 h-7 w-7 text-accent-600 dark:text-accent-400" aria-hidden />
            <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-50">Dirección</h2>
            <p className="text-gray-600 dark:text-gray-300">
              {ADDRESS_LINES[0]}<br />
              {ADDRESS_LINES[1]}<br />
              <span className="text-gray-500 dark:text-gray-400">{ADDRESS_LANDMARK}</span>
            </p>
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent-600 underline-offset-4 hover:underline dark:text-accent-400"
            >
              Abrir ubicación en Google Maps
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 dark:border-white/10 dark:bg-surface-dark-elevated">
            <Clock className="mb-3 h-7 w-7 text-accent-600 dark:text-accent-400" aria-hidden />
            <h2 className="mb-2 text-xl font-bold text-gray-900 dark:text-gray-50">Horario y contacto</h2>
            <p className="text-gray-600 dark:text-gray-300">{HOURS}</p>
            <p className="mt-2 text-gray-600 dark:text-gray-300">{PHONE_DISPLAY}</p>
            <a href={PHONE_HREF} className="mt-3 inline-block text-sm font-semibold text-accent-600 underline-offset-4 hover:underline dark:text-accent-400">
              Llamar ahora
            </a>
          </div>
        </div>
      </div>
    </section>
  </>
);

const LocalLanding = ({ variant }: LocalLandingProps) => {
  return variant === 'perfiles' ? <PerfilesPage /> : <PorvenirPage />;
};

export default LocalLanding;
