import { ok } from '../../../core/result/result';
import { detectIntent, matchProducts, OFFICE_HOURS, type ChatIntent } from '../domain/chat';
import type { ChatBackendPort, ChatInput, ChatReply } from '../application/ports';

/** Respuestas por intención — el inventario real entra por `inventoryContext`. */
const RESPONSES: Record<ChatIntent, (input: ChatInput) => ChatReply> = {
  inventory: (input) => {
    const lines = (input.inventoryContext ?? '').split('\n').filter(Boolean);
    const mentioned = matchProducts(input.message, lines.map(parseLine));
    if (mentioned.length > 0) {
      return {
        message: 'Encontré estos productos en nuestro inventario:\n\n' +
          mentioned.map((p) => `• ${p.name}: ${p.quantity} unidades`).join('\n') +
          '\n\n¿Te interesa alguno en particular?',
        type: 'inventory',
        products: mentioned,
        suggestions: ['Solicitar cotización', 'Ver más detalles', 'Consultar instalación'],
      };
    }
    return {
      message:
        lines.length > 0
          ? `Tenemos ${lines.length} productos en inventario. ¿Qué producto específico buscas? Por ejemplo: CABEZAL, SILLAR o JAMBA.`
          : 'El inventario no está disponible ahora mismo. Un asesor puede ayudarte: +57 301 3318155.',
      type: 'inventory',
      suggestions: ['CABEZAL 5020', 'SILLAR 5020', 'JAMBA 5020', 'Hablar con asesor'],
    };
  },
  quote: () => ({
    message:
      'Con gusto te ayudamos con la cotización. Cuéntame qué referencias necesitas (ej. CABEZAL 5020 BP) y las cantidades. También puedes armar tu lista en /inventory y enviarla por WhatsApp al +57 301 3318155.',
    type: 'quote',
    suggestions: ['Ver inventario', 'Solicitar lista de precios', 'Hablar con asesor'],
  }),
  company: () => ({
    message: `Central de Aluminios del Valle es importador directo de perfiles de aluminio, accesorios y vidrio desde China, con stock local en Cali (Cra. 5 # 32-33, Barrio El Porvenir, cerca a la Galería). Atendemos talleres de aluminiería, constructoras y distribuidores. Horario: ${OFFICE_HOURS}. ¿Qué te gustaría saber?`,
    type: 'text',
    suggestions: ['Ver inventario', 'Solicitar cotización', 'Cómo llegar'],
  }),
  general: () => ({
    message:
      'Puedo ayudarte con existencias de inventario, cotizaciones y información de la empresa. ¿Por dónde empezamos?',
    type: 'text',
    suggestions: ['Consultar inventario', 'Solicitar cotización', 'Información de la empresa'],
  }),
};

function parseLine(line: string): { name: string; quantity: number } {
  const separator = line.lastIndexOf(': ');
  if (separator === -1) return { name: line, quantity: 0 };
  return { name: line.slice(0, separator), quantity: parseInt(line.slice(separator + 2), 10) || 0 };
}

export const createDemoChatBackend = (): ChatBackendPort => ({
  async send(input) {
    await new Promise((resolve) => setTimeout(resolve, 400 + Math.random() * 400));
    return ok(RESPONSES[detectIntent(input.message)](input));
  },
});
