import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SiteLayout from '../../modules/site-shell/presentation/layout/SiteLayout';
import { Spinner } from '../../design-system';
import { logger } from '../../core/telemetry/logger';

const Home = lazy(() => import('../../modules/site-shell/presentation/pages/Home'));
const About = lazy(() => import('../../modules/site-shell/presentation/pages/About'));
const NotFound = lazy(() => import('../../modules/site-shell/presentation/pages/NotFound'));
const ProductsPage = lazy(() =>
  import('../../modules/catalog').then((m) => ({ default: m.ProductsPage })),
);
const BlogPage = lazy(() => import('../../modules/catalog').then((m) => ({ default: m.BlogPage })));
const PortfolioPage = lazy(() =>
  import('../../modules/catalog').then((m) => ({ default: m.PortfolioPage })),
);
const InventoryPage = lazy(() =>
  import('../../modules/inventory').then((m) => ({ default: m.InventoryPage })),
);
const ContactPage = lazy(() =>
  import('../../modules/contact').then((m) => ({ default: m.ContactPage })),
);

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

const PageViewTracker = () => {
  const location = useLocation();
  useEffect(() => {
    logger.info('page_view', { path: location.pathname });
  }, [location.pathname]);
  return null;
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
        <Route path="blog" element={<BlogPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    <PageViewTracker />
  </Suspense>
);
