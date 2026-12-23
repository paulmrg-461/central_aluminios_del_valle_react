import type { AppConfig } from '../config/env';
import type { TelemetrySink, LogEvent } from './logger';
import { EVENT_MAP } from './firebaseAnalytics';

/**
 * Sink ligero de Google Analytics 4 (gtag.js) — sólo se activa si existe
 * `VITE_GA4_MEASUREMENT_ID`. Alternativa a Firebase para no cargar el SDK.
 */

const GtagWindow = () => window as unknown as {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export const createGa4Sink = async (config: AppConfig): Promise<TelemetrySink | null> => {
  const measurementId = config.analytics.ga4MeasurementId;
  if (!measurementId) return null;

  try {
    const target = GtagWindow();
    target.dataLayer = target.dataLayer ?? [];
    target.gtag = function gtag(...args: unknown[]) {
      target.dataLayer?.push(args);
    };
    target.gtag('js', new Date());
    target.gtag('config', measurementId);

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src*="googletagmanager.com/gtag/js?id=${measurementId}"]`,
    );
    if (!existing) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      document.head.appendChild(script);
    }

    return {
      emit(event: LogEvent) {
        const name = EVENT_MAP[event.event];
        if (!name) return;
        target.gtag?.('event', name, {
          level: event.level,
          ts: event.ts,
          ...event.ctx,
        });
      },
    };
  } catch {
    return null;
  }
};
