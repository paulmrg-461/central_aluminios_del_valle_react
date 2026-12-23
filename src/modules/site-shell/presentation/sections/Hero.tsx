import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play, MessageCircle, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { logger } from '../../../../core/telemetry/logger';
import { whatsAppLink } from '../../../../core/config/site';

const HERO_SRCSET_WIDTHS = [960, 1280, 1920] as const;

const buildSrcSet = (base: string): string =>
  HERO_SRCSET_WIDTHS.map((width) => `${base.replace('-w1920', `-w${width}`)} ${width}w`).join(', ');

const Hero = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [referenceQuery, setReferenceQuery] = useState('');
  // Solo se materializa el <img> de los slides ya visitados (evita descargar las 3 fotos a la vez).
  const [seenSlides, setSeenSlides] = useState<ReadonlySet<number>>(() => new Set([0]));
  // Estado inicial: sin autoplay si el usuario pide movimiento reducido (WCAG 2.2.2 / 2.3.3)
  const [isPaused, setIsPaused] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const slides = [
    {
      image: '/images/39074318-w1920.webp',
      title: 'Perfiles de aluminio y vidrio con stock real en Cali',
      subtitle:
        'Importadores directos desde China. Precios de fábrica para talleres de aluminiería, constructoras y distribuidores del Valle del Cauca.',
    },
    {
      image: '/images/7251996-w1920.webp',
      title: 'Sistemas 5020, 744, 8025, 7038 y 4215',
      subtitle:
        'Consulta existencias por referencia, agrega tus materiales a la cotización y envíala por WhatsApp en minutos.',
    },
    {
      image: '/images/9211513-w1920.webp',
      title: 'Despachos desde El Porvenir, Cali',
      subtitle:
        'Compra mayorista y detal con asesoría técnica. Entregas en Cali, el Valle del Cauca y despachos nacionales.',
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  useEffect(() => {
    setSeenSlides((prev) => (prev.has(currentSlide) ? prev : new Set(prev).add(currentSlide)));
  }, [currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const onSearchReferences = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = referenceQuery.trim();
    logger.info('inventory_search', { query: trimmed, source: 'hero' });
    navigate(trimmed ? `/inventory?q=${encodeURIComponent(trimmed)}` : '/inventory');
  };

  return (
    <section className="relative h-[85vh] min-h-[560px] overflow-hidden">
      {/* Slider Container */}
      <div className="relative h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden={index === currentSlide ? undefined : true}
          >
            <div className="h-full bg-black">
              {seenSlides.has(index) && (
                <img
                  src={slide.image}
                  srcSet={buildSrcSet(slide.image)}
                  sizes="100vw"
                  alt=""
                  width="1920"
                  height="1079"
                  className="h-full w-full object-cover"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  ref={(element) => {
                    if (element && index === 0) element.setAttribute('fetchpriority', 'high');
                  }}
                />
              )}
              {/* Contraste AA: mínimo 55% de negro bajo el texto blanco */}
              <div className="absolute inset-0 bg-linear-to-b from-black/65 via-black/60 to-black/85"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white z-10 max-w-4xl mx-auto px-4">
          <div key={currentSlide} className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins text-balance">
              {slides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 font-open-sans max-w-2xl mx-auto text-pretty">
              {slides[currentSlide].subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/inventory"
              className="bg-brand-400 text-black px-8 py-3.5 rounded-lg font-semibold shadow-lg transition-all duration-300 hover:bg-brand-500 hover:shadow-xl flex items-center justify-center gap-2"
            >
              <span>Ver inventario</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <a
              href={whatsAppLink('Hola, quiero cotizar perfiles de aluminio y vidrio. ¿Me ayudan?')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logger.info('whatsapp_click', { source: 'hero' })}
              className="border-2 border-white text-white px-8 py-3.5 rounded-lg font-semibold transition-colors duration-300 hover:bg-white hover:text-gray-900 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Cotizar por WhatsApp</span>
            </a>
          </div>

          <form
            onSubmit={onSearchReferences}
            role="search"
            aria-label="Buscar en el inventario"
            className="mx-auto mt-7 flex w-full max-w-xl overflow-hidden rounded-xl bg-white/95 p-1.5 shadow-lg backdrop-blur-sm dark:bg-surface-dark/95"
          >
            <label htmlFor="hero-reference-search" className="sr-only">
              Buscar referencia en el inventario
            </label>
            <Search className="ml-3 h-5 w-5 shrink-0 self-center text-gray-500 dark:text-gray-400" aria-hidden />
            <input
              id="hero-reference-search"
              type="search"
              value={referenceQuery}
              onChange={(event) => setReferenceQuery(event.target.value)}
              placeholder="Buscar referencia: CABEZAL 5020, T244, U78…"
              className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none dark:text-gray-100 dark:placeholder:text-gray-400"
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-brand-400 px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-brand-500"
            >
              Buscar
            </button>
          </form>
        </div>
      </div>

      {/* Navigation Arrows (ocultas en móvil para no tapar el texto; los indicadores táctiles siguen disponibles) */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Slide anterior"
        className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-black/75 sm:flex"
      >
        <ChevronLeft className="w-6 h-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Slide siguiente"
        className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-black/75 sm:flex"
      >
        <ChevronRight className="w-6 h-6" aria-hidden="true" />
      </button>

      {/* Slide Indicators — objetivo táctil de 44px sin alterar el punto visual */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir al slide ${index + 1}`}
            aria-current={index === currentSlide ? 'true' : undefined}
            className="flex h-11 w-11 -mx-2 items-center justify-center rounded-full"
          >
            <span
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-6 bg-brand-400' : 'w-2.5 bg-white/60'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Pausa / reanudación del autoplay (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={() => setIsPaused((paused) => !paused)}
        aria-label={isPaused ? 'Reanudar presentación' : 'Pausar presentación'}
        className="absolute bottom-8 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-black/75"
      >
        {isPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
      </button>
    </section>
  );
};

export default Hero;
