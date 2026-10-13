import type { ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '../atoms/Button';

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  compact?: boolean;
}

/** Error amigable con botón de reintento — AC3 (estado 4 de UI). */
export const ErrorState = ({
  title = 'Algo salió mal',
  message,
  onRetry,
  retryLabel = 'Reintentar',
  compact = false,
}: ErrorStateProps) => (
  <div
    role="alert"
    className={`flex flex-col items-center justify-center text-center ${compact ? 'py-6' : 'py-12'}`}
  >
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-900/30 dark:text-red-400">
      <AlertTriangle className="h-6 w-6" aria-hidden />
    </div>
    <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
    <p className="mt-1 max-w-md text-sm text-gray-500 dark:text-gray-400">{message}</p>
    {onRetry && (
      <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry} icon={<RefreshCw className="h-4 w-4" aria-hidden />}>
        {retryLabel}
      </Button>
    )}
  </div>
);

export interface DataSectionProps<T> {
  loading: boolean;
  error: string | null;
  data: T[] | null | undefined;
  onRetry: () => void;
  empty: ReactNode;
  skeleton?: ReactNode;
  children: ReactNode;
}

/**
 * Orquestador de los 4 estados de UI para listas:
 * loading → error → empty → success. Un solo lugar para la lógica de estados.
 */
export const DataSection = <T,>({ loading, error, data, onRetry, empty, skeleton, children }: DataSectionProps<T>) => {
  if (loading && !data?.length) return <>{skeleton}</>;
  if (error && !data?.length) return <ErrorState message={error} onRetry={onRetry} />;
  if (!data || data.length === 0) return <>{empty}</>;
  return <>{children}</>;
};
