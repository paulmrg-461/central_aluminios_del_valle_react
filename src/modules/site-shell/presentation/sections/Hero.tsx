import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  // Estado inicial: sin autoplay si el usuario pide movimiento reducido (WCAG 2.2.2 / 2.3.3)
  const [isPaused, setIsPaused] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const slides = [
    {
      image: '/images/39074318-w1920.jpg',
      title: 'Soluciones Integrales en Aluminio',
      subtitle: 'Calidad y diseño para tus proyectos en Cali, Bogotá y el Valle del Cauca',
      cta: 'Ver Productos'
    },
    {
      image: '/images/7251996-w1920.jpg',
      title: 'Vidrio Templado y Laminado',
      subtitle: 'Elegancia y seguridad en cada proyecto arquitectónico',
      cta: 'Conocer Más'
    },
    {
      image: '/images/9211513-w1920.jpg',
      title: 'Importadores Directos desde China',
      subtitle: 'Vidrio y aluminio sin intermediarios: precio de fábrica para tu proyecto',
      cta: 'Cotizar Ahora'
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden">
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
            <div className="h-full">
              <img
                src={slide.image}
                alt=""
                width="1920"
                height="1280"
                className="h-full w-full object-cover"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                ref={(element) => {
                  if (element && index === 0) element.setAttribute('fetchpriority', 'high');
                }}
              />
              {/* Contraste AA: mínimo 55% de negro bajo el texto blanco */}
              <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/55 to-black/80"></div>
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
              to="/products"
              className="bg-brand-400 text-black px-8 py-3.5 rounded-lg font-semibold shadow-lg transition-all duration-300 hover:bg-brand-500 hover:shadow-xl flex items-center justify-center gap-2"
            >
              <span>{slides[currentSlide].cta}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 hover:bg-white hover:text-gray-900"
            >
              Contactar
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Slide anterior"
        className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-black/75"
      >
        <ChevronLeft className="w-6 h-6" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Slide siguiente"
        className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors duration-300 hover:bg-black/75"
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