import { useEffect, useRef, useState, type InputHTMLAttributes } from 'react';
import { Search, X } from 'lucide-react';

export interface SearchFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'> {
  value: string;
  onValueChange: (next: string) => void;
  debounceMs?: number;
  label?: string;
}

/**
 * Búsqueda con debounce (300ms por defecto) — `onValueChange` emite el valor
 * ya debounced, el input local es inmediato para no perder keystrokes.
 */
export const SearchField = ({
  value,
  onValueChange,
  debounceMs = 300,
  label = 'Buscar',
  placeholder = 'Buscar...',
  className = '',
  ...rest
}: SearchFieldProps) => {
  const [local, setLocal] = useState(value);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef(onValueChange);
  latest.current = onValueChange;

  useEffect(() => setLocal(value), [value]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const emit = (next: string) => {
    setLocal(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => latest.current(next), debounceMs);
  };

  return (
    <div className={`relative ${className}`}>
      <label htmlFor="search-field" className="sr-only">
        {label}
      </label>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500 dark:text-gray-400" aria-hidden />
      <input
        id="search-field"
        type="search"
        value={local}
        onChange={(event) => emit(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-9 pr-11 text-sm text-gray-900 transition-colors placeholder:text-gray-500 hover:border-gray-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/40 dark:border-gray-600 dark:bg-surface-dark-elevated dark:text-gray-100 dark:placeholder:text-gray-400 dark:hover:border-gray-500"
        {...rest}
      />
      {local && (
        <button
          type="button"
          onClick={() => emit('')}
          aria-label="Limpiar búsqueda"
          className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-gray-200"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      )}
    </div>
  );
};
