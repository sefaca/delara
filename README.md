# Delara Distribuciones

Web corporativa de **Delara Distribuciones**, importación y distribución de carne argentina premium en Sevilla (restaurantes/HORECA, caterings y particulares).

Rediseño desde cero de la anterior web WordPress, con contenido fiel al original, reestructurado, bilingüe (ES/EN) y con SEO técnico en profundidad.

## Stack

- **[Astro](https://astro.build)** 5 (salida estática, 0 JS por defecto)
- **Tailwind CSS 4** (vía `@tailwindcss/vite`)
- **@astrojs/sitemap** (sitemap + hreflang)
- Formulario de contacto vía **[Web3Forms](https://web3forms.com)** (sin backend)

## Requisitos

- Node.js **20.19+** o **22.12+** (el binding nativo de rolldown lo requiere).

## Puesta en marcha

```bash
npm install
cp .env.example .env   # y pega tu clave de Web3Forms
npm run dev            # http://localhost:4321
```

| Comando           | Acción                                    |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Servidor de desarrollo                    |
| `npm run build`   | Build de producción en `./dist/`          |
| `npm run preview` | Previsualiza el build                     |

## Estructura

```
src/
├── assets/            # Imágenes (logo, productos, certificaciones, Kit Digital)
├── components/
│   ├── pages/         # Composición de cada página (Home, About, Products, Contact, Legal)
│   └── sections/      # Secciones reutilizables (Hero, Values, Horeca, ...)
├── config/site.ts     # Datos de negocio (NAP, contacto, redes, WhatsApp)
├── data/              # Catálogo de productos y textos legales
├── i18n/              # Rutas localizadas, diccionarios ES/EN y metadatos SEO
├── layouts/           # BaseLayout (SEO, meta, hreflang, JSON-LD)
├── pages/             # Rutas (ES en raíz, EN bajo /en/)
└── styles/global.css  # Tokens de diseño (Tailwind 4)
```

## Idiomas

Español en la raíz (`/`) e inglés bajo `/en/`, con `hreflang` y selector en la cabecera.
Rutas y textos centralizados en `src/i18n/`.

## SEO

Meta únicos por página, Open Graph/Twitter, `sitemap.xml`, `robots.txt`, `hreflang`,
imágenes optimizadas (WebP/AVIF) y datos estructurados JSON-LD
(`FoodEstablishment`, `Organization`, `Product`/`ItemList`, `BreadcrumbList`).

## Despliegue

Preview en **GitHub Pages**: `https://sefaca.github.io/delara/` (deploy automático vía
`.github/workflows/deploy.yml` en cada push a `main`).

> En local, con `base: '/delara'`, el sitio se sirve en `http://localhost:4321/delara/`.

### Para el dominio definitivo (delara-distribuciones.com)

1. En `astro.config.mjs`: `site: 'https://delara-distribuciones.com'` y `base: '/'`.
2. En `src/config/site.ts`: `domain: 'https://delara-distribuciones.com'`.
3. Actualizar `public/robots.txt` (URL del sitemap).

## Pendiente antes de publicar

- Rellenar `PUBLIC_WEB3FORMS_KEY` en `.env` con el email de destino real.
- Completar datos registrales (razón social, CIF, dirección) en `src/data/legal.ts` y `src/config/site.ts`.

## Créditos

🤖 Generado con [Claude Code](https://claude.com/claude-code)
