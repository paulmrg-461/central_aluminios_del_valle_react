/**
 * Telemetría: logging estructurado de eventos de usuario y errores de frontera.
 * Cada evento: `{ level, event, ctx, ts }`. Los sinks son intercambiables
 * (consola en dev, Firebase Analytics si está configurado).
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogEvent {
  readonly level: LogLevel;
  readonly event: string;
  readonly ctx?: Readonly<Record<string, unknown>>;
  readonly ts: number;
}

export interface TelemetrySink {
  emit(event: LogEvent): void;
}

export interface Logger {
  debug(event: string, ctx?: Record<string, unknown>): void;
  info(event: string, ctx?: Record<string, unknown>): void;
  warn(event: string, ctx?: Record<string, unknown>): void;
  error(event: string, ctx?: Record<string, unknown>): void;
  /** Errores de frontera (ErrorBoundary, rechazos no capturados). */
  reportError(error: unknown, ctx?: Record<string, unknown>): void;
}

export const consoleSink: TelemetrySink = {
  emit({ level, event, ctx, ts }) {
    const payload = { event, ...ctx };
    (console[level] ?? console.log)(`[${new Date(ts).toISOString()}]`, payload);
  },
};

export const createLogger = (sinks: TelemetrySink[] = [consoleSink]): Logger => {
  const emit = (level: LogLevel, event: string, ctx?: Record<string, unknown>): void => {
    const logEvent: LogEvent = { level, event, ctx, ts: Date.now() };
    for (const sink of sinks) sink.emit(logEvent);
  };

  return {
    debug: (event, ctx) => emit('debug', event, ctx),
    info: (event, ctx) => emit('info', event, ctx),
    warn: (event, ctx) => emit('warn', event, ctx),
    error: (event, ctx) => emit('error', event, ctx),
    reportError: (error, ctx) =>
      emit('error', 'unhandled_error', {
        ...ctx,
        message: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      }),
  };
};

/** Instancia global — reemplazada por la app en `providers/TelemetryProvider`. */
export let logger: Logger = createLogger();

export const setLogger = (next: Logger): void => {
  logger = next;
};
