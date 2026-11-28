# Guía base: sitio Next.js + Storyblok

> **Propósito:** describir de forma genérica la tecnología, la estructura de carpetas, las convenciones, el uso de variables de entorno y la integración con Storyblok (incluida la creación programática de bloques, páginas y contenido) para usarla como punto de partida de cualquier sitio nuevo basado en Storyblok.
>
> **Uso con IA:** copiar este archivo en un repositorio vacío (por ejemplo en `.docs/guia_base_proyecto_storyblok.md`) y pedir, por fases:
>
> 1. *"Leé `.docs/guia_base_proyecto_storyblok.md` y ejecutá la **Fase 1** (estructura base), instalando todas las dependencias."*
> 2. *"Ejecutá la **Fase 2**: analizá el diseño adjunto y completá `.docs/analisis_bloques_storyblok.md`."* (revisar y aprobar el análisis antes de seguir)
> 3. *"Ejecutá las **Fases 3 a 6**."*
>
> El orden es importante: **primero la estructura base, después el análisis de bloques**, luego la creación de bloques en el código y en Storyblok, y por último la definición de páginas y la carga automatizada de contenido.

---

## 0. Fases del proyecto

```mermaid
flowchart LR
  F1["Fase 1: Estructura base"] --> F2["Fase 2: Análisis de bloques"]
  F2 --> F3["Fase 3: Bloques en el código"]
  F3 --> F4["Fase 4: Bloques en Storyblok (script)"]
  F4 --> F5["Fase 5: Páginas y contenido (script)"]
  F5 --> F6["Fase 6: Verificación y deploy"]
```

| Fase | Qué se hace | Resultado |
|---|---|---|
| **1. Estructura base** | Crear el proyecto, instalar dependencias, configurar estilos, `.env`, integración con Storyblok y scripts de automatización. **Sin componentes de sección todavía.** | Proyecto que compila y lee una story vacía de Storyblok. |
| **2. Análisis de bloques** | A partir del diseño, identificar secciones, sub-bloques, campos y tipos. Definir qué páginas existen. | `.docs/analisis_bloques_storyblok.md` aprobado. |
| **3. Bloques en el código** | Escribir los schemas (`storyblok/schema/`) y crear un componente React por bloque, registrándolo en el mapa de componentes. | Componentes y schemas sincronizados. |
| **4. Bloques en Storyblok** | Ejecutar `npm run sb:components` → crea o actualiza los bloques en el space vía Management API. | Block Library completa en Storyblok. |
| **5. Páginas y contenido** | Escribir el contenido de cada página en `storyblok/content/`, subir assets y ejecutar `npm run sb:stories`. | Stories creadas y publicadas con contenido real. |
| **6. Verificación y deploy** | Revisar en el Visual Editor, lint, build, deploy, webhook de revalidación. | Sitio en producción editable por el cliente. |

---

## 1. Stack tecnológico

Usar siempre la **última versión estable** de cada herramienta (`@latest`).

| Capa | Tecnología | Notas |
|---|---|---|
| Framework | **Next.js** (App Router, carpeta `src/`) | Las versiones recientes traen cambios importantes respecto de lo que suele conocer una IA (ver sección 8). |
| UI | **React** | Server Components por defecto; `'use client'` solo donde haga falta interactividad. |
| Lenguaje | **JavaScript** (sin TypeScript) | Alias de imports `@/*` → `./src/*` vía `jsconfig.json`. |
| Estilos | **CSS Modules** + `globals.css` con variables CSS (design tokens) | Sin Tailwind ni librerías de UI. |
| Tipografías | `next/font/google` (o `next/font/local`) | Expuestas como variables CSS (`--font-*`). |
| CMS | **Storyblok** (headless) con `@storyblok/react` (import desde `@storyblok/react/rsc`) | Visual Editor + Content Delivery API. |
| Automatización CMS | Scripts Node (`.mjs`) + **Storyblok Management API** | Creación de bloques, stories y assets desde el repo. |
| Linter | ESLint (flat config) + `eslint-config-next` | `eslint.config.mjs`. |
| Runtime | Node.js LTS | Se usa `fetch` nativo y `--env-file` en los scripts. |
| Gestor de paquetes | npm | |
| Deploy sugerido | Vercel (o cualquier hosting compatible con Next.js) | |

### Instalación

```bash
# Proyecto base (en la carpeta del repo)
npx create-next-app@latest . --js --eslint --app --src-dir --import-alias "@/*" --no-tailwind

# Storyblok
npm install @storyblok/react@latest
```

Scripts de `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "dev:https": "next dev --experimental-https",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "sb:components": "node --env-file=.env.local storyblok/scripts/push-components.mjs",
    "sb:assets": "node --env-file=.env.local storyblok/scripts/upload-assets.mjs",
    "sb:stories": "node --env-file=.env.local storyblok/scripts/push-stories.mjs",
    "sb:sync": "npm run sb:components && npm run sb:assets && npm run sb:stories"
  }
}
```

> `dev:https` es necesario para usar el **Visual Editor** de Storyblok en local (exige HTTPS).

---

## 2. Estructura de carpetas

Lo importante es la **estructura y sus responsabilidades**; los componentes concretos dependen de cada proyecto y se definen en la Fase 2.

