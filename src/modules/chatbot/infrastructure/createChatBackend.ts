import { appConfig } from '../../../core/config/env';
import type { ChatBackendPort } from '../application/ports';
import { createDemoChatBackend } from './demoChatBackend';
import { createProxyChatBackend } from './proxyChatBackend';

/** Factory: proxy si hay backend propio, demo en caso contrario. */
export const createChatBackend = (): ChatBackendPort =>
  appConfig.chatApi.baseUrl ? createProxyChatBackend() : createDemoChatBackend();
