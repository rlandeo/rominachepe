# Análisis de bloques y páginas para Storyblok
**Proyecto:** Sitio "Romina Chepe" – productora artística y gestora cultural

Este documento propone el modelo de contenido para Storyblok a partir del diseño de Figma (frames `portada`, `Producción`, `Bio`, `Asesorias`, `menu` y `menu abierto`). Sigue las convenciones de [guia_base_proyecto_storyblok.md](./guia_base_proyecto_storyblok.md):

- Nombres de bloque en `snake_case` (inglés), componente React en PascalCase.
- Campos repetibles entre bloques: `title`, `subtitle`, `text`, `image`, `items`, `buttons`, `button_text`, `button_link`.
- **Rich Text** solo donde hay mezcla de estilos (negritas dentro de un párrafo, palabras en color de acento). Textos simples → **Text / Textarea**.
- **Todo color es una variable CSS.** Cada página elige su fondo: el primario es fijo (`#0D1215`) y el secundario (Bio / Asesorías) y el **color de acento** se editan en hexadecimal desde Storyblok. El color de texto se calcula solo según el fondo (ver sección 6).
- **Sitio bilingüe (español / inglés)** con traducción por campo en Storyblok (ver sección 7).

> [!NOTE]
> Hay muchas piezas que se repiten entre páginas: texto a dos columnas, recuadro "Prensa", formulario de contacto, carrusel con flechas `< >`. Se modelan como **un solo bloque reutilizable** para cada caso, en vez de un bloque por página.

---

## 0. Páginas

| Página | Slug | Content type | Fondo | Secciones (en orden) |
|---|---|---|---|---|
| Portada | `home` | `page` | `primary` | `hero_section`, `text_section`, `productions_section` (En distribución, grilla), `productions_section` (En proceso, grilla), `productions_section` (Anteriores, lista) |
| Producciones | `producciones/` (página de inicio de la carpeta) | `page` | `primary` | Igual que la Portada **sin el hero**: título de la página, `text_section` (opcional), `productions_section` ×3 |
| Detalle de producción (ej. Rota) | `producciones/rota` | `production` | `primary` | **Hero automático** (con los datos de la obra) + `body`: `text_section` (Sinopsis + botones), `quote_section`, `gallery_section`, `credits_section`, `press_section`, `performances_section`, `contact_form_section` (Me interesa esta obra) |
| Bio | `bio` | `page` | `secondary` | título de la página, `media_section`, `text_section`, `quote_image_section`, `text_section` |
| Asesorías | `asesorias` | `page` | `secondary` | título de la página, `media_section`, `text_section` (Mi propio terreno), `press_section`, `testimonials_section`, `contact_form_section` (Hablemos de tu proyecto) |
| Contacto | `contacto` | `page` | a elección | `contact_form_section` (el mismo bloque del final de Producción / Asesorías) |

> En Figma, Bio (petróleo) y Asesorías (verde) tienen fondos distintos, pero en realidad comparten **un único color secundario editable**. Los dos colores del diseño sirven para comprobar que los componentes funcionan con fondos oscuros y claros.

Story global (no es una página navegable):

| Story | Slug | Content type | Uso |
|---|---|---|---|
| Configuración del sitio | `config` | `site_config` | Colores de marca, header (logo "RC"), menú desplegable, textos de interfaz. |

Todas las stories existen en **español (por defecto) e inglés**. Las URLs llevan siempre el prefijo de idioma (`/es` o `/en`) y **el slug queda en español en los dos idiomas**, así funciona con el plan gratuito de Storyblok (ver sección 7):

| Español | Inglés |
|---|---|
| `/es` | `/en` |
| `/es/bio` | `/en/bio` |
| `/es/producciones` | `/en/producciones` |
| `/es/producciones/rota` | `/en/producciones/rota` |
| `/es/asesorias` | `/en/asesorias` |
| `/es/contacto` | `/en/contacto` |

`/` (sin prefijo) redirige a `/es` o `/en` según la detección automática de idioma.

---

## 1. Content types (raíz)

