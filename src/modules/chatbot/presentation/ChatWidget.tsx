import { useCallback, useEffect, useRef, useState } from 'react';
import { Bot, Clock, MessageCircle, RefreshCw, Send, User, X } from 'lucide-react';
import { Badge, Button } from '../../../design-system';
import { useInventoryPort } from '../../inventory';
import { buildInventoryContext, type ChatMessage } from '../domain/chat';
import { useChat } from '../application/useChat';
import type { ChatBackendPort } from '../application/ports';
import { createChatBackend } from '../infrastructure/createChatBackend';

export interface ChatWidgetProps {
  /** Inyección explícita del adaptador (tests / overrides). */
  readonly backend?: ChatBackendPort;
}

export const ChatWidget = ({ backend: injectedBackend }: ChatWidgetProps) => {
  const [backend] = useState<ChatBackendPort>(() => injectedBackend ?? createChatBackend());
  const inventoryPort = useInventoryPort();

  const getInventoryContext = useCallback(async () => {
    const result = await inventoryPort.fetchInventory();
    return result.ok ? buildInventoryContext(result.value.items) : undefined;
  }, [inventoryPort]);

  const { messages, status, send, retry } = useChat({ backend, getInventoryContext });

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const logRef = useRef<HTMLDivElement>(null);

  // Foco: al abrir → input; al cerrar → botón flotante (sólo si estaba abierto).
  useEffect(() => {
    if (isOpen) {
      wasOpen.current = true;
      inputRef.current?.focus();
    } else if (wasOpen.current) {
      fabRef.current?.focus();
      wasOpen.current = false;
    }
  }, [isOpen]);

  // Escape cierra el diálogo.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Auto-scroll a los últimos mensajes.
  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, status]);

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void send(input);
    setInput('');
  };

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="chat-panel"
        aria-label={isOpen ? 'Cerrar asistente virtual' : 'Abrir asistente virtual'}
        className={`fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full shadow-card-hover transition-colors sm:flex ${
          isOpen ? 'bg-accent-500 hover:bg-accent-600' : 'bg-brand-400 hover:bg-brand-500'
        }`}
      >
        {isOpen ? <X className="h-6 w-6 text-white" aria-hidden /> : <MessageCircle className="h-6 w-6 text-black" aria-hidden />}
      </button>

      {isOpen && (
        <div
          id="chat-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Asistente virtual de Central de Aluminios del Valle"
          className="fixed bottom-24 left-3 right-3 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card-hover sm:left-auto sm:w-96 dark:border-gray-700 dark:bg-surface-dark-elevated"
        >
          <div className="flex items-center justify-between bg-accent-500 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-400">
                <Bot className="h-4 w-4 text-black" aria-hidden />
              </div>
              <div>
                <h2 className="text-sm font-semibold">Asistente Virtual</h2>
                <p className="text-xs opacity-90">Central de Aluminios del Valle</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-xs">
              <Clock className="h-3 w-3" aria-hidden />
              En línea
            </span>
          </div>

          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            className="flex-1 space-y-4 overflow-y-auto p-4 scrollbar-thin"
          >
            {messages.map((message) => (
              <ChatBubble key={message.id} message={message} onRetry={retry} onSuggestion={setInput} />
            ))}

            {status === 'typing' && (
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-400">
                  <Bot className="h-4 w-4 text-black" aria-hidden />
                </div>
                <div className="flex gap-1 rounded-lg bg-gray-100 px-4 py-3 dark:bg-surface-dark" aria-label="El asistente está escribiendo">
                  {[0, 0.1, 0.2].map((delay) => (
                    <span
                      key={delay}
                      className="h-2 w-2 animate-bounce rounded-full bg-gray-400"
                      style={{ animationDelay: `${delay}s` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="border-t border-gray-200 p-4 dark:border-gray-700">
            <div className="flex gap-2">
              <label htmlFor="chat-input" className="sr-only">
                Escribe tu mensaje
              </label>
              <input
                ref={inputRef}
                id="chat-input"
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Escribe tu mensaje…"
                disabled={status === 'typing'}
                autoComplete="off"
                className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/40 disabled:opacity-60 dark:border-gray-600 dark:bg-surface-dark dark:text-gray-100"
              />
              <Button
                type="submit"
                variant="secondary"
                disabled={!input.trim() || status === 'typing'}
                aria-label="Enviar mensaje"
                className="px-3"
                icon={<Send className="h-4 w-4" aria-hidden />}
              />
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Horario de atención: Lunes a Viernes 8:00 AM – 6:00 PM</p>
          </form>
        </div>
      )}
    </>
  );
};

interface BubbleProps {
  message: ChatMessage;
  onRetry: () => void;
  onSuggestion: (text: string) => void;
}

const ChatBubble = ({ message, onRetry, onSuggestion }: BubbleProps) => {
  const isBot = message.sender === 'bot';
  const isError = message.type === 'error';

  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}>
      <div className={`flex max-w-[85%] gap-2 ${isBot ? '' : 'flex-row-reverse'}`}>
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
            isBot ? 'bg-brand-400' : 'bg-accent-500'
          }`}
          aria-hidden
        >
          {isBot ? <Bot className="h-4 w-4 text-black" /> : <User className="h-4 w-4 text-white" />}
        </div>

        <div
          className={`rounded-lg px-4 py-2 text-sm ${
            isError
              ? 'bg-red-50 text-red-800 dark:bg-red-900/30 dark:text-red-200'
              : isBot
                ? 'bg-gray-100 text-gray-800 dark:bg-surface-dark dark:text-gray-200'
                : 'bg-accent-500 text-white'
          }`}
        >
          <p className="whitespace-pre-line">{message.content}</p>

          {message.type === 'error' && (
            <Button variant="outline" size="sm" className="mt-2" onClick={onRetry} icon={<RefreshCw className="h-3 w-3" aria-hidden />}>
              Reintentar
            </Button>
          )}

          {message.products && message.products.length > 0 && (
            <ul className="mt-3 space-y-2">
              {message.products.map((product) => (
                <li key={product.id} className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white p-2 dark:border-gray-600 dark:bg-surface-dark-elevated">
                  <span className="text-xs font-medium text-gray-900 dark:text-gray-100">{product.name}</span>
                  <Badge tone={product.inStock ? 'success' : 'danger'}>
                    {product.inStock ? `${product.quantity} disponibles` : 'Sin stock'}
                  </Badge>
                </li>
              ))}
            </ul>
          )}

          {message.suggestions && message.suggestions.length > 0 && (
            <div className="mt-3 flex flex-col gap-1">
              {message.suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => onSuggestion(suggestion)}
                  className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-left text-xs text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-surface-dark dark:text-gray-200 dark:hover:bg-gray-700"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          <time className="mt-2 block text-right text-[10px] opacity-60" dateTime={message.timestamp.toISOString()}>
            {message.timestamp.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })}
          </time>
        </div>
      </div>
    </div>
  );
};

export default ChatWidget;
