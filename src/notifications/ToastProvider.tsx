import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { ToastContext, type ToastInput, type ToastItem, type ToastVariant } from './toastContext';

const meta: Record<ToastVariant, { Icon: typeof Info; classes: string }> = {
  success: { Icon: CheckCircle2, classes: 'text-green-600 dark:text-green-400' },
  error: { Icon: XCircle, classes: 'text-red-600 dark:text-red-400' },
  warning: { Icon: AlertTriangle, classes: 'text-yellow-600 dark:text-yellow-400' },
  info: { Icon: Info, classes: 'text-blue-600 dark:text-blue-400' },
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (input: ToastInput) => {
      const id = nextId.current++;
      const duration = input.duration ?? (input.variant === 'error' ? 0 : 5000);
      const item: ToastItem = {
        id,
        variant: input.variant ?? 'info',
        title: input.title,
        description: input.description,
        duration,
      };
      setToasts((prev) => [...prev, item].slice(-4));
      if (duration > 0) {
        timers.current.set(
          id,
          setTimeout(() => dismiss(id), duration),
        );
      }
    },
    [dismiss],
  );

  const value = useMemo(() => ({ push, dismiss }), [push, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {createPortal(
        <div
          aria-live="polite"
          aria-atomic="false"
          className="pointer-events-none fixed inset-x-4 top-4 z-[100] flex flex-col items-end gap-2 sm:inset-x-auto sm:right-4 sm:w-96"
        >
          {toasts.map(({ id, variant, title, description }) => {
            const { Icon, classes } = meta[variant];
            return (
              <div
                key={id}
                role={variant === 'error' ? 'alert' : 'status'}
                className="pointer-events-auto flex w-full items-start gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-card-hover animate-slide-in-right dark:border-gray-700 dark:bg-surface-dark-elevated"
              >
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${classes}`} aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{title}</p>
                  {description && (
                    <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{description}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismiss(id)}
                  aria-label="Cerrar notificación"
                  className="rounded-sm p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
            );
          })}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
};
