import { describe, expect, it, vi } from 'vitest';
import { createLogger, type TelemetrySink } from '../../src/core/telemetry/logger';

describe('telemetry logger', () => {
  it('emite eventos estructurados a todos los sinks', () => {
    const sinkA: TelemetrySink = { emit: vi.fn() };
    const sinkB: TelemetrySink = { emit: vi.fn() };
    const logger = createLogger([sinkA, sinkB]);

    logger.info('inventory_search', { query: 'cabezal' });

    expect(sinkA.emit).toHaveBeenCalledTimes(1);
    expect(sinkB.emit).toHaveBeenCalledTimes(1);
    const event = vi.mocked(sinkA.emit).mock.calls[0][0];
    expect(event.level).toBe('info');
    expect(event.event).toBe('inventory_search');
    expect(event.ctx).toEqual({ query: 'cabezal' });
    expect(typeof event.ts).toBe('number');
  });

  it('reportError normaliza Error y errores no-Error', () => {
    const sink: TelemetrySink = { emit: vi.fn() };
    const logger = createLogger([sink]);

    logger.reportError(new Error('fallo'), { route: '/inventory' });

    const event = vi.mocked(sink.emit).mock.calls[0][0];
    expect(event.level).toBe('error');
    expect(event.event).toBe('unhandled_error');
    expect(event.ctx).toMatchObject({ message: 'fallo', route: '/inventory' });
  });
});
