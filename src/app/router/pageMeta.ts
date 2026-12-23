/** Meta tags por ruta (SEO on-page) — única fuente de títulos y descriptions. */

import { SITE_NAME, SITE_URL } from '../../core/config/site';

export { SITE_NAME, SITE_URL };

export interface PageMeta {
  readonly title: string;
  readonly description: string;
  readonly indexable: boolean;
}

const HOME: PageMeta = {
  title: 'Central de Aluminios del Valle | Perfiles de aluminio y vidrio en Cali',
  description:
    'Importadores directos de perfiles de aluminio, accesorios y vidrio con stock local en Cali (El Porvenir). Precios de fábrica para talleres de aluminiería, constructoras y distribuidores. Cotiza por WhatsApp.',
  indexable: true,
};

export const DEFAULT_PAGE_META: PageMeta = {
  title: 'Página no encontrada',
  description: 'La página que buscas no existe o fue movida. Regresa al inicio para continuar.',
  indexable: false,
};

const SUBPAGES: Record<string, PageMeta> = {
  '/products': {
    title: `Sistemas y productos de aluminio y vidrio | ${SITE_NAME}`,
    description:
      'Sistemas de perfiles 5020, 744, 8025, 7038 y 4215, tubulares T, canales U, línea ALN, mosquiteros, accesorios y vidrio. Cotización por WhatsApp en Cali.',
    indexable: true,
  },
  '/inventory': {
    title: `Inventario de perfiles de aluminio y accesorios | ${SITE_NAME}`,
    description:
      'Consulta existencias por referencia de perfiles de aluminio, accesorios y vidrio (corte 2025). Filtra por sistema y arma tu cotización por WhatsApp en Cali.',
    indexable: true,
  },
  '/about': {
    title: `Nosotros | ${SITE_NAME}`,
    description:
      'Más de 20 años importando y distribuyendo perfiles de aluminio y vidrio en Cali, Valle del Cauca. Conoce nuestra historia y enfoque B2B.',
    indexable: true,
  },
  '/portfolio': {
    title: `Aplicaciones de aluminio y vidrio | ${SITE_NAME}`,
    description:
      'Ventanería residencial, divisiones de oficina, cerramientos, mosquiteros y aplicaciones especiales con perfiles de aluminio y vidrio. Cali, Valle del Cauca.',
    indexable: true,
  },
  '/blog': {
    title: `Guías técnicas de aluminio y vidrio | ${SITE_NAME}`,
    description:
      'Guías prácticas sobre sistemas de perfiles de aluminio (5020, 744, 8025), vidrio templado y laminado, y cálculo de materiales para talleres y obras.',
    indexable: true,
  },
  '/contact': {
    title: `Contacto y cotizaciones | ${SITE_NAME}`,
    description:
      'Cotiza perfiles de aluminio, accesorios y vidrio por WhatsApp o formulario. Cra. 5 # 32-33, Barrio El Porvenir, Cali (cerca a la Galería) — +57 301 3318155, Lunes a Viernes 8:00 AM – 6:00 PM.',
    indexable: true,
  },
  '/privacy': {
    title: `Aviso de Privacidad | ${SITE_NAME}`,
    description:
      'Cómo tratamos tus datos personales conforme a la Ley 1581 de 2012 (Colombia): finalidades, derechos ARCO y datos de contacto.',
    indexable: true,
  },
  '/perfiles-aluminio-cali': {
    title: `Perfiles de aluminio en Cali | ${SITE_NAME}`,
    description:
      'Compra perfiles de aluminio en Cali: sistemas 5020, 744, 8025, 7038 y 4215, tubulares, canales, línea ALN y accesorios con stock local y precios por volumen.',
    indexable: true,
  },
  '/aluminio-el-porvenir-cali': {
    title: `Distribuidor de aluminio y vidrio en El Porvenir, Cali | ${SITE_NAME}`,
    description:
      'Bodega de perfiles de aluminio, accesorios y vidrio en el barrio El Porvenir, Cali, cerca a la Galería. Visítanos o cotiza por WhatsApp.',
    indexable: true,
  },
};

export function metaFor(pathname: string): PageMeta {
  if (pathname === '/') return HOME;
  return SUBPAGES[pathname] ?? DEFAULT_PAGE_META;
}

/** Rutas de detalle cuyo título/meta describe el componente (blog/portafolio). */
export function isDetailPath(pathname: string): boolean {
  return /^\/(blog|portfolio)\/\d+$/.test(pathname);
}
