import { appConfig } from '../../../core/config/env';
import { appError } from '../../../core/result/errors';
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

/** Estrategia Web3Forms: entrega real al correo registrado con la access key pública. */
export const createWeb3FormsContactSubmission = (): ContactSubmissionPort => {
  const accessKey = appConfig.contact.web3formsAccessKey;
  if (!accessKey) throw new Error('createWeb3FormsContactSubmission requiere VITE_WEB3FORMS_ACCESS_KEY');
  const http = createHttpClient({ baseUrl: 'https://api.web3forms.com', timeoutMs: 15_000, retries: 2 });

  return {
    async submit(input) {
      const response = await http.post<{ success: boolean; message?: string }>('/submit', {
        body: {
          access_key: accessKey,
          subject: `Sitio web — ${input.subject}`,
          from_name: input.name,
          email: input.email,
          phone: input.phone,
          message: input.message,
        },
      });
      if (!response.ok) {
        logger.warn('contact_submit_failed', { code: response.error.code });
        return err(response.error);
      }
      if (!response.value.data.success) {
        logger.warn('contact_submit_rejected', { message: response.value.data.message ?? 'sin detalle' });
        return err(appError('http', response.value.data.message ?? 'El proveedor rechazó el envío'));
      }
      logger.info('contact_submitted', { subject: input.subject, channel: 'web3forms' });
      return ok(undefined);
    },
  };
};

export const createContactSubmission = (): ContactSubmissionPort =>
  appConfig.contact.web3formsAccessKey
    ? createWeb3FormsContactSubmission()
    : appConfig.chatApi.baseUrl
      ? createHttpContactSubmission()
      : createDemoContactSubmission();
