import { useEffect, type ReactNode } from 'react';
import { createLogger, consoleSink, setLogger, logger } from '../../core/telemetry/logger';
import { createFirebaseSink } from '../../core/telemetry/firebaseAnalytics';
import { createGa4Sink } from '../../core/telemetry/ga4Analytics';
import { appConfig } from '../../core/config/env';

/**
 * Inicializa la telemetría: consola siempre; Firebase Analytics y/o GA4 sólo
 * si hay configuración (carga dinámica). También captura errores globales.
 */
export const TelemetryProvider = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    let cancelled = false;

    void Promise.all([createFirebaseSink(appConfig), createGa4Sink(appConfig)]).then(([firebaseSink, ga4Sink]) => {
      if (cancelled) return;
      const sinks = [consoleSink, ...(firebaseSink ? [firebaseSink] : []), ...(ga4Sink ? [ga4Sink] : [])];
      setLogger(createLogger(sinks));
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