```
/
├── .docs/                              # Documentación del proyecto (no se publica)
│   ├── guia_base_proyecto_storyblok.md # Este archivo
│   └── analisis_bloques_storyblok.md   # Fase 2: bloques, campos y páginas del sitio
│
├── public/
│   └── images/                         # Assets estáticos propios del sitio (logo, íconos fijos)
│
├── storyblok/                          # Todo lo relativo a la automatización del CMS
│   ├── schema/
│   │   ├── fields.mjs                  # Helpers para declarar campos (text, richtext, asset…)
│   │   ├── index.mjs                   # Exporta el array con todos los bloques
│   │   └── components/                 # Un archivo por bloque: <nombre_bloque>.mjs
│   ├── content/
│   │   ├── helpers.mjs                 # Helpers para armar rich text, links, assets
│   │   └── pages/                      # Un archivo por página: <slug>.mjs
│   ├── assets/                         # Imágenes que se suben al Asset Manager de Storyblok
│   ├── scripts/
│   │   ├── mapi.mjs                    # Cliente mínimo de la Management API
│   │   ├── push-components.mjs         # Crea/actualiza bloques
│   │   ├── upload-assets.mjs           # Sube assets y guarda el mapa
│   │   └── push-stories.mjs            # Crea/actualiza y publica páginas
│   └── .assets-map.json                # Generado: archivo local → asset de Storyblok
│
├── src/
│   ├── app/
│   │   ├── layout.js                   # Layout raíz: fuentes, globals.css, StoryblokProvider
│   │   ├── globals.css                 # Reset + design tokens
│   │   ├── [[...slug]]/
│   │   │   └── page.js                 # Ruta catch-all: resuelve cualquier story
│   │   └── api/
│   │       ├── draft/route.js          # Activa Draft Mode
│   │       ├── exit-draft/route.js     # Desactiva Draft Mode
│   │       └── revalidate/route.js     # Webhook de Storyblok → revalidación
│   ├── components/
│   │   ├── StoryblokProvider.js        # 'use client' – inicializa Storyblok en el cliente (Bridge)
│   │   ├── Page/Page.js                # Content type "page": renderiza su campo `body`
│   │   ├── layout/                     # Piezas globales (header, footer, navegación)
│   │   ├── sections/                   # Un componente por bloque de sección
│   │   │   └── <NombreSeccion>/
│   │   │       ├── <NombreSeccion>.js
│   │   │       ├── <SubBloque>.js      # Sub-bloques anidados propios de la sección
│   │   │       └── <NombreSeccion>.module.css
│   │   └── ui/                         # Piezas reutilizables: RichText, Button, SbImage…
│   └── lib/
│       ├── storyblok.js                # storyblokInit + mapa de componentes + fetchStory
│       └── storyblok-utils.js          # Helpers (links, imágenes, colores)
│
├── .env.example                        # Plantilla de variables (SÍ se commitea)
├── .env.local                          # Valores reales (NO se commitea)
├── .gitignore
├── AGENTS.md                           # Reglas para agentes IA (ver sección 8)
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
└── package.json
```

### Convenciones

- **Una carpeta por componente**, mismo nombre en PascalCase para la carpeta, el `.js` y el `.module.css`.
- Cada bloque de Storyblok (`snake_case`) tiene un componente React (PascalCase) con el mismo nombre: `hero_section` ↔ `HeroSection`, y un schema en `storyblok/schema/components/hero_section.mjs`.
- Los sub-bloques viven en la carpeta de su sección padre; si se reutilizan en varias secciones, van a `components/ui/`.
- Todo componente de bloque recibe **una única prop `blok`** con los campos tal cual vienen de Storyblok.
- Nombres de campos en `snake_case` e inglés, con nombres repetibles entre bloques: `title`, `subtitle`, `tag`, `description`, `image`, `button_text`, `button_link`, `background_color`, `items`.
- Textos con mezcla de estilos (negritas, itálicas, palabras en otra tipografía) → **Rich Text**. Textos simples → **Text**.
- Imports siempre con alias: `import Page from "@/components/Page/Page";`.
- **Fuente de verdad del modelo de contenido = `storyblok/schema/`.** No se crean ni editan bloques a mano en la interfaz de Storyblok: se modifica el schema y se corre `npm run sb:components`.

---

## 3. Estilos y design tokens

Los valores concretos (tipografías, colores, escalas) **cambian en cada proyecto**, pero estas reglas se mantienen siempre:

1. **Todo valor de diseño es una variable CSS** definida en `:root` dentro de `src/app/globals.css`. Los `.module.css` solo consumen variables: nunca colores hex, familias tipográficas ni tamaños de fuente sueltos.
2. **Tamaños tipográficos fluidos y escalables** con `clamp(min, preferido, max)` usando `rem` + `vw`, para que escalen entre mobile y desktop sin media queries y respeten el zoom del usuario.
3. **Escala con nombres semánticos/ordinales** (`--text-xs` … `--text-xxl`), documentando en comentario el rango en px.
4. **Tipografías vía `next/font`**, expuestas como variables (`--font-*`) y mapeadas a roles (`--font-sans`, `--font-display`), para cambiar la fuente sin tocar componentes.
5. Los **colores editables desde Storyblok** se limitan a la paleta de tokens (ver campo `color_token` en 6.2) para que el editor no rompa la identidad visual.
6. Espaciados, radios y anchos máximos también como tokens (`--space-*`, `--radius-*`, `--container-max`).

