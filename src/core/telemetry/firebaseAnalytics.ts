import type { AppConfig } from '../config/env';
import type { TelemetrySink, LogEvent } from './logger';

/**
 * Sink de Firebase Analytics (AC8, decisión Q2).
 * Se carga con dynamic import SÓLO si hay configuración completa; si no,
 * la app queda con el sink de consola. Nunca lanza hacia el caller.
 */

export const EVENT_MAP: Record<string, string> = {
  chat_message_sent: 'chat_message_sent',
  inventory_search: 'inventory_search',
  contact_submitted: 'contact_submitted',
  contact_whatsapp_submit: 'generate_lead',
  quote_add_item: 'add_to_cart',
  quote_whatsapp_click: 'begin_checkout',
  whatsapp_click: 'contact',
  call_click: 'contact',
  theme_toggled: 'theme_toggled',
  unhandled_error: 'app_error',
};

export const createFirebaseSink = async (config: AppConfig): Promise<TelemetrySink | null> => {
  if (!config.firebase.enabled) return null;

  try {
    const [{ initializeApp }, { getAnalytics, logEvent }] = await Promise.all([
      import('firebase/app'),
      import('firebase/analytics'),
    ]);

    const app = initializeApp(config.firebase.config);
    const analytics = getAnalytics(app);

    return {
      emit(event: LogEvent) {
        const name = EVENT_MAP[event.event];
        if (!name) return;
        void logEvent(analytics, name, {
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
