import { describe, expect, it } from 'vitest';
import { EMPTY_CONTACT_FORM, validateContact, type ContactForm } from '../../../src/modules/contact/domain/contact';

const valid: ContactForm = {
  name: 'Ana Pérez',
  email: 'ana@correo.com',
  phone: '+57 300 123 4567',
  subject: 'cotizacion',
  message: 'Necesito cotizar ventanas para mi casa.',
};

describe('validateContact', () => {
  it('form válido devuelve objeto vacío', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it('nombre corto marca error', () => {
    expect(validateContact({ ...valid, name: 'An' }).name).toBeDefined();
    expect(validateContact({ ...valid, name: '  ' }).name).toBeDefined();
  });

  it('email inválido marca error', () => {
    expect(validateContact({ ...valid, email: 'no-es-email' }).email).toBeDefined();
    expect(validateContact({ ...valid, email: '' }).email).toBeDefined();
  });

  it('teléfono vacío es opcional', () => {
    expect(validateContact({ ...valid, phone: '' })).toEqual({});
  });

  it('teléfono con basura marca error', () => {
    expect(validateContact({ ...valid, phone: 'abc' }).phone).toBeDefined();
  });

  it('asunto requerido', () => {
    expect(validateContact({ ...valid, subject: '' }).subject).toBeDefined();
  });

  it('mensaje mínimo 10 caracteres', () => {
    expect(validateContact({ ...valid, message: 'hola' }).message).toBeDefined();
    expect(validateContact({ ...valid, message: 'quiero información' })).toEqual({});
  });

  it('form vacío acumula todos los errores', () => {
    const errors = validateContact(EMPTY_CONTACT_FORM);
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name', 'subject']);
  });
});