Plantilla de `globals.css` (los valores son placeholders a reemplazar):

```css
/* ── Tipografías: roles → fuentes cargadas con next/font ── */
:root {
  --font-sans: var(--font-primary), system-ui, Arial, sans-serif;
  --font-display: var(--font-secondary), Georgia, serif;
}

/* ── Paleta (reemplazar por la del proyecto) ── */
:root {
  --color-background: #ffffff;
  --color-foreground: #111111;
  --color-primary: #000000;
  --color-secondary: #000000;
  --color-accent: #000000;
  --color-muted: #f5f5f5;
}

/* ── Escala tipográfica fluida: clamp(mín, preferido, máx) ── */
:root {
  --text-xxl: clamp(2.5rem, 2rem + 2vw, 4rem);         /* 40 → 64px */
  --text-xl:  clamp(2rem, 1.7rem + 1.5vw, 3rem);       /* 32 → 48px */
  --text-lg:  clamp(1.5rem, 1.3rem + 1vw, 2.25rem);    /* 24 → 36px */
  --text-md:  clamp(1.125rem, 1rem + 0.5vw, 1.5rem);   /* 18 → 24px */
  --text-body: clamp(1rem, 0.95rem + 0.2vw, 1.125rem); /* 16 → 18px */
  --text-xs:  clamp(0.875rem, 0.85rem + 0.15vw, 1rem); /* 14 → 16px */
}

/* ── Espaciado, radios, layout ── */
:root {
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: clamp(1.5rem, 1rem + 2vw, 2.5rem);
  --space-lg: clamp(3rem, 2rem + 4vw, 6rem);
  --radius-sm: 0.5rem;
  --radius-lg: 1.5rem;
  --container-max: 1200px;
}

/* ── Reset ── */
* { box-sizing: border-box; padding: 0; margin: 0; }
html, body { max-width: 100vw; overflow-x: hidden; }
body {
  color: var(--color-foreground);
  background: var(--color-background);
  font-family: var(--font-sans);
  font-size: var(--text-body);
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
h1, h2, h3 { text-wrap: balance; }
```

Fuentes en `src/app/layout.js` (las familias concretas se eligen por proyecto):

```js
import { Inter, Playfair_Display } from "next/font/google"; // ← reemplazar

const primary = Inter({ variable: "--font-primary", subsets: ["latin"] });
const secondary = Playfair_Display({ variable: "--font-secondary", subsets: ["latin"], style: ["normal", "italic"] });

// <html lang="es" className={`${primary.variable} ${secondary.variable}`}>
```

---

## 4. Variables de entorno (`.env`)

### Archivos

| Archivo | ¿Se commitea? | Uso |
|---|---|---|
| `.env.example` | **Sí** | Plantilla con todas las claves y valores vacíos. Documenta qué hace falta. |
| `.env.local` | **No** | Valores reales para desarrollo local y para los scripts `sb:*`. |
| `.env.development` / `.env.production` | Opcional | Valores por entorno (`next dev` / `next build`). |
| Variables del hosting (Vercel, etc.) | — | Valores de producción/preview, cargados en el panel del proveedor. |

`.gitignore`:

```gitignore
# env files
.env*
!.env.example
```

### Reglas de Next.js

- Variables **sin prefijo** → solo en el servidor (Server Components, Route Handlers, `lib/`, scripts Node). Usar para secretos.
- Variables con **`NEXT_PUBLIC_`** → se *incrustan en el bundle del navegador en tiempo de build*. Nunca secretos de escritura. Si cambian, hay que volver a hacer build.
- Se leen con `process.env.NOMBRE`. Reiniciar `npm run dev` al modificarlas.
- Los scripts de `storyblok/scripts/` las cargan con `node --env-file=.env.local`.

### `.env.example`

```bash
# ─── Storyblok: Content Delivery API (lectura, usada por el sitio) ─────────
# Settings → Access Tokens del space.
#   - "Preview": lee draft y publicado (local / entorno preview).
#   - "Public": solo publicado (producción).
# Lleva NEXT_PUBLIC_ porque el StoryblokProvider (cliente) lo necesita para el Bridge.
NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN=

# Región del space: eu | us | ap | ca | cn
NEXT_PUBLIC_STORYBLOK_REGION=eu

# Versión de contenido por defecto: draft | published
STORYBLOK_VERSION=published

# ─── Storyblok: Management API (escritura, SOLO scripts locales / CI) ──────
# Personal Access Token: My Account → Personal access tokens. NUNCA con NEXT_PUBLIC_.
# No cargarlo en el hosting: el sitio no lo necesita.
STORYBLOK_MANAGEMENT_TOKEN=
# ID numérico del space (Settings → Space → Space ID)
STORYBLOK_SPACE_ID=

# ─── Seguridad de rutas API ─────────────────────────────────────────────────
# Secreto para /api/draft (previsualización). String aleatorio largo.
STORYBLOK_PREVIEW_SECRET=
# Secreto compartido con el webhook de Storyblok para /api/revalidate.
STORYBLOK_WEBHOOK_SECRET=

# ─── Sitio ──────────────────────────────────────────────────────────────────
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Valores por entorno

| Variable | Local (`.env.local`) | Preview / Staging | Producción |
|---|---|---|---|
| `NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN` | token **Preview** | token **Preview** | token **Public** |
| `STORYBLOK_VERSION` | `draft` | `draft` | `published` |
| `STORYBLOK_MANAGEMENT_TOKEN` / `STORYBLOK_SPACE_ID` | Sí | No | No |
| `STORYBLOK_PREVIEW_SECRET` / `STORYBLOK_WEBHOOK_SECRET` | Sí | Sí | Sí |
| `NEXT_PUBLIC_SITE_URL` | `https://localhost:3000` | URL de preview | dominio final |

