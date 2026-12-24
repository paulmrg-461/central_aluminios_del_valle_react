import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

const SYSTEMS = [
  { label: 'Sistema 5020', family: '5020' },
  { label: 'Sistema 744', family: '744' },
  { label: 'Sistema 8025', family: '8025' },
  { label: 'Sistema 7038', family: '7038' },
  { label: 'Sistema 4215', family: '4215' },
  { label: 'Tubulares', family: 'tubulares' },
  { label: 'Canales', family: 'canales' },
  { label: 'Línea ALN', family: 'aln' },
  { label: 'Mosquiteros', family: 'mosquiteros' },
] as const;

/** Accesos directos por sistema hacia el inventario filtrado. */
const SystemShortcuts = () => {
  return (
    <section
      aria-label="Consulta de existencias por sistema"
      className="border-y border-gray-200 bg-white py-4 dark:border-white/10 dark:bg-surface-dark"
    >
      <div className="container-page flex flex-col gap-3 lg:flex-row lg:items-center">
        <p className="flex shrink-0 items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
          <Layers className="h-4 w-4 text-accent-600 dark:text-accent-400" aria-hidden />
          Consulta existencias por sistema:
        </p>
        <nav
          aria-label="Sistemas de perfiles"
          className="scrollbar-thin flex gap-2 overflow-x-auto pb-1"
        >
          {SYSTEMS.map((system) => (
            <Link
              key={system.family}
              to={`/inventory?family=${system.family}`}
              className="shrink-0 whitespace-nowrap rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 transition-colors hover:border-accent-500 hover:bg-accent-50 hover:text-accent-700 dark:border-white/10 dark:bg-surface-dark-elevated dark:text-gray-200 dark:hover:border-brand-400 dark:hover:bg-brand-400/10 dark:hover:text-brand-300"
            >
              {system.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
};

export default SystemShortcuts;