### `page`
Content type genérico (el de la guía) con un campo extra para el fondo.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | textarea | | Título grande (Righteous 110px) arriba de la página, `<h1>`. Opcional en todas las páginas. Textarea para respetar los saltos de línea (`white-space: pre-line`). Si le sigue un `media_section`, quedan pegados (`--space-lg`). |
| body | bloks → bloques de sección | sí | Solo admite bloques de sección. |
| background | option: `primary` / `secondary` | sí | `primary` = fondo fijo `#0D1215`. `secondary` = color editable en `site_config` (Bio / Asesorías). Default `primary`. |
| seo_title | text | | Pestaña SEO. Traducible. |
| seo_description | textarea | | Pestaña SEO. Traducible. |

### `production`
Content type para cada obra, en la carpeta `producciones/`. La obra se carga **una sola vez**: los mismos campos alimentan su página de detalle (hero) y su tarjeta en la Portada y en Producciones.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | text | sí | "Rota". Título del hero, de la tarjeta y de la lista "Anteriores". |
| cover_image | asset | recomendado | **Imagen de portada**: fondo del hero del detalle (1512×970, horizontal), con filtro oscuro encima. Si falta, se usa el póster. |
| poster | asset | recomendado | Imagen vertical de la tarjeta (605×846, ~5:7). No hace falta si la obra solo está en "Anteriores" (lista de títulos). |
| director | text | | "Natalia Villamil". La tarjeta muestra "**{director_label}** {director}" (la etiqueta "Dirección:" / "Director:" sale de `site_config`). |
| status | **multi-option** (`options`): `distribution` / `in_progress` / `past` | sí | **Puede tener más de un estado.** La obra aparece automáticamente en cada sección que corresponda (En distribución, En proceso, Anteriores). |
| awards | bloks → `award_item` | | Galardones que se muestran debajo del título en el hero (máx. 3–4). |
| body | bloks → bloques de sección | | Resto de la página de detalle. |
| background | option: `primary` / `secondary` | | Igual que en `page`. Default `primary`. |
| seo_title / seo_description | text / textarea | | Pestaña SEO. |

Agrupación sugerida en pestañas: **Obra** (title, cover_image, poster, director, status, awards) · **Contenido** (body) · **Diseño** (background) · **SEO**.

> [!IMPORTANT]
> - Este content type agrega un componente `Production.js` que renderiza el **hero automático** (`ProductionHero`: cover_image + filtro + title + awards) y después el `body`. Es la única desviación de la guía base, que solo prevé `page`.
> - Hace falta un helper nuevo en `fields.mjs`: `options(values)` → `{ type: "options", ... }` (multi-option). El filtro de la API es `filter_query[status][in_array]=distribution`.

### `site_config`
Story única con lo global.

| Campo | Tipo | Requerido | Traducible | Notas |
|---|---|---|---|---|
| color_background_secondary | text (hex) | sí | | Fondo compartido de Bio / Asesorías (y de cualquier página con `background: secondary`). Default `#106669`. El fondo primario es **fijo** (`#0D1215`) y no se edita. |
| color_accent | text (hex) | sí | | Default `#92507E`. Títulos de sección, botón primario, palabras destacadas. |
| logo_text | text | sí | | "RC". Linkea a la home del idioma actual. |
| nav_links | bloks → `nav_link` | sí | ✔ | Portada, Bio, Producciones, Asesorías, Contacto. |
| director_label | text | | ✔ | "Dirección:" / "Director:" (tarjeta de obra). |
| form_success_message | text | | ✔ | "¡Gracias! Te respondo a la brevedad." |
| form_error_message | text | | ✔ | Mensaje si falla el envío. |

Pestañas: **Colores** · **Navegación** · **Textos de interfaz**.

> Los campos de color son `text` con validación por regex (`^#[0-9A-Fa-f]{6}$`). Si se prefiere un selector visual, se puede instalar la app oficial **Color Picker** de Storyblok y cambiar el tipo de campo, sin tocar los componentes.

---

## 2. Header + menú (layout global, no es bloque de página)
Barra superior fija con "RC" a la izquierda y el ícono de hamburguesa a la derecha. Al abrirla aparece un overlay a pantalla completa (fondo principal al 90% + `backdrop-filter: blur(25px)`) con los links grandes en Righteous 90px, el **selector de idioma** debajo y una ✕ para cerrar.

