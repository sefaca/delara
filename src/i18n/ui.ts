/**
 * Sistema i18n del sitio: idiomas, mapa de rutas localizadas (para navegación y
 * hreflang) y diccionarios ES/EN con todos los textos de la interfaz.
 */
import type { Locale } from '../config/site';

export const LOCALES: Locale[] = ['es', 'en'];
export const DEFAULT_LOCALE: Locale = 'es';

export const LANGUAGES: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
};

/** Claves de página con su slug en cada idioma. Fuente única para nav + hreflang. */
export type RouteKey =
  | 'home'
  | 'about'
  | 'products'
  | 'contact'
  | 'legal'
  | 'privacy'
  | 'cookies'
  | 'accessibility';

export const ROUTES: Record<RouteKey, Record<Locale, string>> = {
  home: { es: '/', en: '/en/' },
  about: { es: '/nosotros/', en: '/en/about/' },
  products: { es: '/productos/', en: '/en/products/' },
  contact: { es: '/contacto/', en: '/en/contact/' },
  legal: { es: '/aviso-legal/', en: '/en/legal-notice/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' },
  cookies: { es: '/cookies/', en: '/en/cookies/' },
  accessibility: { es: '/accesibilidad/', en: '/en/accessibility/' },
};

/** Devuelve el path localizado de una página. */
export function route(key: RouteKey, lang: Locale): string {
  return ROUTES[key][lang];
}

/** Dado un path actual, devuelve el path equivalente en el otro idioma (para hreflang/selector). */
export function alternatePath(currentPath: string, from: Locale, to: Locale): string {
  const normalized = currentPath.endsWith('/') ? currentPath : currentPath + '/';
  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (ROUTES[key][from] === normalized) return ROUTES[key][to];
  }
  return to === 'es' ? '/' : '/en/';
}

