import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Button, Card, Input, Select, Textarea } from '../../../design-system';
import { useToast } from '../../../notifications';
import {
  ADDRESS_LANDMARK,
  ADDRESS_LINES,
  appConfig,
  EMAIL,
  HOURS,
  MAP_QUERY,
  PHONE_DISPLAY,
  PHONE_HREF,
  whatsAppLink,
} from '../../../core/config';
import { userMessageFor } from '../../../core/result/errors';
import { logger } from '../../../core/telemetry/logger';
import {
  CONTACT_SUBJECTS,
  EMPTY_CONTACT_FORM,
  validateContact,
  type ContactForm,
  type ContactFormErrors,
} from '../domain/contact';
import { createContactSubmission } from '../infrastructure/createContactSubmission';

type SubmitState = 'idle' | 'submitting';

const CONTACT_INFO = [
  {
    Icon: MapPin,
    title: 'Dirección',
    lines: [ADDRESS_LINES[0], `${ADDRESS_LINES[1]} · ${ADDRESS_LANDMARK}`],
  },
  { Icon: Phone, title: 'Teléfono', lines: [PHONE_DISPLAY] },
  { Icon: Mail, title: 'Email', lines: [EMAIL] },
  {
    Icon: Clock,
    title: 'Horario de Atención',
    lines: [HOURS],
  },
];

/** Mensaje de WhatsApp con los datos del formulario si ya fueron escritos. */
function buildContactWhatsAppMessage(form: ContactForm): string {
  const lines = ['Hola, quiero hacer una consulta a Central de Aluminios del Valle.'];
  if (form.name.trim()) lines.push(`Nombre: ${form.name.trim()}`);
  if (form.subject) {
    const subject = CONTACT_SUBJECTS.find((item) => item.value === form.subject)?.label;
    if (subject) lines.push(`Asunto: ${subject}`);
  }
  if (form.message.trim()) lines.push(`Mensaje: ${form.message.trim()}`);
  return lines.join('\n');
}

export const ContactPage = () => {
  const { push } = useToast();
  const [form, setForm] = useState<ContactForm>(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [state, setState] = useState<SubmitState>('idle');
  const isDemoMode = !appConfig.contact.web3formsAccessKey && !appConfig.chatApi.baseUrl;

  const field = (name: keyof ContactForm) => ({
    value: form[name],
    error: errors[name],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => ({ ...prev, [name]: event.target.value }));
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    },
  });

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const validation = validateContact(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      push({ variant: 'warning', title: 'Revisa el formulario', description: 'Hay campos con información incompleta.' });
      return;
    }

    if (isDemoMode) {
      const href = whatsAppLink(buildContactWhatsAppMessage(form));
      logger.info('contact_whatsapp_submit', { subject: form.subject });
      window.open(href, '_blank', 'noopener,noreferrer');
      push({
        variant: 'success',
        title: 'Abriendo WhatsApp con tu mensaje',
        description: 'Si no se abre automáticamente, usa el botón verde de WhatsApp en esta página.',
      });
      setForm(EMPTY_CONTACT_FORM);
      return;
    }

    setState('submitting');
    const result = await createContactSubmission().submit(form);
    setState('idle');

    if (result.ok) {
      push({
        variant: 'success',
        title: '¡Gracias por tu mensaje!',
        description: 'Te contactaremos pronto al correo o teléfono indicado.',
      });
      setForm(EMPTY_CONTACT_FORM);
    } else {
      push({
        variant: 'error',
        title: 'No se pudo enviar',
        description: userMessageFor(result.error),
      });
    }
  };

  return (
    <div className="section-pad pt-28 lg:pt-36">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">Contáctanos</h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            ¿Necesitas cotizar perfiles de aluminio, accesorios o vidrio? Escríbenos por WhatsApp para
            una respuesta más rápida o envíanos el formulario con los detalles de tu proyecto.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-50">Información de Contacto</h2>

            <div className="space-y-6">
              {CONTACT_INFO.map(({ Icon, title, lines }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="rounded-lg bg-brand-400 p-3 text-black">
                    <Icon className="h-6 w-6" aria-hidden />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
                    {lines.map((line) => (
                      <p key={line} className="break-words text-gray-600 dark:text-gray-300">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsAppLink('Hola, quiero cotizar perfiles de aluminio y vidrio.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => logger.info('whatsapp_click', { source: 'contact_info' })}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#1ebe57]"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                Cotizar por WhatsApp
              </a>
              <a
                href={PHONE_HREF}
                onClick={() => logger.info('call_click', { source: 'contact_info' })}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3 font-semibold text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:bg-surface-dark dark:text-gray-100 dark:hover:bg-white/10"
              >
                <Phone className="h-5 w-5" aria-hidden />
                Llamar
              </a>
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">Ubicación</h3>
              <iframe
                title="Ubicación de Central de Aluminios del Valle en Google Maps"
                src={`https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`}
                className="h-64 w-full rounded-xl border border-gray-300 dark:border-white/10"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <Card className="order-1 lg:order-2">
            <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-50">Envíanos un Mensaje</h2>

            {isDemoMode && (
              <div
                role="status"
                className="mb-6 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300"
              >
                El envío por correo no está configurado todavía. Al diligenciar el formulario y pulsar
                el botón, se abrirá WhatsApp con tu mensaje listo para enviar a nuestro equipo.
              </div>
            )}

            <form onSubmit={onSubmit} noValidate className="space-y-6">
              <Input label="Nombre Completo" required autoComplete="name" placeholder="Tu nombre completo" {...field('name')} />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Input label="Email" required type="email" autoComplete="email" placeholder="tu@email.com" {...field('email')} />
                <Input label="Teléfono" type="tel" autoComplete="tel" placeholder="+57 300 123 4567" {...field('phone')} />
              </div>
              <Select label="Asunto" required options={CONTACT_SUBJECTS} {...field('subject')} />
              <Textarea label="Mensaje" required rows={6} placeholder="Cuéntanos qué referencias o cantidades necesitas…" {...field('message')} />

              <Button type="submit" variant="secondary" loading={state === 'submitting'} className="w-full" icon={<Send className="h-5 w-5" aria-hidden />}>
                {state === 'submitting' ? 'Enviando…' : isDemoMode ? 'Enviar por WhatsApp' : 'Enviar Mensaje'}
              </Button>
              {!isDemoMode && (
                <a
                  href={whatsAppLink(buildContactWhatsAppMessage(form))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => logger.info('whatsapp_click', { source: 'contact_form' })}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#1ebe57]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden />
                  Enviar por WhatsApp
                </a>
              )}
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Al enviar autorizas el tratamiento de tus datos según el{' '}
                <Link
                  to="/privacy"
                  className="underline underline-offset-4 transition-colors duration-300 hover:text-brand-400"
                >
                  Aviso de Privacidad
                </Link>
                . Horario de atención: {HOURS}
              </p>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
