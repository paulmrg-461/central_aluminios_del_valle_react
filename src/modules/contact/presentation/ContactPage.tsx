import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button, Card, Input, Select, Textarea } from '../../../design-system';
import { useToast } from '../../../notifications';
import { userMessageFor } from '../../../core/result/errors';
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
    lines: ['Cra. 5 # 32-33, Esmeralda', 'Cali, Valle del Cauca, Colombia'],
  },
  { Icon: Phone, title: 'Teléfono', lines: ['+57 301 3318155', '+57 (2) 123-4568'] },
  { Icon: Mail, title: 'Email', lines: ['centraldealuminioscyg@gmail.com', 'ventas@centralaluminiosdelvalle.com'] },
  {
    Icon: Clock,
    title: 'Horario de Atención',
    lines: ['Lunes - Viernes: 8:00 AM - 6:00 PM', 'Sábados: 8:00 AM - 12:00 PM'],
  },
];

export const ContactPage = () => {
  const { push } = useToast();
  const [form, setForm] = useState<ContactForm>(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [state, setState] = useState<SubmitState>('idle');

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
    <div className="section-pad pt-32">
      <div className="container-page">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-gray-50 md:text-5xl">Contáctanos</h1>
          <p className="mx-auto max-w-3xl text-xl text-gray-600 dark:text-gray-300">
            Estamos aquí para ayudarte con tu proyecto. Ponte en contacto con nosotros y obtén una cotización
            personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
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
                      <p key={line} className="text-gray-600 dark:text-gray-300">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">Ubicación</h3>
              <div className="flex h-64 items-center justify-center rounded-xl border border-gray-300 bg-gray-200 text-gray-600 dark:border-white/10 dark:bg-surface-dark-elevated dark:text-gray-400">
                <MapPin className="mr-2 h-5 w-5" aria-hidden />
                <span>Mapa de Google Maps — Esmeralda, Cali</span>
              </div>
            </div>
          </div>

          <Card>
            <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-gray-50">Envíanos un Mensaje</h2>

            <form onSubmit={onSubmit} noValidate className="space-y-6">
              <Input label="Nombre Completo" required autoComplete="name" placeholder="Tu nombre completo" {...field('name')} />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Input label="Email" required type="email" autoComplete="email" placeholder="tu@email.com" {...field('email')} />
                <Input label="Teléfono" type="tel" autoComplete="tel" placeholder="+57 300 123 4567" {...field('phone')} />
              </div>
              <Select label="Asunto" required options={CONTACT_SUBJECTS} {...field('subject')} />
              <Textarea label="Mensaje" required rows={6} placeholder="Cuéntanos sobre tu proyecto…" {...field('message')} />

              <Button type="submit" variant="secondary" loading={state === 'submitting'} className="w-full" icon={<Send className="h-5 w-5" aria-hidden />}>
                {state === 'submitting' ? 'Enviando…' : 'Enviar Mensaje'}
              </Button>
              <p className="text-xs text-gray-500 dark:text-gray-400" aria-live="polite">
                Horario de atención: Lunes a Viernes 8:00 AM – 6:00 PM
              </p>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};
