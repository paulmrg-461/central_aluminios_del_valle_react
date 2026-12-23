import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '../theme/useTheme';
import type { ThemePreference } from '../theme/themeContext';

const OPTIONS: ReadonlyArray<{ value: ThemePreference; label: string; Icon: typeof Sun }> = [
  { value: 'light', label: 'Tema claro', Icon: Sun },
  { value: 'dark', label: 'Tema oscuro', Icon: Moon },
  { value: 'system', label: 'Tema del sistema', Icon: Monitor },
];

interface ThemeToggleProps {
  readonly className?: string;
  /** En móvil: un solo botón que alterna claro/oscuro (ahorra espacio en el header). */
  readonly compact?: boolean;
}

/** Toggle de tema accesible: un botón por opción, `aria-pressed` + label visible para SR. */
export const ThemeToggle = ({ className = '', compact = false }: ThemeToggleProps) => {
  const { preference, setPreference, resolved, toggle } = useTheme();

  if (compact) {
    const nextLabel = resolved === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';
    const Icon = resolved === 'dark' ? Sun : Moon;
    return (
      <button
        type="button"
        aria-label={nextLabel}
        title={nextLabel}
        onClick={toggle}
        className={`flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition-colors hover:bg-gray-100 hover:text-accent-600 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-white/10 dark:hover:text-brand-400 ${className}`}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Seleccionar tema"
      className={`inline-flex rounded-lg border border-gray-200 p-0.5 dark:border-gray-700 ${className}`}
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const active = preference === value;
        return (
          <button
            key={value}
            type="button"
            aria-label={label}
            aria-pressed={active}
            onClick={() => setPreference(value)}
            className={`flex h-9 w-9 items-center justify-center rounded-md transition-colors ${
              active
                ? 'bg-brand-400 text-black'
                : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-surface-dark-elevated dark:hover:text-gray-100'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden />
          </button>
        );
      })}
    </div>
  );
};
