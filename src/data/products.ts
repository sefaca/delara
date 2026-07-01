/**
 * Catálogo de productos — FIEL al contenido de la web actual (página "Servicios").
 * No se inventan productos. Los textos educativos describen el corte, su origen y la
 * cocción recomendada para "enseñar al cliente" (objetivo del proyecto).
 *
 * `image` es opcional: sólo unas pocas piezas tienen foto real descargada de la web
 * actual; el resto se renderiza con una tarjeta tipográfica coherente.
 */
import type { ImageMetadata } from 'astro';
import type { Locale } from '../config/site';

import lomoAltoSteak from '../assets/products/lomo-alto-steak.png';
import corteEntrana from '../assets/products/corte-entrana-sello.png';
// Fotos de stock (Pexels · licencia libre uso comercial). Sustituibles por fotos reales.
import imgSteakA from '../assets/products/stock/steak-a.jpg';
import imgSteakB from '../assets/products/stock/steak-b.jpg';
import imgSteakC from '../assets/products/stock/steak-c.jpg';
import imgSteakD from '../assets/products/stock/steak-d.jpg';
import imgSteakE from '../assets/products/stock/steak-e.jpg';
import imgFillet from '../assets/products/stock/fillet-a.jpg';
import imgPicanhaA from '../assets/products/stock/picanha-a.jpg';
import imgPicanhaB from '../assets/products/stock/picanha-b.jpg';
import imgChorizo from '../assets/products/stock/chorizo-a.jpg';
import imgMorcilla from '../assets/products/stock/morcilla-a.jpg';
import imgTboneA from '../assets/products/stock/tbone-a.jpg';
import imgTboneB from '../assets/products/stock/tbone-b.jpg';
import imgTomahawk from '../assets/products/stock/tomahawk.jpg';
import imgMince from '../assets/products/stock/mince.jpg';
import imgPatty from '../assets/products/stock/patty.jpg';
import imgLamb from '../assets/products/stock/lamb-b.jpg';
import imgEmpanadas from '../assets/products/stock/empanadas-a.jpg';
import imgCorn from '../assets/products/stock/corn.jpg';
import imgWine from '../assets/products/stock/wine-a.jpg';

export type CategoryId = 'argentina' | 'europa' | 'elaborados';

export interface Category {
  id: CategoryId;
  name: Record<Locale, string>;
  tagline: Record<Locale, string>;
}

export interface Product {
  slug: string;
  category: CategoryId;
  name: Record<Locale, string>;
  origin?: Record<Locale, string>;
  description: Record<Locale, string>;
  cooking?: Record<Locale, string>;
  image?: ImageMetadata;
  featured?: boolean;
}

export const CATEGORIES: Category[] = [
  {
    id: 'argentina',
    name: { es: 'Carne argentina', en: 'Argentine beef' },
    tagline: {
      es: 'Novillo argentino de importación: sabor intenso, terneza y jugosidad.',
      en: 'Imported Argentine steer: intense flavour, tenderness and juiciness.',
    },
  },
  {
    id: 'europa',
    name: { es: 'Carne europea', en: 'European meat' },
    tagline: {
      es: 'Buey y vacuno seleccionado de Europa, Australia y cordero recental.',
      en: 'Selected European and Australian beef, plus milk-fed lamb.',
    },
  },
  {
    id: 'elaborados',
    name: { es: 'Elaborados y vinos', en: 'Prepared foods & wines' },
    tagline: {
      es: 'Empanadas, humita y vinos mendocinos para completar la mesa.',
      en: 'Empanadas, humita and Mendoza wines to complete the table.',
    },
  },
];

