import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '../theme/useTheme';
import type { ThemePreference } from '../theme/themeContext';

const OPTIONS: ReadonlyArray<{ value: ThemePreference; label: string; Icon: typeof Sun }> = [
  { value: 'light', label: 'Tema claro', Icon: Sun },
  { value: 'dark', label: 'Tema oscuro', Icon: Moon },
  { value: 'system', label: 'Tema del sistema', Icon: Monitor },
];

/** Toggle de tema accesible: un botón por opción, `aria-pressed` + label visible para SR. */
export const ThemeToggle = ({ className = '' }: { className?: string }) => {
  const { preference, setPreference } = useTheme();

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
