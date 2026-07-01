/**
 * Configuración central del sitio (datos de negocio reutilizados en SEO, JSON-LD,
 * header, footer y formularios). Editar aquí propaga el cambio a toda la web.
 */
export const SITE = {
  name: 'Delara Distribuciones',
  shortName: 'Delara',
  // Origen del sitio (sin base). Para producción: 'https://delara-distribuciones.com'.
  domain: 'https://sefaca.github.io',
  tagline: {
    es: 'Auténtico sabor argentino, calidad sin límites.',
    en: 'Authentic Argentine flavour, quality without limits.',
  },
  // Ubicación: la web actual sólo indica ciudad/zona. Actualizar con dirección real cuando se disponga.
  city: 'Sevilla',
  region: 'Andalucía',
  country: 'España',
  countryCode: 'ES',
  serviceArea: {
    es: 'Sevilla y alrededores',
    en: 'Seville and surrounding areas',
  },
  phone: '+34 653 868 474',
  phoneRaw: '+34653868474',
  whatsapp: '34653868474',
  email: 'delarasdistribuciones@hotmail.com',
  social: {
    facebook: 'https://www.facebook.com/delara.carnes',
    instagram: 'https://www.instagram.com/delaradistribuciones/',
  },
  // Clave pública de Web3Forms para el formulario de contacto (rellenar en .env → PUBLIC_WEB3FORMS_KEY).
  // Alta gratuita en https://web3forms.com con el email de destino de Delara.
  web3formsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '',
} as const;

export type Locale = 'es' | 'en';