- Componentes: `src/components/layout/SiteHeader/` (Server) + `MenuOverlay` (`'use client'`, abre y cierra el menú) + `LanguageSwitcher`.
- Lee la story `config` en el idioma actual.
- El logo y el ícono usan `--color-foreground`, así que se adaptan solos a cada fondo.
- **Selector de idioma:** muestra el idioma al que se puede cambiar ("ENGLISH" en la versión en español, "ESPAÑOL" en la versión en inglés). Lleva a la misma página en el otro idioma y guarda la elección en una cookie (ver sección 7).

**Sub-bloque `nav_link`:**

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| label | text | sí | "Producciones" / "Productions". Traducible. |
| link | link | sí | Story interna. El prefijo de idioma (`/es` o `/en`) se agrega solo. |

> El diseño **no tiene footer**.

---

## 3. Bloques de sección

### 3.1. `hero_section` — Cabecera de la Portada
Cubre la primera pantalla (1512×970) con una foto de fondo y el título alineado a la derecha: "Romina Chepe" (Righteous ~139px) + bajada "La gestión como acto creativo" (Inter Bold 32px).

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| background_image | asset | sí | Cubre todo el bloque (`object-fit: cover`, con focus point de Storyblok). |
| title | text | sí | "Romina Chepe". El salto de línea lo resuelve el ancho del contenedor. |
| subtitle | text | | "La gestión como acto creativo". Traducible. |

> El hero de las producciones **no es este bloque**: lo arma `Production.js` con `cover_image`, `title` y `awards` de la obra. Los dos comparten estilos a través de un componente de UI `HeroLayout`.

### 3.2. `media_section` — Imagen / video
Imagen o video a todo el ancho del contenedor (por ejemplo, debajo del título en Bio y Asesorías). Se puede usar en cualquier página o producción. El render vive en el componente de UI reutilizable `ui/Media/Media.js`.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| image | asset (imagen) | | Sola, o como portada / respaldo del video. |
| video | asset (video) | | Opcional. MP4 (H.264), idealmente < 8 MB. |
| autoplay | boolean | | Default `true`: sin sonido, en bucle, solo mientras está en pantalla (en pausa / oculto con movimiento reducido). `false`: video con controles. |
| ratio | option: `3/2` / `16/9` / `4/5` / `1/1` / `original` | | Default `3/2` (1250×834 del diseño). |

### 3.3. `text_section` — Texto a dos columnas (título opcional)
El bloque más repetido del sitio: Portada (intro, **sin título**), Bio (×2, **sin título**), Asesorías ("Mi propio terreno", **con título**) y Producción ("Sinopsis", **con título**, seguido de un `buttons_section`).

En Figma el texto **fluye de una columna a la otra** (por ejemplo "…intentará, a través / de recuerdos…"). Por eso se modela como **un único Rich Text** que se divide con `column-count: 2` en CSS, no como dos campos.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | text | **no** | "Sinopsis", "Mi propio terreno" (Subtítulo, Righteous 56px). Si está vacío no se renderiza ni deja espacio. |
| text | richtext | sí | Mezcla regular y **negrita** (nombres de teatros, festivales, directores). |
| columns | option: `1` / `2` | | Default `2`. En mobile siempre 1. |

### 3.3.b. `buttons_section` — Botones
Bloque independiente con la botonera ("ME INTERESA" + "DESCARGAR DOSSIER" en Producción). Se puede poner debajo de cualquier sección: si no es el primer bloque de la página, queda pegado a la sección anterior (`--space-xl` en lugar del espacio entre secciones).

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| buttons | bloks → `button` | sí | **1 o 2 botones** (`maximum: 2`), cada uno con texto, link y variante editables. |

**Comportamiento de la botonera** (grilla de 2 columnas iguales, misma grilla que el texto a dos columnas):
- **2 botones:** uno en cada columna (como en el diseño: "ME INTERESA" + "DESCARGAR DOSSIER").
- **1 botón:** ocupa media fila y se alinea **a la derecha** (columna 2).
- Cada botón puede ser `primary` o `secondary` de forma independiente; pueden ser **los dos secundarios** (o los dos primarios).
- En mobile los botones se apilan a ancho completo.

### 3.4. `quote_image_section` — Frase destacada + imagen (Bio)
Recuadro con fondo translúcido (`--color-surface`): a la izquierda una frase gigante ("La gestión como acto creativo", Righteous 110px) con las últimas palabras en color de acento; a la derecha una foto vertical (565×766).

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| phrase | richtext | sí | Las palabras marcadas en **negrita** se muestran en `--color-accent` ("acto creativo"); la negrita no cambia el peso. |
| image | asset | sí | Foto vertical. |
| image_position | option: `right` / `left` | | Default `right`. |

