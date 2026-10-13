import { describe, expect, it } from 'vitest';
import {
  buildInventoryContext,
  detectIntent,
  matchProducts,
} from '../../../src/modules/chatbot/domain/chat';
import { createDemoChatBackend } from '../../../src/modules/chatbot/infrastructure/demoChatBackend';

describe('detectIntent', () => {
  it('detecta intención de inventario', () => {
    expect(detectIntent('¿Cuántos CABEZAL hay disponibles?')).toBe('inventory');
    expect(detectIntent('qué stock tienes')).toBe('inventory');
  });

  it('detecta cotización', () => {
    expect(detectIntent('quiero una cotización')).toBe('quote');
    expect(detectIntent('¿cuánto cuesta?')).toBe('quote');
  });

  it('detecta información de empresa', () => {
    expect(detectIntent('cuéntame de la empresa')).toBe('company');
  });

  it('cajea en general cuando no hay keywords', () => {
    expect(detectIntent('hola buenas')).toBe('general');
  });
});

describe('buildInventoryContext / matchProducts', () => {
  const items = [
    { name: 'CABEZAL 5020 NAT', quantity: 36 },
    { name: 'SILLAR 5020 BP', quantity: 65 },
  ];

  it('serializa el inventario en texto plano', () => {
    expect(buildInventoryContext(items)).toBe('CABEZAL 5020 NAT: 36 unidades\nSILLAR 5020 BP: 65 unidades');
  });

  it('maneja inventario vacío', () => {
    expect(buildInventoryContext([])).toBe('Inventario no disponible.');
  });

  it('matchea productos mencionados', () => {
    const matches = matchProducts('tienes cabezal?', items);
    expect(matches).toHaveLength(1);
    expect(matches[0].name).toContain('CABEZAL');
    expect(matches[0].inStock).toBe(true);
  });
});

describe('demo backend', () => {
  it('responde con Result ok y tipo consistente', async () => {
    const backend = createDemoChatBackend();
    const result = await backend.send({
      message: '¿Qué inventario hay?',
      sessionId: 's1',
      inventoryContext: buildInventoryContext([{ name: 'CABEZAL 5020 NAT', quantity: 36 }]),
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value.message.length).toBeGreaterThan(0);
      expect(['text', 'inventory', 'quote', 'error']).toContain(result.value.type);
    }
  });

  it('cotizaciones responden con suggestions', async () => {
    const backend = createDemoChatBackend();
    const result = await backend.send({ message: 'necesito cotizar', sessionId: 's1' });
    expect(result.ok && (result.value.suggestions?.length ?? 0)).toBeGreaterThan(0);
  });
});
