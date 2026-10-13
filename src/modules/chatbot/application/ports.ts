import type { AppError } from '../../../core/result/errors';
import type { Result } from '../../../core/result/result';
import type { ChatMessageType, ProductCard } from '../domain/chat';

/**
 * Puerto de salida del chatbot.
 * Estrategias: `proxy` (backend propio) y `demo` (local).
 * PROHIBIDO: claves de DeepSeek/otros proveedores en el cliente (AC9).
 */
export interface ChatInput {
  readonly message: string;
  readonly sessionId: string;
  /** Contexto de inventario en texto plano (sólo lectura, montado por la app). */
  readonly inventoryContext?: string;
}

export interface ChatReply {
  readonly message: string;
  readonly type: ChatMessageType;
  readonly suggestions?: readonly string[];
  readonly products?: readonly ProductCard[];
}

export interface ChatBackendPort {
  send(input: ChatInput): Promise<Result<ChatReply, AppError>>;
}
