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
  readonly sheets: {
    readonly apiKey: string | null;
    readonly spreadsheetId: string | null;
    readonly range: string;
  };
  readonly firebase: {
    readonly enabled: boolean;
    readonly config: Readonly<Record<string, string>>;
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
    sheets: {
      apiKey: str(env.VITE_GOOGLE_SHEETS_API_KEY),
      spreadsheetId: str(env.VITE_GOOGLE_SHEETS_ID),
      range: 'INVENTARIO!A3:B',
    },
    firebase: {
      enabled: Boolean(firebaseConfig.apiKey && firebaseConfig.appId && firebaseConfig.measurementId),
      config: firebaseConfig,
    },
  });
}

export const appConfig: AppConfig = createConfig();
