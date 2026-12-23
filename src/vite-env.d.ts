/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL pública del backend propio (proxy). Nunca claves de proveedor. */
  readonly VITE_CHAT_API_URL?: string;
  /** Access key pública de Web3Forms (uso cliente por diseño; restringible por dominio en su panel). */
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string;
  /** API key pública de Google Sheets restringida por referrer y de sólo lectura. */
  readonly VITE_GOOGLE_SHEETS_API_KEY?: string;
  readonly VITE_GOOGLE_SHEETS_ID?: string;
  /** Firebase Analytics (opcional; si falta, la telemetría va a consola). */
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET?: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;
  readonly VITE_FIREBASE_MEASUREMENT_ID?: string;
  /** ID de medición GA4 (G-XXXX) para gtag opcional (alternativa ligera a Firebase). */
  readonly VITE_GA4_MEASUREMENT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
