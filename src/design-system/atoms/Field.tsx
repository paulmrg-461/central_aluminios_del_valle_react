import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

/**
 * Controles de formulario accesibles: label asociado, `aria-invalid`,
 * `aria-describedby` para errores y foco visible normalizado.
 */

const controlClasses =
  'w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-500 transition-colors hover:border-gray-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/40 disabled:cursor-not-allowed disabled:bg-gray-50 dark:border-gray-600 dark:bg-surface-dark-elevated dark:text-gray-100 dark:placeholder:text-gray-400 dark:hover:border-gray-500 dark:disabled:bg-gray-800';

interface FieldShellProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: (ids: { inputId: string; errorId: string; describedBy: string | undefined }) => ReactNode;
}

export const FieldShell = ({ label, error, hint, required, children }: FieldShellProps) => {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div>
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
        {label}
        {required && (
          <span aria-hidden className="ml-0.5 text-accent-500">
            *
          </span>
        )}
      </label>
      {children({ inputId, errorId, describedBy })}
      {hint && (
        <p id={hintId} className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-xs font-medium text-accent-500">
          {error}
        </p>
      )}
    </div>
  );
};

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, hint, required, className = '', ...rest }, ref) => (
  <FieldShell label={label} error={error} hint={hint} required={required}>
    {({ inputId, describedBy }) => (
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        required={required}
        className={`${controlClasses} ${className}`}
        {...rest}
      />
    )}
  </FieldShell>
));
Input.displayName = 'Input';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  label: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ label, error, hint, required, className = '', ...rest }, ref) => (
  <FieldShell label={label} error={error} hint={hint} required={required}>
    {({ inputId, describedBy }) => (
      <textarea
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        required={required}
        className={`${controlClasses} min-h-[8rem] resize-y ${className}`}
        {...rest}
      />
    )}
  </FieldShell>
));
Textarea.displayName = 'Textarea';

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  label: string;
  error?: string;
  hint?: string;
  options: ReadonlyArray<{ value: string; label: string }>;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({ label, error, hint, required, options, className = '', ...rest }, ref) => (
  <FieldShell label={label} error={error} hint={hint} required={required}>
    {({ inputId, describedBy }) => (
      <select
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        required={required}
        className={`${controlClasses} appearance-none ${className}`}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    )}
  </FieldShell>
));
Select.displayName = 'Select';