> [!WARNING]
> El token Preview permite leer borradores y, al llevar `NEXT_PUBLIC_`, queda visible en el navegador: en producción usar siempre el token **Public**. El Management Token tiene permisos de escritura sobre todo el space: solo en `.env.local` o en secretos de CI.

---

## 5. Integración con Storyblok en el sitio (Fase 1)

### 5.1. Configuración inicial del space (manual, una sola vez)

1. Crear el space y elegir la región (debe coincidir con `NEXT_PUBLIC_STORYBLOK_REGION`).
2. **Settings → Access Tokens**: generar un token *Preview* y otro *Public*.
3. **My Account → Personal access tokens**: generar el Management Token.
4. **Settings → Visual Editor**: *Location (default environment)* = `https://localhost:3000/`; agregar URLs de preview/producción como entornos adicionales.
5. Copiar los valores a `.env.local`.

> Todo lo demás (bloques, content type `page`, stories, assets) se crea por script en las Fases 4 y 5.

### 5.2. `src/lib/storyblok.js` — inicialización, mapa de componentes y fetch

```js
import { apiPlugin, storyblokInit } from "@storyblok/react/rsc";
import { draftMode } from "next/headers";

import Page from "@/components/Page/Page";
// Fase 3: importar aquí cada componente de sección / sub-bloque

// Clave = nombre técnico del bloque en Storyblok. Valor = componente React.
export const components = {
  page: Page,
  // hero_section: HeroSection,
};

export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  components,
  apiOptions: { region: process.env.NEXT_PUBLIC_STORYBLOK_REGION || "eu" },
  enableFallbackComponent: true, // aviso visible si falta mapear un bloque
});

export async function fetchStory(slug = "home") {
  const { isEnabled: isDraft } = await draftMode();
  const version = isDraft ? "draft" : process.env.STORYBLOK_VERSION || "published";

  try {
    const { data } = await getStoryblokApi().get(
      `cdn/stories/${slug}`,
      { version },
      version === "draft"
        ? { cache: "no-store" }
        : { cache: "force-cache", next: { tags: ["storyblok"] } }
    );
    return data.story;
  } catch {
    return null;
  }
}
```

> `fetchStory` usa `next/headers`, por lo que solo se llama desde Server Components. Si el `StoryblokProvider` (cliente) importa este archivo y da error, separar `fetchStory` en `src/lib/storyblok-server.js`.

### 5.3. `src/components/StoryblokProvider.js`

Inicializa Storyblok en el cliente para que funcione el **Bridge** (edición en vivo en el Visual Editor).

```js
"use client";

import { getStoryblokApi } from "@/lib/storyblok";

export default function StoryblokProvider({ children }) {
  getStoryblokApi();
  return children;
}
```

### 5.4. `src/app/layout.js`

```js
import "./globals.css";
import StoryblokProvider from "@/components/StoryblokProvider";
// + fuentes (sección 3)

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL),
  title: "Nombre del sitio",
  description: "Descripción del sitio",
};

export default function RootLayout({ children }) {
  return (
    <StoryblokProvider>
      <html lang="es" className={/* variables de fuentes */ ""}>
        <body>{children}</body>
      </html>
    </StoryblokProvider>
  );
}
```

### 5.5. Ruta catch-all `src/app/[[...slug]]/page.js`

`/` → story `home`; `/nosotros` → story `nosotros`. Eliminar `src/app/page.js` para que no choque.

```js
import { notFound } from "next/navigation";
import { StoryblokStory } from "@storyblok/react/rsc";
import { fetchStory } from "@/lib/storyblok";

const getSlug = (slug) => slug?.join("/") || "home";

export async function generateMetadata({ params }) {
  const { slug } = await params; // params es una Promise
  const story = await fetchStory(getSlug(slug));
  return {
    title: story?.content?.seo_title || story?.name,
    description: story?.content?.seo_description,
  };
}

export default async function StoryPage({ params }) {
  const { slug } = await params;
  const story = await fetchStory(getSlug(slug));
  if (!story) notFound();
  return <StoryblokStory story={story} />;
}
```

### 5.6. Content type `page` — `src/components/Page/Page.js`

```js
import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";

export default function Page({ blok }) {
  return (
    <main {...storyblokEditable(blok)}>
      {blok.body?.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </main>
  );
}
```

### 5.7. Helpers — `src/lib/storyblok-utils.js` y `src/components/ui/RichText.js`

