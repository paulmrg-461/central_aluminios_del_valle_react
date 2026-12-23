import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';
import { Card } from '../../../design-system';
import { whatsAppLink } from '../../../core/config/site';
import { POSTS } from '../domain/data';

export const BlogPage = () => {
  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">Blog y Recursos</h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            Guías prácticas sobre sistemas de perfiles, vidrio y cálculo de materiales para talleres de
            aluminiería y proyectos de construcción.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
            <article key={post.id}>
              <Link to={`/blog/${post.id}`} className="block h-full">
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
                    <h2 className="mb-3 text-xl font-bold text-gray-900 transition-colors group-hover:text-accent-500 dark:text-gray-50">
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
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-xl border border-accent-600 bg-accent-500 p-8 text-center text-white shadow-card dark:border-accent-400/30 dark:bg-accent-600">
          <h2 className="mb-4 text-3xl font-bold">¿Necesitas una referencia o precio?</h2>
          <p className="mb-6 text-xl">
            Escríbenos por WhatsApp y te comparte disponibilidad, lista de precios y asesoría para tu compra.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/inventory"
              className="inline-block rounded-lg bg-brand-400 px-8 py-3 font-semibold text-black transition-colors hover:bg-brand-500"
            >
              Consultar inventario
            </Link>
            <a
              href={whatsAppLink('Hola, quiero recibir la lista de precios y disponibilidad de productos.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-lg border-2 border-white px-8 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-accent-700"
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
