/**
 * Textos legales base (ES/EN). Plantillas profesionales adaptadas a la normativa
 * española (LSSI-CE, RGPD/LOPDGDD). Los campos entre [CORCHETES] deben completarse
 * con los datos registrales reales de la empresa antes de publicar.
 */
import type { Locale } from '../config/site';
import { SITE } from '../config/site';

export type LegalKey = 'legal' | 'privacy' | 'cookies' | 'accessibility';

export interface LegalSection {
  h: string;
  body: string[];
}
export interface LegalDoc {
  title: string;
  updated: string;
  sections: LegalSection[];
}

const UPDATED = { es: 'Última actualización: julio de 2026', en: 'Last updated: July 2026' };

export const LEGAL: Record<LegalKey, Record<Locale, LegalDoc>> = {
  legal: {
    es: {
      title: 'Aviso legal',
      updated: UPDATED.es,
      sections: [
        {
          h: '1. Datos identificativos',
          body: [
            `En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de que este sitio web es titularidad de ${SITE.name} (en adelante, «el Titular»).`,
            'Razón social: [RAZÓN SOCIAL] · NIF/CIF: [CIF] · Domicilio: [DIRECCIÓN COMPLETA], ' +
              `${SITE.city}, ${SITE.country}. Correo electrónico: ${SITE.email}. Teléfono: ${SITE.phone}.`,
          ],
        },
        {
          h: '2. Objeto',
          body: [
            'El presente aviso legal regula el uso del sitio web, cuyo objeto es informar sobre los productos y servicios de importación y distribución de carne del Titular y facilitar el contacto comercial.',
          ],
        },
        {
          h: '3. Condiciones de uso',
          body: [
            'El acceso y uso de este sitio atribuye la condición de usuario, que acepta las condiciones aquí reflejadas. El usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas.',
          ],
        },
        {
          h: '4. Propiedad intelectual e industrial',
          body: [
            'Todos los contenidos del sitio (textos, fotografías, logotipos, ilustraciones y demás elementos) son titularidad del Titular o de terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial. Queda prohibida su reproducción sin autorización expresa.',
          ],
        },
        {
          h: '5. Exención de responsabilidad',
          body: [
            'El Titular no se hace responsable de los daños que pudieran derivarse del uso de la información contenida en el sitio, ni de interrupciones o errores técnicos. La disponibilidad de los productos está sujeta a existencias e importación.',
          ],
        },
        {
          h: '6. Legislación aplicable',
          body: ['Este aviso legal se rige por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan conforme a derecho.'],
        },
      ],
    },
    en: {
      title: 'Legal notice',
      updated: UPDATED.en,
      sections: [
        {
          h: '1. Identification details',
          body: [
            `In compliance with Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), this website is owned by ${SITE.name} (the “Owner”).`,
            `Company name: [LEGAL NAME] · Tax ID: [CIF] · Address: [FULL ADDRESS], ${SITE.city}, ${SITE.country}. Email: ${SITE.email}. Phone: ${SITE.phone}.`,
          ],
        },
        { h: '2. Purpose', body: ['This legal notice governs the use of the website, whose purpose is to provide information about the Owner’s meat import and distribution products and services and to facilitate commercial contact.'] },
        { h: '3. Conditions of use', body: ['Accessing and using this site grants the condition of user, who accepts the conditions set out here and undertakes to make appropriate use of the content and not to use it for unlawful activities.'] },
        { h: '4. Intellectual and industrial property', body: ['All site content (text, photographs, logos, illustrations and other elements) is owned by the Owner or by third parties who have authorised its use, and is protected by intellectual and industrial property law. Reproduction without express authorisation is prohibited.'] },
        { h: '5. Disclaimer', body: ['The Owner is not liable for any damage arising from the use of the information on the site, nor for interruptions or technical errors. Product availability is subject to stock and import.'] },
        { h: '6. Applicable law', body: ['This legal notice is governed by Spanish law. Any dispute shall be subject to the competent courts and tribunals as provided by law.'] },
      ],
    },
  },

  privacy: {
    es: {
      title: 'Política de privacidad',
      updated: UPDATED.es,
      sections: [
        { h: '1. Responsable del tratamiento', body: [`Responsable: ${SITE.name} · NIF/CIF: [CIF] · Domicilio: [DIRECCIÓN], ${SITE.city}. Contacto: ${SITE.email}.`] },
        { h: '2. Datos que recabamos', body: ['A través del formulario de contacto recabamos el nombre, el correo electrónico, el teléfono y el mensaje que nos facilites voluntariamente.'] },
        { h: '3. Finalidad y legitimación', body: ['Tratamos tus datos para atender tus consultas y solicitudes de presupuesto. La base legal es tu consentimiento, otorgado al enviar el formulario, y el interés en dar respuesta a tu solicitud.'] },
        { h: '4. Conservación', body: ['Conservamos los datos durante el tiempo necesario para gestionar tu solicitud y, posteriormente, durante los plazos legalmente exigibles.'] },
        { h: '5. Destinatarios', body: ['No cedemos tus datos a terceros salvo obligación legal. El envío del formulario se gestiona a través del proveedor Web3Forms, que actúa como encargado del tratamiento. Los datos pueden gestionarse mediante proveedores de correo electrónico del Titular.'] },
        { h: '6. Tus derechos', body: ['Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ' + SITE.email + '. Asimismo, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).'] },
      ],
    },
    en: {
      title: 'Privacy policy',
      updated: UPDATED.en,
      sections: [
        { h: '1. Data controller', body: [`Controller: ${SITE.name} · Tax ID: [CIF] · Address: [ADDRESS], ${SITE.city}. Contact: ${SITE.email}.`] },
        { h: '2. Data we collect', body: ['Through the contact form we collect the name, email, phone number and message you voluntarily provide.'] },
        { h: '3. Purpose and legal basis', body: ['We process your data to handle your enquiries and quote requests. The legal basis is your consent, given when submitting the form, and our interest in responding to your request.'] },
        { h: '4. Retention', body: ['We keep the data for as long as necessary to manage your request and, thereafter, for the legally required periods.'] },
        { h: '5. Recipients', body: ['We do not share your data with third parties except by legal obligation. Form submissions are handled via the Web3Forms provider, acting as data processor. Data may be managed through the Owner’s email providers.'] },
        { h: '6. Your rights', body: ['You may exercise your rights of access, rectification, erasure, objection, restriction and portability by writing to ' + SITE.email + '. You may also lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).'] },
      ],
    },
  },

  cookies: {
    es: {
      title: 'Política de cookies',
      updated: UPDATED.es,
      sections: [
        { h: '1. Qué son las cookies', body: ['Las cookies son pequeños archivos que un sitio web almacena en tu dispositivo para recordar información sobre tu visita.'] },
        { h: '2. Cookies que utilizamos', body: ['Este sitio utiliza almacenamiento técnico propio para recordar tu preferencia sobre el aviso de cookies. Cargamos fuentes tipográficas de Google Fonts, que puede registrar la solicitud de tu navegador. No utilizamos cookies publicitarias ni de seguimiento sin tu consentimiento.'] },
        { h: '3. Gestión de cookies', body: ['Puedes aceptar o rechazar las cookies mediante el aviso mostrado al acceder, y configurar o eliminar las cookies desde los ajustes de tu navegador en cualquier momento.'] },
      ],
    },
    en: {
      title: 'Cookie policy',
      updated: UPDATED.en,
      sections: [
        { h: '1. What cookies are', body: ['Cookies are small files that a website stores on your device to remember information about your visit.'] },
        { h: '2. Cookies we use', body: ['This site uses our own technical storage to remember your preference regarding the cookie notice. We load web fonts from Google Fonts, which may log your browser’s request. We do not use advertising or tracking cookies without your consent.'] },
        { h: '3. Managing cookies', body: ['You can accept or reject cookies via the notice shown on entry, and configure or delete cookies from your browser settings at any time.'] },
      ],
    },
  },

  accessibility: {
    es: {
      title: 'Accesibilidad',
      updated: UPDATED.es,
      sections: [
        { h: 'Nuestro compromiso', body: ['Trabajamos para que este sitio sea accesible para el mayor número de personas posible, siguiendo las pautas de accesibilidad para el contenido web (WCAG 2.1) en su nivel AA como referencia.'] },
        { h: 'Medidas aplicadas', body: ['Uso de HTML semántico, contraste de color cuidado, textos alternativos en las imágenes, navegación por teclado y foco visible.'] },
        { h: 'Contacto', body: [`Si encuentras alguna barrera de accesibilidad, escríbenos a ${SITE.email} y trabajaremos para resolverlo.`] },
      ],
    },
    en: {
      title: 'Accessibility',
      updated: UPDATED.en,
      sections: [
        { h: 'Our commitment', body: ['We work to make this site accessible to as many people as possible, following the Web Content Accessibility Guidelines (WCAG 2.1) at level AA as a reference.'] },
        { h: 'Measures applied', body: ['Semantic HTML, careful colour contrast, alternative text on images, keyboard navigation and visible focus.'] },
        { h: 'Contact', body: [`If you find any accessibility barrier, write to us at ${SITE.email} and we will work to resolve it.`] },
      ],
    },
  },
};
