import { Component, type ErrorInfo, type ReactNode } from 'react';
import { logger } from '../../core/telemetry/logger';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/** Fallback de frontera: nunca muestra stack al usuario, siempre reporta a telemetría. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    logger.reportError(error, { source: 'react_error_boundary', componentStack: info.componentStack ?? undefined });
  }

  private readonly reload = () => {
    window.location.reload();
  };

  private readonly reset = () => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center dark:bg-surface-dark">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50">Algo salió mal</h1>
        <p className="mt-2 max-w-md text-gray-600 dark:text-gray-300">
          Ocurrió un error inesperado. Puedes reintentar o recargar la página.
        </p>
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={this.reset}
            className="rounded-lg bg-accent-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-700"
          >
            Reintentar
          </button>
          <button
            type="button"
            onClick={this.reload}
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-surface-dark-elevated"
          >
            Recargar
          </button>
        </div>
      </div>
    );
  }
}
