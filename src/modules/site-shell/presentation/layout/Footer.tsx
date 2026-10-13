import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Linkedin } from 'lucide-react';
import logo from '../../../../assets/logo.png';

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
              Importadores directos de vidrio y aluminio desde China. Especialistas en
              soluciones para construcción y arquitectura con más de 20 años de
              experiencia en el Valle del Cauca, Cali y Bogotá.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-lg font-semibold mb-4 font-poppins">Enlaces Rápidos</h2>
            <ul className="space-y-1">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/products', label: 'Productos' },
                { to: '/about', label: 'Nosotros' },
                { to: '/portfolio', label: 'Portafolio' },
                { to: '/contact', label: 'Contacto' },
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

          {/* Services */}
          <div>
            <h2 className="text-lg font-semibold mb-4 font-poppins">Servicios</h2>
            <ul className="space-y-2 text-gray-300">
              <li>Perfiles de Aluminio</li>
              <li>Soluciones en Vidrio</li>
              <li>Fabricación Personalizada</li>
              <li>Instalación Profesional</li>
              <li>Mantenimiento</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-lg font-semibold mb-4 font-poppins">Contacto</h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-400 mt-0.5 shrink-0" />
                <p className="text-gray-300 text-sm">
                  Cra. 5 # 32-33, Esmeralda<br />
                  Cali, Valle del Cauca, Colombia
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-400 shrink-0" />
                <p className="text-gray-300 text-sm">+57 301 3318155</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-400 shrink-0" />
                <p className="text-gray-300 text-sm">centraldealuminioscyg@gmail.com</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-brand-400 shrink-0" />
                <p className="text-gray-300 text-sm">Lun - Vie: 8:00 AM - 6:00 PM</p>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold mb-3">Síguenos</h3>
              <div className="flex gap-1">
                {[
                  { label: 'Facebook', Icon: Facebook },
                  { label: 'Instagram', Icon: Instagram },
                  { label: 'LinkedIn', Icon: Linkedin },
                ].map(({ label, Icon }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-gray-300 transition-colors duration-300 hover:bg-white/10 hover:text-brand-400"
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                ))}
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