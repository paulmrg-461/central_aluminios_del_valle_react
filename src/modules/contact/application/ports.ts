import type { AppError } from '../../../core/result/errors';
import type { Result } from '../../../core/result/result';
import type { ContactForm } from '../domain/contact';

/**
 * Puerto de salida del contacto.
 * La implementación decide: Web3Forms (correo real), backend propio (`/contact`)
 * o estrategia demo (sin envío).
 */
export interface ContactSubmissionPort {
  submit(input: ContactForm): Promise<Result<void, AppError>>;
}
