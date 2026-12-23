import { Link } from 'react-router-dom';
import { EmptyState } from '../../../../design-system';

const NotFound = () => {
  return (
    <div className="container-page section-pad pt-28 lg:pt-36">
      <EmptyState
        title="Página no encontrada"
        titleAs="h1"
        description="La página que buscas no existe o fue movida. Regresa al inicio para continuar."
        action={
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-accent-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 hover:bg-accent-700"
          >
            Volver al inicio
          </Link>
        }
      />
    </div>
  );
};

export default NotFound;