export const PRODUCTS: Product[] = [
  // ── Carne argentina ─────────────────────────────────────────────
  {
    slug: 'lomo-alto-novillo',
    category: 'argentina',
    featured: true,
    name: { es: 'Lomo alto de novillo argentino', en: 'Argentine steer ribeye (Lomo Alto)' },
    origin: { es: 'Argentina', en: 'Argentina' },
    description: {
      es: 'Corte del lomo alto con un marmoleado que aporta jugosidad y un sabor profundo. Una de las piezas estrella del novillo argentino.',
      en: 'A ribeye cut with generous marbling that brings juiciness and deep flavour. One of the star pieces of the Argentine steer.',
    },
    cooking: { es: 'Ideal a la parrilla o plancha, punto jugoso.', en: 'Best grilled or seared, cooked medium.' },
    image: lomoAltoSteak,
  },
  {
    slug: 'lomo-bajo-novillo',
    category: 'argentina',
    image: imgSteakD,
    name: { es: 'Lomo bajo de novillo argentino', en: 'Argentine steer sirloin (Lomo Bajo)' },
    origin: { es: 'Argentina', en: 'Argentina' },
    description: {
      es: 'Pieza magra y tierna del lomo bajo, con la textura fina característica del novillo argentino.',
      en: 'Lean, tender striploin cut with the fine texture typical of the Argentine steer.',
    },
    cooking: { es: 'Parrilla o plancha, sellado a fuego fuerte.', en: 'Grill or pan-sear over high heat.' },
  },
  {
    slug: 'solomillo-argentino',
    category: 'argentina',
    image: imgSteakC,
    name: { es: 'Solomillo argentino', en: 'Argentine tenderloin' },
    origin: { es: 'Argentina', en: 'Argentina' },
    description: {
      es: 'El corte más tierno del animal, magro y delicado. Perfecto para las elaboraciones más exigentes.',
      en: 'The most tender cut of the animal — lean and delicate. Perfect for the most demanding dishes.',
    },
    cooking: { es: 'Plancha o horno, punto jugoso.', en: 'Pan or oven, cooked medium-rare.' },
  },
  {
    slug: 'cuadril-argentino',
    category: 'argentina',
    image: imgSteakB,
    name: { es: 'Cuadril argentino', en: 'Argentine rump (Cuadril)' },
    origin: { es: 'Argentina', en: 'Argentina' },
    description: {
      es: 'Corte de la cadera, magro y sabroso, muy versátil tanto para parrilla como para filetear.',
      en: 'A lean, flavourful cut from the hip, very versatile for grilling or slicing into steaks.',
    },
    cooking: { es: 'Parrilla, plancha o al horno.', en: 'Grill, pan or oven.' },
  },
  {
    slug: 'colita-de-cuadril',
    category: 'argentina',
    image: imgPicanhaA,
    name: { es: 'Colita de cuadril argentina', en: 'Argentine tri-tip (Colita de Cuadril)' },
    origin: { es: 'Argentina', en: 'Argentina' },
    description: {
      es: 'La punta triangular del cuadril, jugosa y con un sabor característico muy apreciado en la parrilla argentina.',
      en: 'The triangular tip of the rump — juicy, with a distinctive flavour highly prized on the Argentine grill.',
    },
    cooking: { es: 'A la parrilla, pieza entera o en tiras.', en: 'Grilled whole or in strips.' },
  },
  {
    slug: 'chorizo-criollo',
    category: 'argentina',
    image: imgChorizo,
    name: { es: 'Chorizo criollo', en: 'Creole chorizo (Chorizo Criollo)' },
    origin: { es: 'Argentina', en: 'Argentina' },
    description: {
      es: 'Embutido fresco tradicional argentino, jugoso y especiado, imprescindible en cualquier asado.',
      en: 'Traditional fresh Argentine sausage — juicy and seasoned, a must in any asado.',
    },
    cooking: { es: 'A la parrilla, base del clásico choripán.', en: 'Grilled — the base of the classic choripán.' },
  },
  {
    slug: 'morcilla-criolla',
    category: 'argentina',
    image: imgMorcilla,
    name: { es: 'Morcilla criolla', en: 'Creole blood sausage (Morcilla Criolla)' },
    origin: { es: 'Argentina', en: 'Argentina' },
    description: {
      es: 'Morcilla de estilo argentino, suave y cremosa, otro de los grandes clásicos del asado.',
      en: 'Argentine-style blood sausage — soft and creamy, another great classic of the asado.',
    },
    cooking: { es: 'A la parrilla hasta dorar.', en: 'Grilled until crisp.' },
  },

  // ── Carne europea ───────────────────────────────────────────────
  {
    slug: 'lomo-bajo-buey',
    category: 'europa',
    image: imgSteakE,
    name: { es: 'Lomo bajo de buey', en: 'Ox striploin (Lomo Bajo)' },
    origin: { es: 'Alemania, Holanda', en: 'Germany, Netherlands' },
    description: {
      es: 'Lomo bajo de buey europeo, con la infiltración de grasa y el sabor intenso que caracteriza a estas piezas maduradas.',
      en: 'European ox striploin, with the fat marbling and intense flavour typical of these matured pieces.',
    },
  },
  {
    slug: 'lomo-alto-buey',
    category: 'europa',
    image: imgSteakA,
    name: { es: 'Lomo alto de buey', en: 'Ox ribeye (Lomo Alto)' },
    origin: { es: 'Alemania, Holanda', en: 'Germany, Netherlands' },
    description: {
      es: 'Lomo alto de buey con marmoleado abundante, jugoso y de sabor potente.',
      en: 'Ox ribeye with abundant marbling — juicy and powerfully flavoured.',
    },
  },
  {
    slug: 'solomillo-buey',
    category: 'europa',
    image: imgFillet,
    name: { es: 'Solomillo de buey', en: 'Ox tenderloin' },
    origin: { es: 'Holanda, Francia, Polonia', en: 'Netherlands, France, Poland' },
    description: {
      es: 'El corte más tierno del buey europeo, magro y de textura sedosa.',
      en: 'The most tender cut of European ox — lean and silky in texture.',
    },
  },
  {
    slug: 'entrana-alemana',
    category: 'europa',
    featured: true,
    name: { es: 'Entraña alemana', en: 'German skirt steak (Entraña)' },
    origin: { es: 'Alemania', en: 'Germany' },
    description: {
      es: 'La entraña es un corte de la falda, fibroso y muy sabroso, favorito de los amantes de la parrilla.',
      en: 'The skirt steak is a fibrous, deeply flavoursome cut from the flank — a grill-lover favourite.',
    },
    cooking: { es: 'Parrilla a fuego fuerte, punto jugoso.', en: 'Grill over high heat, cooked medium.' },
    image: corteEntrana,
  },
  {
    slug: 'redondo-angus',
    category: 'europa',
    image: imgPicanhaB,
    name: { es: 'Redondo Angus', en: 'Angus eye of round' },
    origin: { es: 'Angus', en: 'Angus' },
    description: {
      es: 'Pieza magra y uniforme de la pierna, ideal para asados, redondos y elaboraciones al horno.',
      en: 'A lean, uniform leg cut — ideal for roasts and oven dishes.',
    },
  },
  {
    slug: 'lomo-centro-aguja-australia',
    category: 'europa',
    image: imgTboneB,
    name: { es: 'Lomo centro / aguja de Australia', en: 'Australian chuck / centre cut' },
    origin: { es: 'Australia', en: 'Australia' },
    description: {
      es: 'Corte del cuarto delantero australiano, jugoso y con buen veteado, muy versátil en cocina.',
      en: 'Australian forequarter cut — juicy and well-marbled, very versatile in the kitchen.',
    },
  },
  {
    slug: 'hamburguesa-vacuno',
    category: 'europa',
    image: imgPatty,
    name: { es: 'Hamburguesa 100% vacuno', en: '100% beef burger' },
    description: {
      es: 'Hamburguesa elaborada con 100% carne de vacuno, jugosa y de sabor limpio.',
      en: 'Burger made with 100% beef — juicy and clean in flavour.',
    },
  },
  {
    slug: 'carne-picada',
    category: 'europa',
    image: imgMince,
    name: { es: 'Carne picada', en: 'Minced beef' },
    description: {
      es: 'Carne picada de vacuno, base para hamburguesas caseras, albóndigas, boloñesas y rellenos.',
      en: 'Minced beef — the base for homemade burgers, meatballs, bolognese and fillings.',
    },
  },
  {
    slug: 'piernas-cordero-recental',
    category: 'europa',
    image: imgLamb,
    name: { es: 'Piernas de cordero recental', en: 'Milk-fed lamb legs' },
    description: {
      es: 'Piernas de cordero recental, tiernas y de sabor suave, perfectas para asar.',
      en: 'Milk-fed lamb legs — tender and mild, perfect for roasting.',
    },
    cooking: { es: 'Al horno, asado lento.', en: 'Slow-roasted in the oven.' },
  },
  {
    slug: 'tomahawk',
    category: 'europa',
    featured: true,
    image: imgTomahawk,
    name: { es: 'Tomahawk', en: 'Tomahawk' },
    description: {
      es: 'Espectacular chuletón con el hueso largo del costillar. Una pieza de gran formato para compartir.',
      en: 'A spectacular bone-in ribeye with the long rib bone attached — a large-format piece to share.',
    },
    cooking: { es: 'Parrilla o brasa, sellado y reposo.', en: 'Grill or embers, sear then rest.' },
  },
  {
    slug: 't-bone',
    category: 'europa',
    image: imgTboneA,
    name: { es: 'T-bone', en: 'T-bone' },
    description: {
      es: 'Corte con el característico hueso en forma de T que une lomo bajo y solomillo en una sola pieza.',
      en: 'A cut with the characteristic T-shaped bone joining striploin and tenderloin in a single piece.',
    },
    cooking: { es: 'A la parrilla, vuelta y vuelta.', en: 'Grilled, seared on both sides.' },
  },

  // ── Elaborados y vinos ──────────────────────────────────────────
  {
    slug: 'empanadas-argentinas',
    category: 'elaborados',
    image: imgEmpanadas,
    name: { es: 'Empanadas argentinas', en: 'Argentine empanadas' },
    description: {
      es: 'Empanadas argentinas en varios rellenos: carne; jamón y queso; y cebolla y queso.',
      en: 'Argentine empanadas in several fillings: beef; ham and cheese; and onion and cheese.',
    },
    cooking: { es: 'Al horno hasta dorar.', en: 'Baked until golden.' },
  },
  {
    slug: 'humita',
    category: 'elaborados',
    image: imgCorn,
    name: { es: 'Humita', en: 'Humita' },
    description: {
      es: 'Preparación tradicional a base de maíz, cremosa y de sabor dulce, típica de la cocina argentina.',
      en: 'A traditional creamy corn-based preparation with a sweet flavour, typical of Argentine cuisine.',
    },
  },
  {
    slug: 'vinos-mendocinos',
    category: 'elaborados',
    image: imgWine,
    name: { es: 'Vinos mendocinos', en: 'Mendoza wines' },
    origin: { es: 'Bodegas Bianchi — Mendoza', en: 'Bodegas Bianchi — Mendoza' },
    description: {
      es: 'Vinos de Mendoza de Bodegas Bianchi, con el Malbec como gran embajador para acompañar la carne argentina.',
      en: 'Mendoza wines by Bodegas Bianchi, with Malbec as the great ambassador to pair with Argentine beef.',
    },
  },
];

export function productsByCategory(category: CategoryId): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function featuredProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}
