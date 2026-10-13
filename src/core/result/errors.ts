/** Errores de aplicación tipados — un solo vocabulario para toda la app. */
export type AppErrorCode =
  | 'network'
  | 'timeout'
  | 'http'
  | 'parse'
  | 'not-configured'
  | 'unknown';

export interface AppError {
  readonly code: AppErrorCode;
  readonly message: string;
  readonly status?: number;
  readonly cause?: unknown;
}

export const appError = (
  code: AppErrorCode,
  message: string,
  extra: { status?: number; cause?: unknown } = {},
): AppError => ({ code, message, ...extra });

export const isAppError = (value: unknown): value is AppError =>
  typeof value === 'object' && value !== null && 'code' in value && 'message' in value;

/** Mensajes de usuario por código — usados por los ErrorState de la UI. */
export const userMessageFor = (error: AppError): string => {
  switch (error.code) {
    case 'network':
      return 'Sin conexión a internet. Mostramos la última información disponible.';
    case 'timeout':
      return 'La solicitud está tardando más de lo esperado.';
    case 'not-configured':
      return 'Servicio no configurado. Contacta con un asesor.';
    case 'http':
      return error.status && error.status >= 500
        ? 'Estamos teniendo problemas técnicos. Intenta de nuevo.'
        : 'No se pudo completar la operación.';
    case 'parse':
      return 'Recibimos una respuesta inesperada del servidor.';
    default:
      return 'Ocurrió un error inesperado.';
  }
};
