export { ContactPage } from './presentation/ContactPage';
export { validateContact, EMPTY_CONTACT_FORM, CONTACT_SUBJECTS } from './domain/contact';
export type { ContactForm, ContactFormErrors } from './domain/contact';
export type { ContactSubmissionPort } from './application/ports';
export { createContactSubmission } from './infrastructure/createContactSubmission';