### 3.5. `quote_section` — Cita de prensa grande (Producción)
Cita en Righteous 72px (estilo "Cita XL") y la fuente abajo a la derecha en versalitas con tracking.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| quote | textarea | sí | "Bella, conmovedora, con un nivel de actuación impecable…". Las comillas se agregan por CSS. |
| source | text | | "DIARIO LA NACIÓN". |

### 3.6. `gallery_section` — Carrusel de fotos (Producción)
Tira horizontal de imágenes de 692px de alto y ancho variable, que se sale del contenedor por la derecha, con flechas `< >` abajo a la derecha.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| images | multiasset | sí | Se respeta la proporción de cada imagen (alto fijo, ancho automático). |

> Interactividad: la sección es un Server Component y el carrusel (`Carousel`) es un componente `'use client'` en `components/ui/`, compartido con `testimonials_section`.

### 3.7. `credits_section` — Ficha técnica (Producción)
Título y filas de dos columnas (rol en negrita | nombres), separadas por una línea de 1px (`--color-foreground`).

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | text | | Default "Ficha técnica". |
| items | bloks → `credit_row` | sí | Dramaturgia, Traducción, Actúan, Escenografía… |

### 3.8. `press_section` — Recuadro "Prensa" (Producción, Asesorías)
Caja con borde de 1px: a la izquierda el título "Prensa" (Righteous 56px), un divisor vertical y a la derecha la lista de notas.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | text | | Default "Prensa". |
| items | bloks → `press_item` | sí | Una nota por ítem. |

### 3.9. `performances_section` — Histórico de funciones (Producción)
Lista de filas: año a la izquierda (Righteous 38px), sala a la derecha (Inter 20px), con una línea divisoria.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | text | | Default "Histórico de funciones". |
| items | bloks → `performance_row` | sí | |

### 3.10. `testimonials_section` — Testimonios en carrusel (Asesorías)
Dos tarjetas visibles por vez (fondo `--color-surface`) y flechas `< >` abajo a la derecha. Cada tarjeta tiene la cita, el nombre en negrita, el rol y una foto horizontal abajo.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | text | | No aparece en el diseño; opcional. |
| items | bloks → `testimonial_card` | sí | |

### 3.11. `productions_section` — Producciones (Portada y Producciones)
Lista **automáticamente** las stories `production` cuyo `status` **incluye** el estado elegido. Como una obra puede tener varios estados, puede aparecer en más de una sección.
- `grid`: grilla de 2 columnas con `ProductionCard` (póster + título + "Dirección: …"). Se usa en "En distribución" y "En proceso".
- `list`: lista de títulos (Righteous 38px) con línea divisoria. Se usa en "Anteriores".

En ambos layouts cada obra linkea a su página de detalle.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | text | sí | "En distribución", "En proceso", "Anteriores" (en `--color-accent`). |
| status | option: `distribution` / `in_progress` / `past` | sí | Filtro: `filter_query[status][in_array]={status}`. |
| layout | option: `grid` / `list` | sí | Default `grid`. |
| anchor_id | text | | Ej. `en-distribucion`. |

> El orden sigue el orden de las stories en la carpeta `producciones/` de Storyblok (se reordena arrastrando). Si no hay obras con ese estado, la sección no se muestra. La tarjeta es un componente de UI, no un bloque: sus datos salen de la story `production` en el idioma actual.

### 3.12. `contact_form_section` — Formulario de contacto (Producción, Asesorías, Contacto)
Título grande (Righteous 72px), campos "E-mail" y "Mensaje" con fondo `--color-surface` y el botón primario "ENVIAR" alineado a la derecha (media fila).

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| title | text | sí | "Me interesa esta obra" / "Hablemos de tu proyecto". |
| email_label | text | | Default "E-mail". |
| message_label | text | | Default "Mensaje". |
| button_text | text | | Default "ENVIAR". |
| anchor_id | text | | Default `contacto`. Destino de botones como "ME INTERESA" (`#contacto`). |

