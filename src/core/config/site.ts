/** Constantes de identidad y contacto — compartidas por app y módulos. */

export const SITE_URL = 'https://central-aluminios-valle.web.app';
export const SITE_NAME = 'Central de Aluminios del Valle';

/** Datos reales del negocio (mantener sincronizados con footer, contacto y JSON-LD). */
export const PHONE_DISPLAY = '+57 301 3318155';
export const PHONE_HREF = 'tel:+573013318155';
export const WHATSAPP_NUMBER = '573013318155';
export const EMAIL = 'centraldealuminioscyg@gmail.com';
export const HOURS = 'Lunes a Viernes 8:00 AM – 6:00 PM';

export const ADDRESS_LINES = [
  'Cra. 5 # 32-33, Barrio El Porvenir',
  'Cali, Valle del Cauca, Colombia',
] as const;
export const ADDRESS_SHORT = 'Cra. 5 # 32-33, Barrio El Porvenir, Cali';
export const ADDRESS_LANDMARK = 'Cerca a la Galería';
export const MAP_QUERY = 'Cra. 5 # 32-33, Barrio El Porvenir, Cali, Valle del Cauca, Colombia';
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hola, quiero cotizar perfiles de aluminio y vidrio. ¿Me pueden ayudar?';

/** Link de WhatsApp con mensaje precargado. */
export function whatsAppLink(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
