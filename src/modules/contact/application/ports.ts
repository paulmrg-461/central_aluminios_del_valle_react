import type { AppError } from '../../../core/result/errors';
import type { Result } from '../../../core/result/result';
import type { ContactForm } from '../domain/contact';

/**
 * Puerto de salida del contacto.
 * La implementación decide: backend propio (`/contact`) o estrategia demo.
 */
export interface ContactSubmissionPort {
  submit(input: ContactForm): Promise<Result<void, AppError>>;
}