**Envío (Brevo):**
- El formulario (`ContactForm`, `'use client'`) envía a un Route Handler `src/app/api/contact/route.js`. Ese handler valida los datos (email válido, mensaje no vacío, campo *honeypot* anti-spam) y llama a la **API transaccional de Brevo** desde el servidor: `POST https://api.brevo.com/v3/smtp/email` con header `api-key`. La clave nunca llega al navegador.
- Destinatario: `CONTACT_EMAIL_TO` en `.env.local` (por ahora `ramirolandeo@gmail.com`).
- Remitente: `CONTACT_EMAIL_FROM`, que tiene que ser un **sender verificado en Brevo**.
- `replyTo` = el email que escribió el visitante, así se responde directo desde el correo.
- El asunto y el cuerpo llevan el origen del mensaje: título de la story (por ejemplo "Rota" o "Asesorías"), URL e idioma.
- Los mensajes de éxito y error salen de `site_config` (traducibles).

> [!NOTE]
> Sobre Brevo:
> - El plan gratuito permite **300 emails por día** y agrega la marca "Sent with Brevo". Sobra para un formulario de contacto.
> - Para empezar alcanza con verificar una casilla como remitente. Para que los mensajes no caigan en spam, conviene **autenticar el dominio** (DKIM / SPF / DMARC) cuando el sitio tenga dominio propio.
> - Se usa una **API key v3** (`xkeysib-…`), no la clave SMTP.
> - Opcional: también se puede guardar el contacto en una lista de Brevo (`POST /v3/contacts`) con un checkbox de consentimiento, para armar una base de contactos.

Variables de entorno nuevas (se agregan a `.env.example` en la Fase 1):

```bash
# ─── Formulario de contacto (Brevo) ─────────────────────────────────────────
# API key v3 de Brevo (SMTP & API → API Keys). Solo servidor, NUNCA con NEXT_PUBLIC_.
BREVO_API_KEY=
# Casilla que recibe los mensajes del formulario
CONTACT_EMAIL_TO=ramirolandeo@gmail.com
# Remitente: debe estar verificado como sender en Brevo
CONTACT_EMAIL_FROM=
CONTACT_EMAIL_FROM_NAME=Sitio Romina Chepe
# Opcional: lista de Brevo donde guardar los contactos
BREVO_LIST_ID=
```

---

## 4. Sub-bloques

### `button`
Reutilizable (va en `components/ui/`). Textos en mayúsculas, Inter Bold 18px, tracking 0.27em, alto 87px.

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| text | text | sí | "ME INTERESA", "DESCARGAR DOSSIER". Traducible. |
| link | link | sí | URL, story, ancla (`#contacto`) o **asset** (PDF del dossier). El helper `link()` debe habilitar `asset_link_type: true` y `allow_target_blank: true`. |
| variant | option: `primary` / `secondary` | | `primary`: fondo `--color-accent` y texto `--color-on-accent` (claro). `secondary`: transparente, borde de 1px y texto en `--color-foreground`. Default `primary`. |

### `award_item` (en `production.awards`)

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| icon | option: `trophy` / `medal` / `laurel` | sí | Íconos SVG fijos en `public/images/icons/` (los 3 del diseño), coloreados con `currentColor`. |
| text | text | sí | "Premio Dramaturgia Femenina del Instituto Nacional del Teatro" (Inter Medium 18px). |

### `credit_row` (en `credits_section`)

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| label | text | sí | "Dramaturgia" (negrita). |
| value | textarea | sí | "Ivor Martinić" / lista larga de elenco. |

### `press_item` (en `press_section`)

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| outlet | text | sí | "DIARIO CLARIN 2022" (medio + año). |
| headline | text | sí | Título de la nota; se muestra entre comillas. |
| link | link | | Link a la nota (opcional). |

### `performance_row` (en `performances_section`)

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| year | text | sí | "2024". |
| venue | text | sí | "Apacheta Sala Estudio". |

### `testimonial_card` (en `testimonials_section`)

| Campo | Tipo | Requerido | Notas |
|---|---|---|---|
| quote | textarea | sí | "Romina nos ayudó a delinear un plan…". |
| author_name | text | sí | "Macarena Garcia Lenzi" (negrita). |
| author_role | text | | "Autora / Directora de La Paciencia." |
| image | asset | | Foto horizontal (525×238). |

