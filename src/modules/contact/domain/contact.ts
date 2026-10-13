/** Domain puro del formulario de contacto — validación sin React. */

export interface ContactForm {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly subject: string;
  readonly message: string;
}

export const EMPTY_CONTACT_FORM: ContactForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export type ContactField = keyof ContactForm;
export type ContactFormErrors = Partial<Record<ContactField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DIGITS_PATTERN = /\d{7,}/;

export const CONTACT_SUBJECTS: ReadonlyArray<{ value: string; label: string }> = [
  { value: '', label: 'Selecciona un asunto' },
  { value: 'cotizacion', label: 'Solicitar Cotización' },
  { value: 'informacion', label: 'Información de Productos' },
  { value: 'soporte', label: 'Soporte Técnico' },
  { value: 'otro', label: 'Otro' },
];

/** Validación pura — devuelve el mapa de errores vacío si el form es válido. */
export function validateContact(form: ContactForm): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (form.name.trim().length < 3) {
    errors.name = 'Ingresa tu nombre completo (mínimo 3 caracteres).';
  }
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }
  if (form.phone.trim() !== '' && !DIGITS_PATTERN.test(form.phone.replace(/\s|-|\(|\)/g, ''))) {
    errors.phone = 'Ingresa un teléfono válido o déjalo vacío.';
  }
  if (form.subject === '') {
    errors.subject = 'Selecciona un asunto.';
  }
  if (form.message.trim().length < 10) {
    errors.message = 'Cuéntanos un poco más: mínimo 10 caracteres.';
  }

  return errors;
}
