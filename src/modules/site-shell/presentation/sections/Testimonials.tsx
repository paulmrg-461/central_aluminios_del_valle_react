import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'María González',
      company: 'Constructora Élite',
      role: 'Gerente de Proyectos',
      content: 'Excelente calidad en todos sus productos. Hemos trabajado con ellos en múltiples proyectos y siempre superan nuestras expectativas.',
      rating: 5,
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: 2,
      name: 'Carlos Rodríguez',
      company: 'Arquitectos Modernos',
      role: 'Arquitecto Principal',
      content: 'Su equipo técnico es excepcional. Nos ayudaron a materializar diseños complejos con soluciones innovadoras en aluminio y vidrio.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      id: 3,
      name: 'Ana Patricia Méndez',
      company: 'Residencial San Carlos',
      role: 'Propietaria',
      content: 'Transformaron completamente nuestra fachada. El trabajo fue impecable y el servicio post-venta excepcional.',
      rating: 5,
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-pad bg-gray-900 text-white">
      <div className="container-page">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-open-sans">
            La satisfacción de nuestros clientes es nuestra mayor recompensa. 
            Conoce sus experiencias trabajando con nosotros.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gray-800 border border-white/10 rounded-2xl p-8 md:p-12 relative">
            <div className="flex items-center justify-center mb-6">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, index) => (
                <Star key={index} className="w-6 h-6 text-brand-400 fill-current" aria-hidden="true" />
              ))}
              <span className="sr-only">
                Calificación: {testimonials[currentTestimonial].rating} de 5
              </span>
            </div>

            <blockquote className="text-center">
              <p className="text-lg md:text-xl text-gray-100 mb-8 font-open-sans leading-relaxed">
                "{testimonials[currentTestimonial].content}"
              </p>
              
              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-brand-400/60"
                />
                <div className="text-left">
                  <h4 className="font-semibold text-white font-poppins">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-gray-300 text-sm">
                    {testimonials[currentTestimonial].role}
                  </p>
                  <p className="text-brand-400 text-sm font-semibold">
                    {testimonials[currentTestimonial].company}
                  </p>
                </div>
              </div>
            </blockquote>

            {/* Navigation Arrows (solo >=md: en móvil se usan los indicadores de 44px) */}
            <button
              type="button"
              onClick={prevTestimonial}
              aria-label="Testimonio anterior"
              className="hidden md:flex absolute left-2 top-1/2 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gray-700 text-white transition-colors duration-300 hover:bg-gray-600"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={nextTestimonial}
              aria-label="Testimonio siguiente"
              className="hidden md:flex absolute right-2 top-1/2 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-gray-700 text-white transition-colors duration-300 hover:bg-gray-600"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Testimonial Indicators — objetivo táctil de 44px */}
          <div className="flex justify-center mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentTestimonial(index)}
                aria-label={`Ir al testimonio ${index + 1}`}
                aria-current={index === currentTestimonial ? 'true' : undefined}
                className="flex h-11 w-11 -mx-2 items-center justify-center rounded-full"
              >
                <span
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'w-6 bg-brand-400' : 'w-2.5 bg-gray-500'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;