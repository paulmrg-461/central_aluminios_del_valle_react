import { appConfig } from '../../../core/config/env';
import { err, ok } from '../../../core/result/result';
import { createHttpClient } from '../../../core/http/httpClient';
import { logger } from '../../../core/telemetry/logger';
import type { ContactSubmissionPort } from '../application/ports';

/** Estrategia demo: registra el evento y confirma (para entornos sin backend). */
export const createDemoContactSubmission = (): ContactSubmissionPort => ({
  async submit(input) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    logger.info('contact_submitted_demo', { subject: input.subject });
    return ok(undefined);
  },
});

/** Estrategia proxy: `POST {VITE_CHAT_API_URL}/contact`. */
export const createHttpContactSubmission = (): ContactSubmissionPort => {
  const baseUrl = appConfig.chatApi.baseUrl;
  if (!baseUrl) throw new Error('createHttpContactSubmission requiere VITE_CHAT_API_URL');
  const http = createHttpClient({ baseUrl, timeoutMs: 15_000, retries: 2 });

  return {
    async submit(input) {
      const response = await http.post<unknown>('/contact', { body: input });
      if (!response.ok) {
        logger.warn('contact_submit_failed', { code: response.error.code });
        return err(response.error);
      }
      logger.info('contact_submitted', { subject: input.subject });
      return ok(undefined);
    },
  };
};

export const createContactSubmission = (): ContactSubmissionPort =>
  appConfig.chatApi.baseUrl ? createHttpContactSubmission() : createDemoContactSubmission();
