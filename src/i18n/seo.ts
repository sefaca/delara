/** Metadatos SEO (title + description) por página e idioma. */
import type { Locale } from '../config/site';
import type { RouteKey } from './ui';

type Meta = { title: string; description: string };

export const SEO: Record<RouteKey, Record<Locale, Meta>> = {
  home: {
    es: {
      title: 'Delara Distribuciones | Carne argentina de importación en Sevilla',
      description:
        'Importación y distribución de carne argentina premium en Sevilla para restaurantes, caterings y particulares. Cortes seleccionados con entrega en menos de 24 h.',
    },
    en: {
      title: 'Delara Distribuciones | Imported Argentine beef in Seville',
      description:
        'Import and distribution of premium Argentine beef in Seville for restaurants, caterers and private clients. Selected cuts delivered in under 24h.',
    },
  },
  about: {
    es: {
      title: 'Nosotros',
      description:
        'Delara Distribuciones, distribuidor de carne argentina en Sevilla. Autenticidad, calidad y confianza al servicio de restaurantes, caterings y particulares.',
    },
    en: {
      title: 'About us',
      description:
        'Delara Distribuciones, Argentine beef distributor in Seville. Authenticity, quality and trust serving restaurants, caterers and private clients.',
    },
  },
  products: {
    es: {
      title: 'Productos: cortes y elaborados',
      description:
        'Carne argentina de importación (novillo, entraña, chorizo y morcilla criolla), vacuno europeo seleccionado, tomahawk, T-bone, empanadas y vinos mendocinos.',
    },
    en: {
      title: 'Products: cuts & prepared foods',
      description:
        'Imported Argentine beef (steer, skirt steak, creole chorizo and blood sausage), selected European beef, tomahawk, T-bone, empanadas and Mendoza wines.',
    },
  },
  contact: {
    es: {
      title: 'Contacto y presupuesto',
      description:
        'Contacta con Delara Distribuciones en Sevilla. Solicita presupuesto de carne argentina para tu restaurante o negocio. Teléfono, WhatsApp y formulario.',
    },
    en: {
      title: 'Contact & quote',
      description:
        'Contact Delara Distribuciones in Seville. Request a quote for Argentine beef for your restaurant or business. Phone, WhatsApp and form.',
    },
  },
  legal: {
    es: { title: 'Aviso legal', description: 'Aviso legal de Delara Distribuciones.' },
    en: { title: 'Legal notice', description: 'Legal notice of Delara Distribuciones.' },
  },
  privacy: {
    es: { title: 'Política de privacidad', description: 'Política de privacidad de Delara Distribuciones.' },
    en: { title: 'Privacy policy', description: 'Privacy policy of Delara Distribuciones.' },
  },
  cookies: {
    es: { title: 'Política de cookies', description: 'Política de cookies de Delara Distribuciones.' },
    en: { title: 'Cookie policy', description: 'Cookie policy of Delara Distribuciones.' },
  },
  accessibility: {
    es: { title: 'Accesibilidad', description: 'Declaración de accesibilidad de Delara Distribuciones.' },
    en: { title: 'Accessibility', description: 'Accessibility statement of Delara Distribuciones.' },
  },
};
