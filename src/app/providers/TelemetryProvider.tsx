import { useEffect, type ReactNode } from 'react';
import { createLogger, consoleSink, setLogger, logger } from '../../core/telemetry/logger';
import { createFirebaseSink } from '../../core/telemetry/firebaseAnalytics';
import { appConfig } from '../../core/config/env';

/**
 * Inicializa la telemetría: consola siempre; Firebase Analytics sólo si hay
 * configuración completa (carga dinámica). También captura errores globales.
 */
export const TelemetryProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    let cancelled = false;

    void createFirebaseSink(appConfig).then((sink) => {
      if (cancelled) return;
      setLogger(createLogger(sink ? [consoleSink, sink] : [consoleSink]));
    });

    const onWindowError = (event: ErrorEvent) => {
      logger.reportError(event.error ?? event.message, { source: 'window.error' });
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      logger.reportError(event.reason, { source: 'unhandledrejection' });
    };

    window.addEventListener('error', onWindowError);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      cancelled = true;
      window.removeEventListener('error', onWindowError);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  return <>{children}</>;
};
