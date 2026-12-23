import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';
import { Button, EmptyState } from '../../../design-system';
import { POSTS } from '../domain/data';
import { SITE_NAME, whatsAppLink } from '../../../core/config/site';
import { setDetailPageMeta } from '../../../core/seo/meta';

export const BlogPostPage = () => {
  const { postId } = useParams();
  const post = POSTS.find((item) => item.id === Number(postId));

  useEffect(() => {
    if (post) {
      setDetailPageMeta(`${post.title} | ${SITE_NAME}`, post.excerpt);
    } else {
      setDetailPageMeta(
        `Entrada no encontrada | ${SITE_NAME}`,
        'El artículo que buscas no existe o fue movido.',
      );
    }
  }, [post]);

  if (!post) {
    return (
      <div className="container-page section-pad pt-28 lg:pt-36">
        <EmptyState
          title="Entrada no encontrada"
          titleAs="h1"
          description="El artículo que buscas no existe o fue movido."
          action={
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-accent-700"
            >
              Volver al blog
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container-page">
        <Link
          to="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors duration-300 hover:text-accent-600 dark:text-gray-300 dark:hover:text-accent-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Volver al blog
        </Link>

        <article className="mx-auto max-w-3xl">
          <img
            src={post.image}
            alt={post.title}
            width="500"
            height="333"
            className="mb-8 w-full rounded-xl object-cover"
          />
          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-gray-50 md:text-4xl">
            {post.title}
          </h1>
          <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center">
              <User className="mr-2 h-4 w-4" aria-hidden />
              {post.author}
            </span>
            <span className="flex items-center">
              <Calendar className="mr-2 h-4 w-4" aria-hidden />
              {post.date}
            </span>
            <span className="flex items-center">
              <Clock className="mr-2 h-4 w-4" aria-hidden />
              {post.readTime}
            </span>
          </div>

          <div className="space-y-5 text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            <p className="text-xl font-medium text-gray-900 dark:text-gray-100">{post.excerpt}</p>
            {(post.content ?? []).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-accent-500 p-8 text-center text-white dark:bg-accent-600">
            <h2 className="mb-3 text-2xl font-bold">¿Necesitas materiales para tu proyecto?</h2>
            <p className="mb-6">Revisa el inventario o escríbenos por WhatsApp para confirmar disponibilidad y precio.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/inventory">
                <Button variant="secondary">Ver inventario</Button>
              </Link>
              <a
                href={whatsAppLink(`Hola, leí el artículo "${post.title}" y quiero cotizar materiales.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-accent-700"
              >
                Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPostPage;