### `nav_link` (en `site_config`)
Ver sección 2.

---

## 5. Resumen de componentes a crear (Fase 3)

| Bloque Storyblok | Componente React | Carpeta | Interactivo |
|---|---|---|---|
| `page` | `Page` | `components/Page/` | |
| `production` (+ `award_item`) | `Production` + `ProductionHero` (+ `AwardItem`) | `components/Production/` | |
| `site_config` | `SiteHeader` + `MenuOverlay` + `LanguageSwitcher` + `ThemeStyles` | `components/layout/` | ✔ (menú) |
| `hero_section` | `HeroSection` | `sections/HeroSection/` | |
| `media_section` | `MediaSection` (+ `ui/Media`) | `sections/MediaSection/` | ✔ (video automático) |
| `text_section` | `TextSection` | `sections/TextSection/` | |
| `quote_image_section` | `QuoteImageSection` | `sections/QuoteImageSection/` | |
| `quote_section` | `QuoteSection` | `sections/QuoteSection/` | |
| `gallery_section` | `GallerySection` | `sections/GallerySection/` | ✔ (carrusel) |
| `credits_section` (+ `credit_row`) | `CreditsSection` (+ `CreditRow`) | `sections/CreditsSection/` | |
| `press_section` (+ `press_item`) | `PressSection` (+ `PressItem`) | `sections/PressSection/` | |
| `performances_section` (+ `performance_row`) | `PerformancesSection` (+ `PerformanceRow`) | `sections/PerformancesSection/` | |
| `testimonials_section` (+ `testimonial_card`) | `TestimonialsSection` (+ `TestimonialCard`) | `sections/TestimonialsSection/` | ✔ (carrusel) |
| `productions_section` | `ProductionsSection` (+ `ProductionCard`) | `sections/ProductionsSection/` | |
| `contact_form_section` | `ContactFormSection` (+ `ContactForm`) | `sections/ContactFormSection/` | ✔ (form) |
| `buttons_section` (+ `button`) | `ButtonsSection` (+ `Button`, `ButtonGroup`) | `sections/ButtonsSection/` + `ui/Button/` | |
| — | `Carousel`, `HeroLayout`, `Media`, `RichText` | `ui/` | ✔ (Carousel) |

Total: **3 content types, 13 bloques de sección, 7 sub-bloques.**

---

## 6. Colores, temas y contraste automático

### Principio
Ningún componente usa colores fijos. Todos consumen **variables semánticas**, que se calculan en el servidor a partir de `site_config` y del `background` de cada página:

| Variable semántica | Qué es | Cómo se obtiene |
|---|---|---|
| `--color-background` | Fondo de la página | `primary` → `--color-bg-primary` (fijo, `#0D1215`). `secondary` → `color_background_secondary` de `site_config`. |
| `--color-foreground` | Texto, bordes, líneas, íconos, logo | **Automático:** `#F5F3F4` (claro) o `#0D1215` (oscuro), según el que tenga mejor contraste con `--color-background`. |
| `--color-accent` | Títulos destacados, botón primario, palabras en negrita de frases | `color_accent` de `site_config`. |
| `--color-on-accent` | Texto sobre el acento (botón primario) | Claro `#F5F3F4`, como pidió el cliente. Se calcula con la misma regla de contraste por si el acento cambia a un tono muy claro. |
| `--color-surface` | Recuadros, tarjetas de testimonio, inputs | `color-mix(in srgb, var(--color-foreground) 20%, transparent)` (sobre fondos claros se oscurece y sobre oscuros se aclara, como en Figma). |
| `--color-border` | Bordes de 1px (Prensa, botón secundario, filas) | `var(--color-foreground)`. |

### Cálculo del contraste
- Helper `getContrastColor(hex)` en `src/lib/theme.js`: calcula la luminancia relativa (WCAG) del fondo y devuelve el color claro o el oscuro, el que tenga mayor ratio de contraste.
- Con los colores del diseño da: `#0D1215` → texto claro · `#106669` (petróleo) → texto claro · `#ACC18B` (verde) → texto oscuro. Coincide con Figma.
- `ThemeStyles` (Server Component en el layout) inyecta las variables editables (`--color-bg-secondary`, `--color-accent`, `--color-on-accent`) desde `site_config`. Cada `Page` / `Production` aplica `--color-background` y `--color-foreground` en su `<main>`, y el header usa las mismas variables.
- Si el editor carga un hex inválido o deja el campo vacío, se usan los valores por defecto de `globals.css`.

