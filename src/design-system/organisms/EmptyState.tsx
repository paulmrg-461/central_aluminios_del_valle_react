import type { ReactNode } from 'react';
import { PackageSearch } from 'lucide-react';

export interface EmptyStateProps {
  title: string;
  description?: string;
  /** CTA claro — el empty state siempre ofrece el siguiente paso. */
  action?: ReactNode;
  icon?: ReactNode;
  compact?: boolean;
  /** Nivel del encabezado. Usar `h1` cuando el estado es el contenido principal de la página. */
  titleAs?: 'h1' | 'h2' | 'h3';
}

export const EmptyState = ({
  title,
  description,
  action,
  icon,
  compact = false,
  titleAs: Heading = 'h3',
}: EmptyStateProps) => (
  <div
    role="status"
    className={`flex flex-col items-center justify-center text-center ${compact ? 'py-8' : 'py-14'}`}
  >
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-500 dark:bg-white/5 dark:text-gray-400">
      {icon ?? <PackageSearch className="h-7 w-7" aria-hidden />}
    </div>
    <Heading
      className={`font-semibold text-gray-900 dark:text-gray-100 ${
        Heading === 'h1' ? 'text-2xl' : 'text-base'
      }`}
    >
      {title}
    </Heading>
    {description && (
      <p className="mt-1 max-w-sm text-sm text-gray-500 dark:text-gray-400">{description}</p>
    )}
    {action && <div className="mt-4">{action}</div>}
  </div>
);