```js
// src/lib/storyblok-utils.js
export function getLinkUrl(link) {
  if (!link) return "#";
  if (link.linktype === "story") return `/${(link.cached_url || "").replace(/^home$/, "")}`;
  if (link.linktype === "email") return `mailto:${link.email || link.url}`;
  return link.url || link.cached_url || "#";
}

// color_token (ver 6.2) → variable CSS
export const colorVar = (token) => (token ? `var(--color-${token})` : undefined);

// Image Service de Storyblok: redimensiona y convierte formato
export const sbImage = (filename, size = "0x0") =>
  filename ? `${filename}/m/${size}/filters:format(webp)` : "";
```

```js
// src/components/ui/RichText.js
import { StoryblokRichText } from "@storyblok/react/rsc";

export default function RichText({ doc, className }) {
  if (!doc) return null;
  return (
    <div className={className}>
      <StoryblokRichText doc={doc} />
    </div>
  );
}
```

### 5.8. Imágenes — `next.config.mjs`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "a.storyblok.com" },
      { protocol: "https", hostname: "a-us.storyblok.com" },
    ],
  },
};

export default nextConfig;
```

### 5.9. Draft Mode

```js
// src/app/api/draft/route.js
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("secret") !== process.env.STORYBLOK_PREVIEW_SECRET) {
    return new Response("Invalid token", { status: 401 });
  }
  (await draftMode()).enable();
  redirect(`/${searchParams.get("slug") || ""}`);
}
```

```js
// src/app/api/exit-draft/route.js
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

export async function GET() {
  (await draftMode()).disable();
  redirect("/");
}
```

### 5.10. Revalidación por webhook — `src/app/api/revalidate/route.js`

```js
import { revalidateTag } from "next/cache";

export async function POST(request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("secret") !== process.env.STORYBLOK_WEBHOOK_SECRET) {
    return Response.json({ message: "Invalid secret" }, { status: 401 });
  }
  revalidateTag("storyblok", { expire: 0 }); // expiración inmediata (webhooks)
  return Response.json({ revalidated: true, now: Date.now() });
}
```

---

## 6. Automatización de Storyblok: bloques, páginas y contenido

Se usa la **Storyblok Management API** (`https://mapi.storyblok.com/v1` y equivalentes por región) con `fetch` nativo. Los scripts son **idempotentes**: si el bloque/story ya existe lo actualizan, si no lo crean. Se pueden correr todas las veces que haga falta.

### 6.1. Cliente — `storyblok/scripts/mapi.mjs`

```js
const BASE_URLS = {
  eu: "https://mapi.storyblok.com/v1",
  us: "https://api-us.storyblok.com/v1",
  ap: "https://api-ap.storyblok.com/v1",
  ca: "https://api-ca.storyblok.com/v1",
  cn: "https://app.storyblokchina.cn/v1",
};

const TOKEN = process.env.STORYBLOK_MANAGEMENT_TOKEN;
const SPACE_ID = process.env.STORYBLOK_SPACE_ID;
const BASE = BASE_URLS[process.env.NEXT_PUBLIC_STORYBLOK_REGION || "eu"];

if (!TOKEN || !SPACE_ID) {
  throw new Error("Faltan STORYBLOK_MANAGEMENT_TOKEN o STORYBLOK_SPACE_ID en .env.local");
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function mapi(path, { method = "GET", body } = {}, retries = 3) {
  const res = await fetch(`${BASE}/spaces/${SPACE_ID}/${path}`, {
    method,
    headers: { Authorization: TOKEN, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 429 && retries > 0) {        // rate limit → reintentar
    await sleep(1000);
    return mapi(path, { method, body }, retries - 1);
  }
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${await res.text()}`);

  await sleep(250); // respetar el rate limit de la Management API
  return res.status === 204 ? null : res.json();
}
```

### 6.2. Schemas de bloques (Fase 3)

**Helpers de campos** — `storyblok/schema/fields.mjs`:

```js
// Cada helper devuelve la definición de campo que espera la Management API.
export const text = (o = {}) => ({ type: "text", ...o });
export const textarea = (o = {}) => ({ type: "textarea", ...o });
export const richtext = (o = {}) => ({ type: "richtext", ...o });
export const number = (o = {}) => ({ type: "number", ...o });
export const boolean = (o = {}) => ({ type: "boolean", ...o });
export const asset = (o = {}) => ({ type: "asset", filetypes: ["images"], ...o });
export const multiasset = (o = {}) => ({ type: "multiasset", filetypes: ["images"], ...o });
export const link = (o = {}) => ({ type: "multilink", ...o });
export const option = (values, o = {}) => ({
  type: "option",
  options: values.map((v) => (typeof v === "string" ? { name: v, value: v } : v)),
  ...o,
});
export const bloks = (whitelist = [], o = {}) => ({
  type: "bloks",
  ...(whitelist.length && { restrict_components: true, component_whitelist: whitelist }),
  ...o,
});
// Pestaña para agrupar campos en la interfaz de Storyblok
export const tab = (display_name, keys) => ({ type: "tab", display_name, keys });

// Colores limitados a los tokens de globals.css (--color-<token>)
export const colorToken = (o = {}) =>
  option(["background", "foreground", "primary", "secondary", "accent", "muted"], o);

