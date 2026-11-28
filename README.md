# Romina Chepe — sitio web

Next.js (App Router, JavaScript, CSS Modules) + Storyblok (headless CMS), bilingüe español / inglés.

- Modelo de contenido: [.docs/analisis_bloques_storyblok.md](.docs/analisis_bloques_storyblok.md)
- Guía base del stack: [.docs/guia_base_proyecto_storyblok.md](.docs/guia_base_proyecto_storyblok.md)

## Puesta en marcha

1. `npm install`
2. Copiar `.env.example` a `.env.local` (o `.env`) y completar:
   - `NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN` (token **Preview**), `NEXT_PUBLIC_STORYBLOK_REGION`
   - `STORYBLOK_MANAGEMENT_TOKEN` (Personal access token) y `STORYBLOK_SPACE_ID` → necesarios para los scripts `sb:*`
   - `BREVO_API_KEY`, `CONTACT_EMAIL_TO`, `CONTACT_EMAIL_FROM` → formulario de contacto
3. Crear bloques, subir imágenes y cargar el contenido inicial en Storyblok:
   ```bash
   npm run sb:sync          # = sb:components + sb:assets + sb:stories
   ```
   - `sb:components` también agrega el idioma inglés (`en`) al space. Con `-- --prune` borra los bloques de ejemplo.
   - `sb:stories` **sobrescribe** el contenido de las stories: usarlo solo para la carga inicial.
4. `npm run dev` → http://localhost:3000 (redirige a `/es` o `/en` según región / navegador).
   Para el Visual Editor: `npm run dev:https` y en Storyblok *Settings → Visual Editor* usar `https://localhost:3000/`.

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/app/[lang]/` | Layout raíz (fuentes, colores, header) y ruta catch-all de stories |
| `src/app/api/` | `contact` (Brevo), `draft`, `exit-draft`, `revalidate` (webhook) |
| `src/proxy.js` | Detección de idioma (cookie → país → Accept-Language → español) |
| `src/components/` | `Page`, `Production`, `layout/` (header + menú), `sections/` (un bloque por carpeta), `ui/` |
| `src/lib/` | Cliente de Storyblok, i18n, tema (contraste automático), utilidades |
| `storyblok/schema/` | **Fuente de verdad** de los bloques (`npm run sb:components`) |
| `storyblok/content/` | Contenido inicial de cada página, con traducciones `tr(es, en)` |
| `storyblok/assets/` | Imágenes exportadas de Figma que se suben al Asset Manager |

## Colores editables

En la story **Configuración** (`config`) de Storyblok:
- **Fondo secundario** (Bio / Asesorías) y **color de acento**, en hexadecimal.
- El texto, bordes e íconos pasan solos a claro (`#F5F3F4`) u oscuro (`#0D1215`) según el contraste con el fondo.
- El fondo primario (`#0D1215`) es fijo.

## Deploy

1. Cargar las variables en el hosting (token **Public** y `STORYBLOK_VERSION=published` en producción; no cargar el Management Token).
2. Webhook de Storyblok *Story published/unpublished* → `https://<dominio>/api/revalidate?secret=<STORYBLOK_WEBHOOK_SECRET>`.
3. La detección por país usa el header `x-vercel-ip-country` (Vercel) o `cf-ipcountry` (Cloudflare).
