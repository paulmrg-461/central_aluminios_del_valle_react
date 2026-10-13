import { describe, expect, it, vi, afterEach } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ToastProvider, useToast } from '../../src/notifications';

const Probe = () => {
  const { push } = useToast();
  return (
    <div>
      <button onClick={() => push({ title: 'Guardado', variant: 'success' })}>guardar</button>
      <button onClick={() => push({ title: 'Fallo', variant: 'error', description: 'Intenta de nuevo' })}>
        fallar
      </button>
    </div>
  );
};

describe('ToastProvider', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('renderiza un toast y lo anuncia con aria-live', () => {
    render(
      <ToastProvider>
        <Probe />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByText('guardar'));

    expect(screen.getByText('Guardado')).toBeInTheDocument();
    const region = document.querySelector('[aria-live="polite"]');
    expect(region).not.toBeNull();
  });

  it('los errores no se auto-descartan y tienen role=alert', () => {
    render(
      <ToastProvider>
        <Probe />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByText('fallar'));
    expect(screen.getByRole('alert')).toHaveTextContent('Fallo');
  });

  it('auto-dismiss success después de la duración', () => {
    vi.useFakeTimers();
    render(
      <ToastProvider>
        <Probe />
      </ToastProvider>,
    );

    act(() => {
      fireEvent.click(screen.getByText('guardar'));
    });
    expect(screen.getByText('Guardado')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5100);
    });
    expect(screen.queryByText('Guardado')).not.toBeInTheDocument();
  });

  it('el botón cerrar descarta el toast', () => {
    render(
      <ToastProvider>
        <Probe />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByText('guardar'));
    fireEvent.click(screen.getByLabelText('Cerrar notificación'));
    expect(screen.queryByText('Guardado')).not.toBeInTheDocument();
  });
});
