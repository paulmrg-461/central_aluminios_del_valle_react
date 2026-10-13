import { useState, type FormEvent } from 'react';
import { Calendar, User } from 'lucide-react';
import { Button, Card } from '../../../design-system';
import { useToast } from '../../../notifications';
import { logger } from '../../../core/telemetry/logger';
import { POSTS } from '../domain/data';

export const BlogPage = () => {
  const { push } = useToast();
  const [email, setEmail] = useState('');

  const onSubscribe = (event: FormEvent) => {
    event.preventDefault();
    logger.info('newsletter_subscribed');
    push({
      variant: 'success',
      title: '¡Suscripción registrada!',
      description: 'Te enviaremos las próximas publicaciones a tu correo.',
    });
    setEmail('');
  };

  return (
    <div className="section-pad pt-32">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">Blog y Recursos</h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            Mantente al día con las últimas tendencias, consejos y noticias del mundo del aluminio y el vidrio
            en la construcción.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <article key={post.id}>
              <Card
                padded={false}
                className="group h-full overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    width="500"
                    height="333"
                    loading="lazy"
                    className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute right-4 top-4 rounded-full bg-brand-400 px-3 py-1 text-sm font-semibold text-black">
                    {post.readTime}
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="mb-3 text-xl font-bold text-gray-900 transition-colors hover:text-accent-500 dark:text-gray-50">
                    {post.title}
                  </h2>
                  <p className="mb-4 text-gray-600 dark:text-gray-300">{post.excerpt}</p>
                  <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center">
                      <User className="mr-2 h-4 w-4" aria-hidden />
                      {post.author}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="mr-2 h-4 w-4" aria-hidden />
                      {post.date}
                    </span>
                  </div>
                </div>
              </Card>
            </article>
          ))}
        </div>

        {/* Bloque a sangre (sin Card): evita que `bg-white` del Card pise el fondo de marca */}
        <div className="mt-16 rounded-xl border border-accent-600 bg-accent-500 p-8 text-center text-white shadow-card dark:border-accent-400/30 dark:bg-accent-600">
          <h2 className="mb-4 text-3xl font-bold">Suscríbete a Nuestro Newsletter</h2>
          <p className="mb-6 text-xl">
            Recibe las últimas noticias, consejos y actualizaciones directamente en tu correo.
          </p>
          <form onSubmit={onSubscribe} className="mx-auto flex max-w-md flex-col justify-center gap-4 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Tu correo electrónico
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="tu@email.com"
              className="flex-1 rounded-lg border border-white/40 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 transition-colors hover:border-white focus:border-white focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
            <Button type="submit" className="shrink-0">
              Suscribirse
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