// Agrega `pos` automáticamente según el orden de declaración
export const withPos = (fields) =>
  Object.fromEntries(Object.entries(fields).map(([k, f], i) => [k, { pos: i, ...f }]));
```

**Un archivo por bloque** — ejemplo `storyblok/schema/components/hero_section.mjs`:

```js
import { text, richtext, asset, link, colorToken, withPos } from "../fields.mjs";

export default {
  name: "hero_section",          // nombre técnico = clave en el mapa de componentes
  display_name: "Hero",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    tag: text(),
    title: richtext({ required: true }),
    image: asset(),
    button_text: text(),
    button_link: link(),
    background_color: colorToken({ default_value: "background" }),
  }),
};
```

**Content type `page`** — `storyblok/schema/components/page.mjs`:

```js
import { text, textarea, bloks, tab, withPos } from "../fields.mjs";
import { sectionNames } from "../index.mjs";

export default {
  name: "page",
  display_name: "Página",
  is_root: true,
  is_nestable: false,
  schema: withPos({
    body: bloks(sectionNames),             // solo acepta bloques de sección
    seo_title: text(),
    seo_description: textarea(),
    tab_seo: tab("SEO", ["seo_title", "seo_description"]),
  }),
};
```

**Índice** — `storyblok/schema/index.mjs`:

```js
// Bloques de sección (pueden ir en page.body)
export const sectionNames = ["hero_section" /*, "features_section", ... */];

export async function loadComponents() {
  const files = ["page", ...sectionNames /*, sub-bloques: "feature_card", ... */];
  return Promise.all(
    files.map(async (name) => (await import(`./components/${name}.mjs`)).default)
  );
}
```

### 6.3. Crear/actualizar bloques (Fase 4) — `storyblok/scripts/push-components.mjs`

```js
import { mapi } from "./mapi.mjs";
import { loadComponents } from "../schema/index.mjs";

const local = await loadComponents();
const { components: remote } = await mapi("components");
const byName = new Map(remote.map((c) => [c.name, c]));