### Tokens base en `globals.css` (valores por defecto)

| Token | Valor | Uso |
|---|---|---|
| `--color-dark` | `#0D1215` | Fondo primario por defecto y texto oscuro de contraste. |
| `--color-light` | `#F5F3F4` | Texto claro de contraste. |
| `--color-bg-primary` | `#0D1215` | **Fijo**, no editable desde Storyblok. |
| `--color-bg-secondary` | `#106669` | Se pisa con `site_config.color_background_secondary`. |
| `--color-accent` | `#92507E` | Se pisa con `site_config.color_accent`. |
| `--color-overlay` | `rgba(5, 5, 5, 0.7)` | Filtro sobre la imagen del hero de producción (texto siempre claro encima). |
| `--color-menu-overlay` | `color-mix(in srgb, var(--color-bg-primary) 90%, transparent)` | Fondo del menú desplegable. |

> El hero de la Portada y el de producción tienen siempre texto claro, porque está sobre una foto con filtro, sin importar el fondo de la página.

---

## 7. Idiomas (español / inglés)

### En Storyblok
- **Settings → Internationalization:** idioma por defecto **español** y se agrega **inglés (`en`)**.
- **Traducción por campo** (*field-level translation*): una sola story por página, con los campos de texto marcados como `translatable: true` en el schema. Imágenes, colores, links y estructura son compartidos, así que no se duplica nada.
- Los helpers de `fields.mjs` marcan como traducibles por defecto `text`, `textarea` y `richtext`. Se desactiva donde no corresponde (hex de colores, `anchor_id`, `year`).
- Al pedir una story se envía `language: "en"` cuando corresponde. Lo que no esté traducido cae en el español.
- `push-stories.mjs` debe cargar el contenido en inglés con el sufijo `__i18n__en` en cada campo traducible (ej. `title__i18n__en`). El helper de contenido lo resuelve.

### Rutas: slug siempre en español
- El plan gratuito de Storyblok (Starter) incluye **2 idiomas** con traducción por campo, que es justo lo que se necesita (español + inglés). **No** incluye la app Translatable Slugs (plan Growth), así que el slug no se traduce: `/es/producciones/rota` ↔ `/en/producciones/rota`.
- El selector de idioma solo cambia el prefijo (`/es` ↔ `/en`) y mantiene el resto de la ruta. No hace falta ningún mapa de slugs.
- Los links internos (`nav_link`, `button`, tarjetas de producción) guardan la story en Storyblok, y `getLinkUrl(link, lang)` les antepone el prefijo del idioma actual.

> [!NOTE]
> Si más adelante el space pasa a un plan pago, se pueden sumar slugs traducidos (app Translatable Slugs) sin cambiar el modelo de bloques. Solo cambiarían `getLinkUrl` y el selector de idioma.

### En Next.js
- Rutas: `src/app/[lang]/[[...slug]]/page.js` en lugar de `src/app/[[...slug]]/page.js`. `lang` ∈ {`es`, `en`}; cualquier otro valor da 404. `/es` y `/en` (sin slug) cargan la story `home`.
- `<html lang>` dinámico y `alternates.languages` (hreflang `es` / `en` / `x-default`) en `generateMetadata` para SEO. Como el slug es el mismo, la URL alternativa es la misma ruta con el otro prefijo.
- **Detección automática** en `src/proxy.js` (el ex `middleware.js` de Next.js). Se aplica a cualquier URL **sin prefijo** de idioma (`/`, `/bio`…), que se redirige a `/es/...` o `/en/...`:
  1. Si hay cookie `NEXT_LOCALE` (elegida desde el menú) → se respeta siempre.
  2. Si no, por **región**: el header de país del hosting (`x-vercel-ip-country` en Vercel). Países de habla hispana → español; el resto → inglés.
  3. Si no hay país disponible → header `Accept-Language` del navegador.
  4. Si nada aplica → español.
- **Cambio manual:** `LanguageSwitcher` cambia el prefijo de la ruta actual (`/es/bio` ↔ `/en/bio`) y guarda `NEXT_LOCALE`, así la detección automática no vuelve a pisar la elección.

