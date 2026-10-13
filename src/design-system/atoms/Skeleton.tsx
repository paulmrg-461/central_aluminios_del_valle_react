import { Loader2 } from 'lucide-react';

export const Spinner = ({ label = 'Cargando', className = 'h-6 w-6' }: { label?: string; className?: string }) => (
  <span role="status" aria-label={label} className="inline-flex items-center">
    <Loader2 className={`animate-spin text-brand-500 ${className}`} aria-hidden />
    <span className="sr-only">{label}</span>
  </span>
);

export interface SkeletonProps {
  className?: string;
}

export const Skeleton = ({ className = '' }: SkeletonProps) => (
  <div aria-hidden className={`animate-pulse rounded-lg bg-gray-200 dark:bg-white/10 ${className}`} />
);

export const SkeletonList = ({ rows = 5, label = 'Cargando contenido' }: { rows?: number; label?: string }) => (
  <div role="status" aria-busy="true" aria-label={label} className="space-y-3">
    {Array.from({ length: rows }, (_, i) => (
      <div key={i} className="flex items-center gap-4">
        <Skeleton className="h-10 w-10 shrink-0" />
        <Skeleton className="h-4 flex-1" />
        <Skeleton className="h-4 w-16" />
      </div>
    ))}
    <span className="sr-only">{label}</span>
  </div>
);
