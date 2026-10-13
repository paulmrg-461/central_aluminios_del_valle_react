import { appConfig } from '../../../core/config/env';
import { appError, type AppError } from '../../../core/result/errors';
import { err, ok, type Result } from '../../../core/result/result';
import { createHttpClient } from '../../../core/http/httpClient';
import { logger } from '../../../core/telemetry/logger';
import type { ChatBackendPort, ChatReply } from '../application/ports';

/**
 * Proxy al backend propio (`VITE_CHAT_API_URL`).
 * La clave del proveedor de IA vive en el backend — el navegador sólo habla
 * con nuestra API. La respuesta se valida en la frontera.
 */
const parseReply = (raw: unknown): Result<ChatReply, AppError> => {
  const body = raw as { message?: unknown; type?: unknown; suggestions?: unknown } | null;
  if (!body || typeof body.message !== 'string') {
    return err(appError('parse', 'Respuesta del chat inválida'));
  }
  const validTypes = ['text', 'inventory', 'quote', 'error'];
  const type = typeof body.type === 'string' && validTypes.includes(body.type) ? body.type : 'text';
  const suggestions = Array.isArray(body.suggestions)
    ? body.suggestions.filter((s): s is string => typeof s === 'string')
    : undefined;
  return ok({ message: body.message, type: type as ChatReply['type'], suggestions });
};

export const createProxyChatBackend = (): ChatBackendPort => {
  const baseUrl = appConfig.chatApi.baseUrl;
  if (!baseUrl) throw new Error('createProxyChatBackend requiere VITE_CHAT_API_URL');
  const http = createHttpClient({ baseUrl, timeoutMs: 15_000, retries: 2 });

  return {
    async send(input) {
      const response = await http.post<unknown>('/chat/message', { body: input });
      if (!response.ok) {
        logger.warn('chat_proxy_failed', { code: response.error.code });
        return response;
      }
      return parseReply(response.value.data);
    },
  };
};