> [!NOTE]
> Esto agrega a la Fase 1 de la guía: la ruta `[lang]`, `src/proxy.js` y un `src/lib/i18n.js` (idiomas soportados, lista de países hispanohablantes, helpers de rutas). `fetchStory(slug, lang)` recibe el idioma.

---

## 8. Tipografía y espaciado (para `globals.css`)

### Tipografías
| Rol | Fuente | Variable | Uso |
|---|---|---|---|
| Display | **Righteous** (Regular 400) | `--font-display` | Títulos, subtítulos, citas, menú, logo "RC". |
| Sans | **Inter** (400 / 500 / 700) | `--font-sans` | Cuerpo, botones, etiquetas. |

Ambas están en `next/font/google`.

### Escala tipográfica (desktop = Figma a 1512px; mobile estimado)
| Token | Rango | Line-height | Uso |
|---|---|---|---|
| `--text-display` | 56 → 139px | 1 | Título del hero ("Romina Chepe", "Rota" ~108px). |
| `--text-xxl` | 48 → 110px | 1 | Título de página, frase de Bio. |
| `--text-xl` | 44 → 90px | 1 | Links del menú desplegable. |
| `--text-lg` | 36 → 72px | 1.2 | "Cita XL": citas, título de formulario, "Anteriores". |
| `--text-md` | 32 → 56px | 1 | "Subtítulo": títulos de sección. |
| `--text-sm` | 26 → 38px | 1 | Título de tarjeta, ítems de lista, años, logo. |
| `--text-lead` | 22 → 32px | 1.4 | Bajada del hero. |
| `--text-body` | 16 → 20px | 1.4 | "Body". |
| `--text-xs` | 14 → 18px | 1.6 | Botones (tracking 0.27em, mayúsculas), galardones, fuente de cita (tracking 0.2em). |

### Espaciado y layout
| Token | Valor | Notas |
|---|---|---|
| `--container-max` | 1250px | Ancho de contenido (márgenes de 131px a 1512px). |
| `--space-section` | ~120px (desktop) | Separación entre secciones. |
| `--space-lg` | 60px | Título → contenido de sección. |
| `--space-md` | 40px | Gap de grillas y padding de recuadros. |
| `--space-sm` | 20px | Gap entre columnas de texto / botones. |
| `--radius-*` | 0 | El diseño no usa bordes redondeados. |

---

## 9. Decisiones tomadas y pendientes

### Tomadas
1. ✅ Cada obra es una story `production` con estados múltiples. Aparece sola en En distribución / En proceso / Anteriores, y tiene `cover_image` para el hero (sin carga doble).
2. ✅ **Producciones** = Portada sin hero. **Contacto** = página con `contact_form_section`.
3. ✅ Formulario con **Brevo** (API transaccional); clave y destinatario en `.env` (`BREVO_API_KEY`, `CONTACT_EMAIL_TO=ramirolandeo@gmail.com`).
4. ✅ Sitio bilingüe (2 idiomas, incluidos en el plan gratuito de Storyblok) con detección automática por región / navegador y cambio manual desde el menú. URLs con prefijo `/es` o `/en` y **slug siempre en español** (`/en/producciones/rota`).
5. ✅ Fondo primario **fijo** (`#0D1215`). Solo el fondo secundario (Bio / Asesorías) se edita, en hexadecimal. Texto con contraste automático claro u oscuro, y botón primario con texto claro.
6. ✅ Texto a dos columnas con título opcional y 0–2 botones editables (1 botón → a la derecha; variantes libres, incluso dos secundarios).
7. ✅ Brevo con **dominio propio autenticado** (DKIM / SPF / DMARC). Remitente del tipo `no-reply@<dominio>` en `CONTACT_EMAIL_FROM`.
8. ✅ **Color de acento editable** en hexadecimal desde `site_config.color_accent` (default `#92507E`). El texto del botón primario (`--color-on-accent`) se mantiene claro y se recalcula solo si el acento elegido es muy claro.

### Pendientes
1. **Elemento circular sobre el primer afiche de la galería** (Ellipse 2 en Figma): parece un resto de edición. Se ignora, salvo que sea un recurso decorativo buscado.
2. **Diseño mobile:** no hay frames mobile; se adapta con criterio (columnas → 1, carruseles con swipe, tamaños fluidos).
