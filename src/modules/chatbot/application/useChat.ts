import { useCallback, useMemo, useRef, useState } from 'react';
import { logger } from '../../../core/telemetry/logger';
import { OFFICE_HOURS, WELCOME_MESSAGE, type ChatMessage } from '../domain/chat';
import type { ChatBackendPort } from './ports';

export type ChatStatus = 'idle' | 'typing' | 'error';

export interface UseChatOptions {
  readonly backend: ChatBackendPort;
  /** Contexto de inventario (sólo lectura) montado de forma asíncrona. */
  readonly getInventoryContext?: () => Promise<string | undefined>;
}

const createSessionId = (): string => {
  const random = typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `session_${random}`;
};

let messageSeq = 0;
const nextId = (prefix: string): string => `${prefix}_${++messageSeq}`;

export const useChat = ({ backend, getInventoryContext }: UseChatOptions) => {
  const sessionId = useRef(createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: nextId('welcome'), content: WELCOME_MESSAGE, sender: 'bot', timestamp: new Date(), type: 'text',
      suggestions: ['Consultar inventario', 'Solicitar cotización', 'Información de la empresa'] },
  ]);
  const [status, setStatus] = useState<ChatStatus>('idle');
  const lastUserMessage = useRef('');

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || status === 'typing') return;
      lastUserMessage.current = trimmed;

      const userMessage: ChatMessage = {
        id: nextId('user'),
        content: trimmed,
        sender: 'user',
        timestamp: new Date(),
        type: 'text',
      };
      setMessages((prev) => [...prev, userMessage]);
      setStatus('typing');
      logger.info('chat_message_sent', { intent: 'detected_client_side', length: trimmed.length });

      let inventoryContext: string | undefined;
      try {
        inventoryContext = await getInventoryContext?.();
      } catch {
        inventoryContext = undefined;
      }

      const result = await backend.send({
        message: trimmed,
        sessionId: sessionId.current,
        inventoryContext,
      });

      if (result.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId('bot'),
            content: result.value.message,
            sender: 'bot',
            timestamp: new Date(),
            type: result.value.type,
            suggestions: result.value.suggestions,
            products: result.value.products,
          },
        ]);
        setStatus('idle');
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId('error'),
            content: 'No pude procesar tu mensaje. Revisa tu conexión e inténtalo de nuevo.',
            sender: 'bot',
            timestamp: new Date(),
            type: 'error',
          },
        ]);
        setStatus('error');
        logger.warn('chat_send_failed', { code: result.error.code });
      }
    },
    [backend, getInventoryContext, status],
  );

  const retry = useCallback(() => {
    const last = lastUserMessage.current;
    if (last) void send(last);
  }, [send]);

  const value = useMemo(
    () => ({
      messages,
      status,
      send,
      retry,
      officeHours: OFFICE_HOURS,
    }),
    [messages, status, send, retry],
  );

  return value;
};
