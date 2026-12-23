import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from 'lucide-react';
import logo from '../../../../assets/logo.png';
import { logger } from '../../../../core/telemetry/logger';
import {
  ADDRESS_LANDMARK,
  ADDRESS_LINES,
  EMAIL,
  HOURS,
  MAP_LINK,
  PHONE_DISPLAY,
  PHONE_HREF,
  whatsAppLink,
} from '../../../../core/config/site';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-page py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={logo}
                alt="Central de Aluminios del Valle"
                width="2362"
                height="1181"
                className="h-14 w-auto"
              />
              <div>
                <p className="text-sm text-gray-300">Central de Aluminios del Valle</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Importadores directos de perfiles de aluminio, accesorios y vidrio desde China. Atendemos
              talleres de aluminiería, constructoras y distribuidores en Cali, el Valle del Cauca y toda Colombia.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold mb-4 font-poppins">Enlaces Rápidos</h2>
            <ul className="space-y-1">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/products', label: 'Productos' },
                { to: '/inventory', label: 'Inventario' },
                { to: '/about', label: 'Nosotros' },
                { to: '/portfolio', label: 'Aplicaciones' },
                { to: '/blog', label: 'Blog' },
                { to: '/contact', label: 'Contacto' },
                { to: '/perfiles-aluminio-cali', label: 'Perfiles de aluminio en Cali' },
                { to: '/aluminio-el-porvenir-cali', label: 'Bodega en El Porvenir' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="block py-1.5 text-gray-300 transition-colors duration-300 hover:text-brand-400 hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Lines */}
          <div>
            <h2 className="text-lg font-semibold mb-4 font-poppins">Líneas</h2>
            <ul className="space-y-2 text-gray-300">
              <li>Sistemas 5020, 744, 8025, 7038 y 4215</li>
              <li>Tubulares T y canales U</li>
              <li>Línea ALN y mosquiteros</li>
              <li>Accesorios para aluminiería</li>
              <li>Vidrio y soluciones a medida</li>
            </ul>
            <a
              href={whatsAppLink('Hola, quiero recibir la lista de precios y disponibilidad de productos.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logger.info('whatsapp_click', { source: 'footer' })}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-brand-400 px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-brand-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Pedir precios por WhatsApp
            </a>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-lg font-semibold mb-4 font-poppins">Contacto</h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-400 mt-0.5 shrink-0" />
                <p className="text-gray-300 text-sm">
                  {ADDRESS_LINES[0]}<br />
                  {ADDRESS_LINES[1]}<br />
                  <span className="text-gray-400">{ADDRESS_LANDMARK}</span>
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-400 shrink-0" />
                <a
                  href={PHONE_HREF}
                  onClick={() => logger.info('call_click', { source: 'footer' })}
                  className="text-gray-300 text-sm hover:text-brand-400"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-400 shrink-0" />
                <a href={`mailto:${EMAIL}`} className="break-all text-gray-300 text-sm hover:text-brand-400">
                  {EMAIL}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-brand-400 shrink-0" />
                <p className="text-gray-300 text-sm">{HOURS}</p>
              </div>
              <div className="flex items-center space-x-3">
                <Navigation className="w-5 h-5 text-brand-400 shrink-0" />
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 text-sm underline-offset-4 hover:text-brand-400 hover:underline"
                >
                  Cómo llegar en Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-gray-300 text-sm">
            &copy; {new Date().getFullYear()} Central de Aluminios del Valle. Todos los derechos reservados.
          </p>
          <Link
            to="/privacy"
            className="text-sm text-gray-300 underline-offset-4 transition-colors duration-300 hover:text-brand-400 hover:underline"
          >
            Aviso de Privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
