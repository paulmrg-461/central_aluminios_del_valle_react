import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SiteLayout from '../../modules/site-shell/presentation/layout/SiteLayout';
import { Spinner } from '../../design-system';
import { logger } from '../../core/telemetry/logger';
import { metaFor, isDetailPath, SITE_URL } from './pageMeta';

const Home = lazy(() => import('../../modules/site-shell/presentation/pages/Home'));
const About = lazy(() => import('../../modules/site-shell/presentation/pages/About'));
const NotFound = lazy(() => import('../../modules/site-shell/presentation/pages/NotFound'));
const ProductsPage = lazy(() =>
  import('../../modules/catalog').then((m) => ({ default: m.ProductsPage })),
);
const BlogPage = lazy(() => import('../../modules/catalog').then((m) => ({ default: m.BlogPage })));
const BlogPostPage = lazy(() =>
  import('../../modules/catalog').then((m) => ({ default: m.BlogPostPage })),
);
const PortfolioPage = lazy(() =>
  import('../../modules/catalog').then((m) => ({ default: m.PortfolioPage })),
);
const ProjectPage = lazy(() =>
  import('../../modules/catalog').then((m) => ({ default: m.ProjectPage })),
);
const InventoryPage = lazy(() =>
  import('../../modules/inventory').then((m) => ({ default: m.InventoryPage })),
);
const ContactPage = lazy(() =>
  import('../../modules/contact').then((m) => ({ default: m.ContactPage })),
);
const Privacy = lazy(() => import('../../modules/site-shell/presentation/pages/Privacy'));
const LocalLanding = lazy(() => import('../../modules/site-shell/presentation/pages/LocalLanding'));

const LoadingFallback = () => (
  <div className="flex min-h-[50vh] items-center justify-center">
    <Spinner />
    <span className="sr-only">Cargando…</span>
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const upsertMeta = (attribute: 'name' | 'property', key: string, content: string): void => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
};

const PageViewTracker = () => {
  const location = useLocation();
  useEffect(() => {
    logger.info('page_view', { path: location.pathname });
    const canonicalUrl =
      location.pathname === '/' ? `${SITE_URL}/` : `${SITE_URL}${location.pathname}`;
    if (isDetailPath(location.pathname)) {
      // El título/ descripción de /blog/:id y /portfolio/:id los fija la propia página de detalle.
      upsertMeta('property', 'og:url', canonicalUrl);
      setCanonical(canonicalUrl);
      return;
    }
    const meta = metaFor(location.pathname);
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    if (meta.indexable) {
      setCanonical(canonicalUrl);
    } else {
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.remove();
    }
  }, [location.pathname]);
  return null;
};

const setCanonical = (href: string): void => {
  const canonical =
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
    (() => {
      const link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
      return link;
    })();
  canonical.href = href;
};

export const AppRoutes = () => (
  <Suspense fallback={<LoadingFallback />}>
    <ScrollToTop />
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="about" element={<About />} />
        <Route path="portfolio" element={<PortfolioPage />} />
        <Route path="portfolio/:projectId" element={<ProjectPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:postId" element={<BlogPostPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="perfiles-aluminio-cali" element={<LocalLanding variant="perfiles" />} />
        <Route path="aluminio-el-porvenir-cali" element={<LocalLanding variant="porvenir" />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    <PageViewTracker />
  </Suspense>
);
