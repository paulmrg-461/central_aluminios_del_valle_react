/**
 * Configuración de entorno tipada y validada.
 *
 * Regla de seguridad (AC9): este archivo es el ÚNICO punto de lectura de
 * `import.meta.env`. Está prohibido exponer claves de proveedores
 * (DeepSeek, service accounts, etc.) — todo secreto vive en el backend.
 */

export interface AppConfig {
  readonly chatApi: {
    /** Vacío ⇒ estrategia `demo`. Con valor ⇒ estrategia `proxy`. */
    readonly baseUrl: string | null;
  };
  readonly contact: {
    /** Access key PÚBLICA de Web3Forms (diseñada para cliente; restringible por dominio). Vacío ⇒ sin envío real. */
    readonly web3formsAccessKey: string | null;
  };
  readonly sheets: {
    readonly apiKey: string | null;
    readonly spreadsheetId: string | null;
    readonly range: string;
  };
  readonly firebase: {
    readonly enabled: boolean;
    readonly config: Readonly<Record<string, string>>;
  };
  readonly analytics: {
    /** ID de medición GA4 (G-XXXX) para gtag.js opcional. */
    readonly ga4MeasurementId: string | null;
  };
}

const str = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

export function createConfig(env: ImportMetaEnv = import.meta.env): AppConfig {
  const firebaseConfig = {
    apiKey: str(env.VITE_FIREBASE_API_KEY) ?? '',
    authDomain: str(env.VITE_FIREBASE_AUTH_DOMAIN) ?? '',
    projectId: str(env.VITE_FIREBASE_PROJECT_ID) ?? '',
    storageBucket: str(env.VITE_FIREBASE_STORAGE_BUCKET) ?? '',
    messagingSenderId: str(env.VITE_FIREBASE_MESSAGING_SENDER_ID) ?? '',
    appId: str(env.VITE_FIREBASE_APP_ID) ?? '',
    measurementId: str(env.VITE_FIREBASE_MEASUREMENT_ID) ?? '',
  };

  return Object.freeze({
    chatApi: { baseUrl: str(env.VITE_CHAT_API_URL) },
    contact: { web3formsAccessKey: str(env.VITE_WEB3FORMS_ACCESS_KEY) },
    sheets: {
      apiKey: str(env.VITE_GOOGLE_SHEETS_API_KEY),
      spreadsheetId: str(env.VITE_GOOGLE_SHEETS_ID),
      range: 'INVENTARIO!A3:B',
    },
    firebase: {
      enabled: Boolean(firebaseConfig.apiKey && firebaseConfig.appId && firebaseConfig.measurementId),
      config: firebaseConfig,
    },
    analytics: {
      ga4MeasurementId: str(env.VITE_GA4_MEASUREMENT_ID),
    },
  });
}

export const appConfig: AppConfig = createConfig();