export const ui = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Nosotros',
      products: 'Productos',
      contact: 'Contacto',
      cta: 'Pedir presupuesto',
    },
    hero: {
      eyebrow: 'Distribuidora de carne argentina · Sevilla',
      title: 'Auténtico sabor argentino,',
      titleAccent: 'calidad sin límites.',
      subtitle:
        'Importación y distribución de carne argentina premium para restaurantes, caterings y particulares en Sevilla. Cortes seleccionados con entrega en menos de 24 horas.',
      ctaPrimary: 'Ver productos',
      ctaSecondary: 'Pedir presupuesto',
    },
    values: {
      title: 'Por qué elegir Delara',
      items: [
        { title: 'Autenticidad', text: 'Cortes tradicionales argentinos —entraña, novillo, chorizo y morcilla criolla— que preservan la esencia de su gastronomía.' },
        { title: 'Calidad', text: 'Selección meticulosa de carnes argentinas y europeas para garantizar sabor, terneza y jugosidad incomparables.' },
        { title: 'Confianza', text: 'Referente en la distribución cárnica de Sevilla, con un servicio personalizado y entregas fiables.' },
      ],
    },
    delivery: {
      title: 'Entrega en menos de 24 horas',
      text: 'Llegamos a Sevilla y alrededores con la regularidad y fiabilidad que tu negocio necesita, adaptándonos a las cantidades y exigencias de cada cliente.',
      badge: 'Sevilla y alrededores',
    },
    horeca: {
      eyebrow: 'Al servicio del restaurante',
      title: 'Tu proveedor de carne para el canal HORECA',
      text: 'Suministramos directamente a restaurantes, parrillas y caterings con producto constante y adaptado a las condiciones, necesidades y cantidades de cada comprador. Trato directo y presupuesto a medida.',
      bullets: [
        'Carne argentina de importación y vacuno europeo seleccionado',
        'Entregas regulares en menos de 24 h en Sevilla',
        'Cortes a medida según las necesidades de tu carta',
        'Trato directo y presupuesto personalizado',
      ],
      cta: 'Solicitar presupuesto',
    },
    categoriesHome: {
      title: 'Nuestra selección',
      subtitle: 'De la parrilla argentina a la mesa del restaurante.',
      cta: 'Ver todos los productos',
    },
    about: {
      eyebrow: 'Nosotros',
      title: 'Llevamos la mejor carne argentina a Sevilla',
      lead:
        'Delara Distribuciones es una empresa especializada en la importación y distribución de productos cárnicos argentinos, con la más alta calidad, dirigida a restaurantes, caterings y particulares en Sevilla y alrededores.',
      body: [
        'Seleccionamos cuidadosamente carnes argentinas y europeas para garantizar sabor, terneza y jugosidad en cada corte. Nuestra carta va desde el novillo argentino y la entraña Angus hasta los elaborados más tradicionales como el chorizo y la morcilla criolla.',
        'Nuestros productos son nuestra mejor carta de presentación. Trabajamos con un servicio personalizado y una fiabilidad constante que nos ha convertido en un referente de la distribución cárnica sevillana.',
      ],
      pillarsTitle: 'Nuestros valores',
    },
    products: {
      eyebrow: 'Productos',
      title: 'Cortes y elaborados',
      lead:
        'Carne argentina de importación, vacuno europeo seleccionado y elaborados tradicionales. Conoce cada corte, su origen y cómo sacarle el máximo partido.',
      originLabel: 'Origen',
      cookingLabel: 'Cocción',
      quoteCta: 'Pedir este producto',
      note: 'Disponibilidad sujeta a temporada e importación. Consúltanos cantidades y formatos.',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Hablemos de tu pedido',
      lead:
        '¿Tienes dudas, necesitas información o quieres hacer un pedido? Escríbenos y te respondemos lo antes posible.',
      formTitle: 'Solicita tu presupuesto',
      whatsappTitle: '¿Prefieres WhatsApp?',
      whatsappText: 'Escríbenos directamente y te atendemos al momento.',
      whatsappCta: 'Abrir WhatsApp',
      fields: {
        name: 'Nombre',
        email: 'Correo electrónico',
        phone: 'Teléfono',
        message: 'Mensaje',
        submit: 'Enviar mensaje',
        privacy: 'He leído y acepto la',
        privacyLink: 'política de privacidad',
        success: '¡Gracias! Hemos recibido tu mensaje y te responderemos pronto.',
        error: 'No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.',
        sending: 'Enviando…',
      },
    },
    footer: {
      tagline: 'Importación y distribución de carne argentina premium en Sevilla.',
      nav: 'Navegación',
      legal: 'Legal',
      contact: 'Contacto',
      follow: 'Síguenos',
      rights: 'Todos los derechos reservados.',
      funding:
        'Financiado por la Unión Europea — NextGenerationEU. Plan de Recuperación, Transformación y Resiliencia.',
    },
    cookies: {
      text: 'Usamos cookies propias y de terceros para mejorar tu experiencia. Puedes aceptarlas o consultar nuestra política.',
      accept: 'Aceptar',
      reject: 'Rechazar',
      more: 'Más información',
    },
    langSwitch: 'English',
  },

  en: {
    nav: {
      home: 'Home',
      about: 'About',
      products: 'Products',
      contact: 'Contact',
      cta: 'Request a quote',
    },
    hero: {
      eyebrow: 'Argentine beef distributor · Seville',
      title: 'Authentic Argentine flavour,',
      titleAccent: 'quality without limits.',
      subtitle:
        'Import and distribution of premium Argentine beef for restaurants, caterers and private clients in Seville. Selected cuts delivered in under 24 hours.',
      ctaPrimary: 'View products',
      ctaSecondary: 'Request a quote',
    },
    values: {
      title: 'Why choose Delara',
      items: [
        { title: 'Authenticity', text: 'Traditional Argentine cuts —skirt steak, steer, chorizo and creole blood sausage— that preserve the essence of its cuisine.' },
        { title: 'Quality', text: 'Meticulous selection of Argentine and European meat to guarantee incomparable flavour, tenderness and juiciness.' },
        { title: 'Trust', text: 'A benchmark in Seville’s meat distribution, with personalised service and reliable deliveries.' },
      ],
    },
    delivery: {
      title: 'Delivered in under 24 hours',
      text: 'We reach Seville and its surroundings with the regularity and reliability your business needs, adapting to the quantities and requirements of each client.',
      badge: 'Seville & surroundings',
    },
    horeca: {
      eyebrow: 'At the restaurant’s service',
      title: 'Your meat supplier for the HORECA channel',
      text: 'We supply restaurants, grills and caterers directly with a constant product, adapted to the conditions, needs and quantities of each buyer. Direct contact and tailored quotes.',
      bullets: [
        'Imported Argentine beef and selected European cattle',
        'Regular deliveries in under 24h across Seville',
        'Cuts tailored to your menu’s needs',
        'Direct contact and personalised quote',
      ],
      cta: 'Request a quote',
    },
    categoriesHome: {
      title: 'Our selection',
      subtitle: 'From the Argentine grill to the restaurant table.',
      cta: 'View all products',
    },
    about: {
      eyebrow: 'About us',
      title: 'Bringing the best Argentine beef to Seville',
      lead:
        'Delara Distribuciones specialises in the import and distribution of the highest-quality Argentine meat products, serving restaurants, caterers and private clients in Seville and its surroundings.',
      body: [
        'We carefully select Argentine and European meats to guarantee flavour, tenderness and juiciness in every cut. Our range spans from Argentine steer and Angus skirt steak to the most traditional prepared foods such as creole chorizo and blood sausage.',
        'Our products are our best calling card. We work with personalised service and constant reliability that has made us a benchmark in Seville’s meat distribution.',
      ],
      pillarsTitle: 'Our values',
    },
    products: {
      eyebrow: 'Products',
      title: 'Cuts & prepared foods',
      lead:
        'Imported Argentine beef, selected European cattle and traditional prepared foods. Get to know every cut, its origin and how to make the most of it.',
      originLabel: 'Origin',
      cookingLabel: 'Cooking',
      quoteCta: 'Order this product',
      note: 'Availability subject to season and import. Ask us about quantities and formats.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk about your order',
      lead:
        'Questions, need information or want to place an order? Write to us and we’ll get back to you as soon as possible.',
      formTitle: 'Request your quote',
      whatsappTitle: 'Prefer WhatsApp?',
      whatsappText: 'Message us directly and we’ll assist you right away.',
      whatsappCta: 'Open WhatsApp',
      fields: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        message: 'Message',
        submit: 'Send message',
        privacy: 'I have read and accept the',
        privacyLink: 'privacy policy',
        success: 'Thank you! We’ve received your message and will reply soon.',
        error: 'The message could not be sent. Please try again or reach us on WhatsApp.',
        sending: 'Sending…',
      },
    },
    footer: {
      tagline: 'Import and distribution of premium Argentine beef in Seville.',
      nav: 'Navigation',
      legal: 'Legal',
      contact: 'Contact',
      follow: 'Follow us',
      rights: 'All rights reserved.',
      funding:
        'Funded by the European Union — NextGenerationEU. Recovery, Transformation and Resilience Plan.',
    },
    cookies: {
      text: 'We use our own and third-party cookies to improve your experience. You can accept them or read our policy.',
      accept: 'Accept',
      reject: 'Reject',
      more: 'Learn more',
    },
    langSwitch: 'Español',
  },
} as const;

export type UI = (typeof ui)['es'];

export function useTranslations(lang: Locale): UI {
  return ui[lang] as UI;
}
