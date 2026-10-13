export { ChatWidget, type ChatWidgetProps } from './presentation/ChatWidget';
export { useChat, type ChatStatus } from './application/useChat';
export type { ChatBackendPort, ChatInput, ChatReply } from './application/ports';
export { createChatBackend } from './infrastructure/createChatBackend';
export { createDemoChatBackend } from './infrastructure/demoChatBackend';
export {
  detectIntent,
  buildInventoryContext,
  matchProducts,
  WELCOME_MESSAGE,
  OFFICE_HOURS,
} from './domain/chat';
export type { ChatMessage, ChatIntent, ProductCard } from './domain/chat';
