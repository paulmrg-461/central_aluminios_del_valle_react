/**
 * Domain puro del chatbot — tipos y reglas sin React ni red.
 */

export type ChatSender = 'user' | 'bot';

export type ChatMessageType = 'text' | 'inventory' | 'quote' | 'error';

export interface ProductCard {
  readonly id: string;
  readonly name: string;
  readonly quantity: number;
  readonly inStock: boolean;
}

export interface ChatMessage {
  readonly id: string;
  readonly content: string;
  readonly sender: ChatSender;
  readonly timestamp: Date;
  readonly type: ChatMessageType;
  readonly suggestions?: readonly string[];
  readonly products?: readonly ProductCard[];
}

export type ChatIntent = 'inventory' | 'quote' | 'company' | 'general';

const RULES: ReadonlyArray<{ intent: ChatIntent; keywords: readonly string[] }> = [
  { intent: 'inventory', keywords: ['stock', 'disponible', 'inventario', 'existencia', 'cuántos', 'cuantos', 'hay de'] },
  { intent: 'quote', keywords: ['cotiz', 'precio', 'costo', 'cuesta', 'cuánto', 'cuanto', 'valor', 'presupuesto'] },
  { intent: 'company', keywords: ['empresa', 'nosotros', 'experiencia', 'servicio', 'horario', 'dirección', 'direccion'] },
];

/** Detección de intención por palabras clave — puro, testeable, sin IA. */
export function detectIntent(message: string): ChatIntent {
  const lower = message.toLowerCase();
  for (const { intent, keywords } of RULES) {
    if (keywords.some((keyword) => lower.includes(keyword))) return intent;
  }
  return 'general';
}

/** Contexto de inventario para el prompt del backend (sólo lectura). */
export function buildInventoryContext(items: ReadonlyArray<{ name: string; quantity: number }>): string {
  if (items.length === 0) return 'Inventario no disponible.';
  return items.map((item) => `${item.name}: ${item.quantity} unidades`).join('\n');
}

/** Matcheo simple de productos mencionados en el mensaje. */
export function matchProducts(
  message: string,
  items: ReadonlyArray<{ name: string; quantity: number }>,
  limit = 3,
): ProductCard[] {
  const lower = message.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ');
  const words = lower.split(/\s+/).filter((word) => word.length >= 4);
  return items
    .filter((item) => {
      const name = item.name.toLowerCase();
      const firstWord = name.split(' ')[0];
      return words.some((word) => name.includes(word) || firstWord.includes(word));
    })
    .slice(0, limit)
    .map((item, index) => ({
      id: `inv_${index}`,
      name: item.name,
      quantity: item.quantity,
      inStock: item.quantity > 0,
    }));
}

export const WELCOME_MESSAGE = '¡Hola! Soy el asistente de Central de Aluminios del Valle. Puedo consultar existencias, preparar una cotización o contarte sobre nuestros servicios. ¿En qué te ayudo?';

export const OFFICE_HOURS = 'Lunes a Viernes 8:00 AM – 6:00 PM';
