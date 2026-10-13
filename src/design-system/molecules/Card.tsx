import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padded?: boolean;
}

export const Card = ({ children, padded = true, className = '', ...rest }: CardProps) => (
  <div
    className={`rounded-xl border border-gray-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover dark:border-gray-700 dark:bg-surface-dark-elevated ${padded ? 'p-6' : ''} ${className}`}
    {...rest}
  >
    {children}
  </div>
);

export const CardHeader = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`mb-4 ${className}`}>{children}</div>
);