for (const component of local) {
  const existing = byName.get(component.name);
  if (existing) {
    await mapi(`components/${existing.id}`, { method: "PUT", body: { component } });
    console.log(`↻ actualizado: ${component.name}`);
  } else {
    await mapi("components", { method: "POST", body: { component } });
    console.log(`+ creado: ${component.name}`);
  }
}
```

> Si el space trae bloques de ejemplo (`teaser`, `grid`, `feature`), borrarlos manualmente o agregar al script un paso que elimine los que no estén en el schema local.

### 6.4. Subir assets — `storyblok/scripts/upload-assets.mjs`

Sube cada archivo de `storyblok/assets/` al Asset Manager (una sola vez) y guarda el resultado en `storyblok/.assets-map.json`.

```js
import { readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { mapi } from "./mapi.mjs";

const DIR = "storyblok/assets";
const MAP_FILE = "storyblok/.assets-map.json";
const map = existsSync(MAP_FILE) ? JSON.parse(await readFile(MAP_FILE, "utf8")) : {};

for (const file of await readdir(DIR)) {
  if (map[file]) continue; // ya subido

  // 1. Pedir una URL firmada
  const signed = await mapi("assets", { method: "POST", body: { filename: file } });

  // 2. Subir el archivo a esa URL
  const form = new FormData();
  for (const [k, v] of Object.entries(signed.fields)) form.append(k, v);
  form.append("file", new Blob([await readFile(path.join(DIR, file))]), file);
  const up = await fetch(signed.post_url, { method: "POST", body: form });
  if (!up.ok) throw new Error(`Error subiendo ${file}: ${up.status}`);

  // 3. Confirmar la subida
  await mapi(`assets/${signed.id}/finish_upload`);

  map[file] = { id: signed.id, filename: signed.pretty_url || signed.public_url };
  console.log(`⬆ ${file}`);
}

await writeFile(MAP_FILE, JSON.stringify(map, null, 2));
```

> `storyblok/.assets-map.json` se commitea: evita volver a subir los mismos archivos y es lo que usan los archivos de contenido para referenciar imágenes.

### 6.5. Contenido de páginas (Fase 5)

**Helpers** — `storyblok/content/helpers.mjs`:

```js
import { readFileSync, existsSync } from "node:fs";
import { randomUUID } from "node:crypto";

const MAP_FILE = "storyblok/.assets-map.json";
const assets = existsSync(MAP_FILE) ? JSON.parse(readFileSync(MAP_FILE, "utf8")) : {};

// Bloque: agrega _uid y component
export const blok = (component, fields = {}) => ({ _uid: randomUUID(), component, ...fields });

// Rich text: cada argumento es un párrafo (string o array de nodos)
export const rt = (...paragraphs) => ({
  type: "doc",
  content: paragraphs.map((p) => ({
    type: "paragraph",
    content: (Array.isArray(p) ? p : [p]).map((n) => (typeof n === "string" ? t(n) : n)),
  })),
});
export const t = (text) => ({ type: "text", text });
export const bold = (text) => ({ type: "text", text, marks: [{ type: "bold" }] });
export const italic = (text) => ({ type: "text", text, marks: [{ type: "italic" }] });
export const heading = (level, text) => ({ type: "doc", content: [{ type: "heading", attrs: { level }, content: [t(text)] }] });

// Asset: referencia un archivo de storyblok/assets/ ya subido
export const img = (file, alt = "") => {
  const a = assets[file];
  if (!a) throw new Error(`Asset no subido: ${file} (correr npm run sb:assets)`);
  return { fieldtype: "asset", id: a.id, filename: a.filename, alt };
};

// Links
export const url = (href, target = "_self") => ({ fieldtype: "multilink", linktype: "url", url: href, cached_url: href, target });
export const storyLink = (slug) => ({ fieldtype: "multilink", linktype: "story", cached_url: slug });
```

**Una página por archivo** — ejemplo `storyblok/content/pages/home.mjs`:

```js
import { blok, rt, italic, img, url } from "../helpers.mjs";

export default {
  name: "Home",
  slug: "home",
  content: blok("page", {
    seo_title: "Título SEO",
    seo_description: "Descripción SEO",
    body: [
      blok("hero_section", {
        tag: "ETIQUETA",
        title: rt(["Título con una palabra ", italic("destacada")]),
        image: img("hero.webp", "Descripción de la imagen"),
        button_text: "LLAMADO A LA ACCIÓN",
        button_link: url("#contacto"),
        background_color: "background",
      }),
      // ...resto de secciones en orden
    ],
  }),
};
```

### 6.6. Crear/actualizar y publicar páginas — `storyblok/scripts/push-stories.mjs`

```js
import { readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { mapi } from "./mapi.mjs";

const DIR = "storyblok/content/pages";
const PUBLISH = process.argv.includes("--draft") ? 0 : 1;

for (const file of await readdir(DIR)) {
  const { default: page } = await import(pathToFileURL(path.resolve(DIR, file)));
  const story = { name: page.name, slug: page.slug, content: page.content };

  const { stories } = await mapi(`stories?with_slug=${encodeURIComponent(page.slug)}`);
  if (stories.length) {
    await mapi(`stories/${stories[0].id}`, { method: "PUT", body: { story, publish: PUBLISH } });
    console.log(`↻ ${page.slug}`);
  } else {
    await mapi("stories", { method: "POST", body: { story, publish: PUBLISH } });
    console.log(`+ ${page.slug}`);
  }
}
```

> [!CAUTION]
> `push-stories` **sobrescribe** el contenido de la story con el del repo. Úsalo para la carga inicial y durante el desarrollo; una vez que el cliente empieza a editar en Storyblok, el CMS pasa a ser la fuente de verdad del contenido y no se debe volver a correr sobre esas páginas (sí se puede seguir usando `sb:components` para el modelo).

---

## 7. Componentes de bloque (Fase 3)

### 7.1. Patrón

```js
import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import RichText from "@/components/ui/RichText";
import { colorVar, getLinkUrl } from "@/lib/storyblok-utils";
import styles from "./ExampleSection.module.css";

export default function ExampleSection({ blok }) {
  return (
    <section
      {...storyblokEditable(blok)}                 // click-to-edit en el Visual Editor
      className={styles.section}
      style={{ backgroundColor: colorVar(blok.background_color) }}
    >
      {blok.tag && <span className={styles.tag}>{blok.tag}</span>}
      <RichText doc={blok.title} className={styles.title} />

      <div className={styles.items}>
        {blok.items?.map((item) => (
          <StoryblokServerComponent blok={item} key={item._uid} />
        ))}
      </div>

      {blok.button_text && (
        <a href={getLinkUrl(blok.button_link)} className={styles.button}>{blok.button_text}</a>
      )}
    </section>
  );
}
```

Reglas:

- Elemento raíz con `{...storyblokEditable(blok)}` (también en sub-bloques).
- Tolerar campos vacíos (`?.`, render condicional): el editor puede dejar cualquier campo sin completar.
- **Interactividad** (`useState`, `useEffect`, carruseles, animaciones): la sección sigue siendo Server Component y la parte interactiva se extrae a un subcomponente `'use client'` que recibe datos planos. `StoryblokServerComponent` no puede usarse dentro de un componente cliente.
- Al crear un bloque: schema en `storyblok/schema/components/`, nombre en `schema/index.mjs`, componente en `src/components/`, registro en `components` de `src/lib/storyblok.js`.

### 7.2. Mapeo de tipos de campo

| Helper (schema) | Tipo Storyblok | Valor recibido en `blok` | Uso en React |
|---|---|---|---|
| `text()` / `textarea()` | text / textarea | `string` | `{blok.tag}` |
| `richtext()` | richtext | `{ type: "doc", content: [...] }` | `<RichText doc={blok.title} />` |
| `asset()` | asset | `{ id, filename, alt, focus }` | `<Image src={blok.image.filename} alt={blok.image.alt} … />` |
| `multiasset()` | multiasset | `Array<asset>` | `.map(...)` |
| `link()` | multilink | `{ linktype, url, cached_url, target }` | `getLinkUrl(blok.button_link)` |
| `bloks([...])` | bloks | `Array<blok>` | `.map(b => <StoryblokServerComponent blok={b} key={b._uid} />)` |
| `option([...])` | option | `string` | `styles[blok.layout]` |
| `colorToken()` | option | `string` (token) | `colorVar(blok.background_color)` |
| `boolean()` | boolean | `boolean` | render condicional |
| `number()` | number | `string` numérico | `Number(blok.x)` |

---

## 8. Notas para agentes IA (Next.js reciente)

Crear en la raíz un `AGENTS.md` (y opcionalmente `CLAUDE.md` con el mismo contenido):

```md
<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
```

Cambios de las versiones recientes de Next.js a tener en cuenta (verificar siempre en `node_modules/next/dist/docs/`):

- `params` y `searchParams` son **Promises** → `await params`.
- `draftMode()`, `cookies()`, `headers()` son **async**.
- `middleware.js` pasó a llamarse **`proxy.js`**.
- `revalidateTag(tag)` con un solo argumento está deprecado → `revalidateTag(tag, "max")` o `revalidateTag(tag, { expire: 0 })`.
- `fetch` **no cachea por defecto** → indicar `cache: "force-cache"` / `next: { tags }`.

---

## 9. Checklist de armado

### Fase 1 — Estructura base (sin componentes de sección)

1. Inicializar con `create-next-app@latest` (JS, App Router, `src/`, ESLint, alias `@/*`, sin Tailwind).
2. Instalar `@storyblok/react@latest`.
3. Agregar los scripts de `package.json` (sección 1).
4. Crear `AGENTS.md` (sección 8) y leer `node_modules/next/dist/docs/` antes de escribir código.
5. Crear `.env.example` y `.env.local` (sección 4); ajustar `.gitignore` con `!.env.example`.
6. Reemplazar `globals.css` con la plantilla de tokens (sección 3) y configurar fuentes en `layout.js`.
7. Crear `src/lib/storyblok.js`, `src/lib/storyblok-utils.js`, `StoryblokProvider`, `Page`, `ui/RichText` (5.2–5.7).
8. Eliminar `src/app/page.js` y crear `src/app/[[...slug]]/page.js` (5.5).
9. Configurar `next.config.mjs` (5.8) y las rutas `api/draft`, `api/exit-draft`, `api/revalidate` (5.9–5.10).
10. Crear la carpeta `storyblok/` completa: `scripts/mapi.mjs`, `push-components.mjs`, `upload-assets.mjs`, `push-stories.mjs`, `schema/fields.mjs`, `schema/index.mjs`, `schema/components/page.mjs`, `content/helpers.mjs` (sección 6).
11. Crear `.docs/analisis_bloques_storyblok.md` con la plantilla de la Fase 2.
12. Verificar: `npm run lint` y `npm run build`. Con credenciales cargadas, `npm run sb:components` debe crear el content type `page`.

### Fase 2 — Análisis de bloques y páginas

A partir del diseño (Figma, capturas, PDF), completar `.docs/analisis_bloques_storyblok.md` con esta plantilla y **esperar aprobación** antes de seguir:

```md
# Análisis de bloques y páginas

## Páginas
| Página | Slug | Secciones (en orden) |
|---|---|---|
| Inicio | home | hero_section, ... |

## Bloques de sección

### <nombre_bloque>
Descripción breve de la sección y su función.
| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | richtext | sí | Palabra destacada en itálica → tipografía display |
| items | bloks → <sub_bloque> | | |

## Sub-bloques

### <sub_bloque>
| Campo | Tipo | Requerido | Notas |
|---|---|---|---|

## Tokens detectados
Colores, tipografías y escala tipográfica a cargar en globals.css.
```

Criterios: reutilizar nombres de campos entre bloques, Rich Text solo cuando haya mezcla de estilos, colores editables como `colorToken`, variantes de diseño como `option`, listas repetibles como `bloks` de un sub-bloque.

### Fase 3 — Bloques en el código

1. Actualizar los tokens de `globals.css` y las fuentes con lo detectado en el análisis.
2. Por cada bloque y sub-bloque: schema en `storyblok/schema/components/<nombre>.mjs` (6.2).
3. Actualizar `sectionNames` y la lista de archivos en `storyblok/schema/index.mjs`.
4. Por cada bloque: componente + `.module.css` siguiendo el patrón 7.1.
5. Registrar todos en `components` de `src/lib/storyblok.js`.

### Fase 4 — Bloques en Storyblok

1. `npm run sb:components`.
2. Verificar en la Block Library de Storyblok que estén todos los bloques con sus campos.

### Fase 5 — Páginas y contenido

1. Copiar las imágenes de contenido a `storyblok/assets/` y correr `npm run sb:assets`.
2. Por cada página del análisis: `storyblok/content/pages/<slug>.mjs` con el contenido real del diseño (6.5).
3. `npm run sb:stories` (o `npm run sb:sync` para correr las Fases 4 y 5 juntas).

### Fase 6 — Verificación y deploy

1. `npm run dev:https` y abrir cada página en el Visual Editor: todos los bloques renderizan y son editables (click-to-edit).
2. `npm run lint` y `npm run build`.
3. Deploy y carga de variables en el hosting (tabla de la sección 4, token **Public** en producción).
4. Configurar en Storyblok el webhook *Story published/unpublished* → `https://<dominio>/api/revalidate?secret=<STORYBLOK_WEBHOOK_SECRET>` y agregar la URL de producción como entorno del Visual Editor.
