import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MessageCircle } from 'lucide-react';
import logoDark from '../../../../assets/logo_dark.png';
import logoLight from '../../../../assets/logo.png';
import { ThemeToggle, useTheme } from '../../../../design-system';
import { logger } from '../../../../core/telemetry/logger';
import {
  EMAIL,
  HOURS,
  PHONE_DISPLAY,
  PHONE_HREF,
  whatsAppLink,
} from '../../../../core/config/site';
import {
  QUOTE_UPDATED_EVENT,
  countQuoteUnits,
  readStoredQuoteLines,
} from '../../../../core/storage/quoteStorage';

const NAV_ITEMS = [
  { path: '/', label: 'Inicio' },
  { path: '/products', label: 'Productos' },
  { path: '/inventory', label: 'Inventario' },
  { path: '/about', label: 'Nosotros' },
  { path: '/portfolio', label: 'Aplicaciones' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contacto' },
] as const;

const WHATSAPP_HEADER_MESSAGE = 'Hola, quiero cotizar perfiles de aluminio y vidrio.';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [quoteUnits, setQuoteUnits] = useState(() => countQuoteUnits(readStoredQuoteLines()));
  const location = useLocation();
  const { resolved } = useTheme();
  const quoteHref = whatsAppLink(WHATSAPP_HEADER_MESSAGE);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const syncQuote = () => setQuoteUnits(countQuoteUnits(readStoredQuoteLines()));
    window.addEventListener(QUOTE_UPDATED_EVENT, syncQuote);
    window.addEventListener('storage', syncQuote);
    return () => {
      window.removeEventListener(QUOTE_UPDATED_EVENT, syncQuote);
      window.removeEventListener('storage', syncQuote);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-lg dark:bg-surface-dark dark:shadow-none dark:border-b dark:border-white/10'
          : 'bg-white/95 backdrop-blur-sm dark:bg-surface-dark/95'
      }`}
    >
      {/* Top Bar */}
      <div className="bg-gray-900 py-2 px-4 text-sm text-gray-200 hidden md:block">
        <div className="container-page flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <a href={PHONE_HREF} className="flex items-center space-x-2 py-1 hover:text-brand-400 transition-colors">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center space-x-2 py-1 hover:text-brand-400 transition-colors">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{EMAIL}</span>
            </a>
          </div>
          <div className="text-sm">
            {HOURS} · El Porvenir, Cali
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="container-page py-4" aria-label="Navegación principal">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src={resolved === 'dark' ? logoLight : logoDark}
              alt="Central de Aluminios del Valle"
              width="2362"
              height="1181"
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation (lg: entre md y lg el menú desbordaba el header) */}
          <div className="hidden lg:flex items-center space-x-5 xl:space-x-6">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path ||
                (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`border-b-2 py-1.5 font-medium transition-colors duration-300 ${
                    active
                      ? 'border-accent-500 font-semibold text-accent-600 dark:border-brand-400 dark:text-brand-400'
                      : 'border-transparent text-gray-700 hover:border-accent-500 hover:text-accent-600 dark:text-gray-200 dark:hover:border-brand-400 dark:hover:text-brand-400'
                  }`}
                >
                  {item.label}
                  {item.path === '/inventory' && quoteUnits > 0 && (
                    <span
                      className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-accent-600 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white"
                      aria-label={`${quoteUnits} unidades en tu cotización`}
                    >
                      {quoteUnits}
                    </span>
                  )}
                </Link>
              );
            })}
            <ThemeToggle />
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logger.info('whatsapp_click', { source: 'header' })}
              className="inline-flex items-center gap-2 bg-accent-600 px-6 py-3 text-sm font-semibold text-white rounded-lg shadow-sm transition-colors duration-300 hover:bg-accent-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Cotizar
            </a>
          </div>

          {/* Mobile: theme toggle + menu button */}
          <div className="flex lg:hidden items-center space-x-2">
            <ThemeToggle compact />
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 hover:text-accent-600 dark:hover:bg-white/10 dark:hover:text-brand-400 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {isMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden animate-slide-up mt-4 py-4 border-t border-gray-200 dark:border-white/10"
          >
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.path ||
                (item.path !== '/' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-lg px-4 py-3 font-medium transition-colors duration-300 ${
                    active
                      ? 'text-accent-600 bg-accent-50 dark:text-brand-400 dark:bg-brand-400/10'
                      : 'text-gray-700 dark:text-gray-200 hover:text-accent-600 hover:bg-accent-50 dark:hover:text-brand-400 dark:hover:bg-white/5'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                  {item.path === '/inventory' && quoteUnits > 0 && (
                    <span
                      className="ml-2 inline-flex min-w-5 items-center justify-center rounded-full bg-accent-600 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white"
                      aria-label={`${quoteUnits} unidades en tu cotización`}
                    >
                      {quoteUnits}
                    </span>
                  )}
                </Link>
              );
            })}
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 mx-4 flex items-center justify-center gap-2 rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-accent-700"
              onClick={() => {
                logger.info('whatsapp_click', { source: 'header_mobile' });
                setIsMenuOpen(false);
              }}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Cotizar por WhatsApp
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
