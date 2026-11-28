# Análisis de Bloques y Variables para Storyblok
**Proyecto:** Micrositio "Somos Buscadoras"

Este documento detalla la estructura sugerida para modelar los bloques en Storyblok a partir del diseño suministrado. Se tiene en cuenta la necesidad de personalización de fondos, imágenes, y el uso indispensable de **campos Rich Text** para aquellos textos que combinan diferentes tipografías, negritas o itálicas (como las palabras sueltas en tipografía "script" o manuscrita).

---

## 1. Hero Section (Cabecera)
El bloque principal en la parte superior con el título de "La comunidad de Buscadoras...".

**Nombre del Bloque:** `hero_section`
**Variables:**

- `tagline` *(Text)*: Texto pequeño superior ("Una nueva forma de aprender y conectar").
- `title` *(Rich Text)*: Título principal. Permite resaltar palabras como "inteligentes" y darles estilos mediante etiquetas HTML.
- `stickers` *(Asset - Array)*: Imágenes flotantes tipo decoración (reloj, ticket, estrellas).
- `button_text` *(Text)*: Texto del botón ("QUIERO SUMARME").
- `button_link` *(Link)*: Enlace del botón.
- `marquee_text` *(Text)*: Texto para la cinta desplazable (marquee) inferior con viñetas.

---

## 2. Sección Tarjetas de Desarrollo (Fondo Azul)
Sección "Espacios para desarrollarte", compuesta con un título centrado y tarjetas apiladas que intercalan imagen y texto.

**Nombre del Bloque:** `features_section`
**Variables:**
- `background_color` *(Color)*: Color de fondo general.
- `tag` *(Text)*: Pequeña etiqueta superior (ej. "COMUNIDAD").
- `title` *(Rich Text)*: Título principal (para formatear "desarrollarte" como HTML).
- `subtitle` *(Rich Text)*: Bajada del título.
- `cards` *(Blocks)*: Lista de bloques anidados `feature_card`.

**Sub-bloque `feature_card`:**
- `image` *(Asset)*: Foto principal de la tarjeta.
- `layout_orientation` *(Option)*: Opciones `image_left` o `image_right` para alternar el diseño visual.
- `tag` *(Text)*: Etiqueta pequeña superior en la tarjeta (ej. "MÁS INFO").
- `title` *(Rich Text)*: Título interno de la tarjeta.
- `description` *(Rich Text)*: Breve descripción.

---

## 3. Testimonios ("En primera persona")
Grilla de recuadros con fotos y descripciones de usuarias/colaboradoras.

**Nombre del Bloque:** `testimonials_section`
**Variables:**

- `title` *(Rich Text)*: Título (ej. "En primera persona").
- `stickers` *(Asset - Array)*: Stickers o gráficos complementarios flotantes alrededor del título.
- `testimonials` *(Blocks)*: Lista de bloques `testimonial_card`.

**Sub-bloque `testimonial_card`:**
- `image` *(Asset)*: Foto (con el recorte vertical).
- `description` *(Rich Text)*: Cita o texto descriptivo en la base de la foto.

---

## 4. Sección Talleres (Fondo Rosa oscuro)
Tres tarjetas verticales de contenido principal o servicios, cada una con un ícono.

**Nombre del Bloque:** `workshops_section`
**Variables:**
- `background_color` *(Color)*: Selector para el fondo de toda la franja.
- `items` *(Blocks)*: Lista de bloques anidados `workshop_card`.

**Sub-bloque `workshop_card`:**
- `image` *(Asset)*: Ilustración pequeña o ícono.
- `title` *(Text)*: Título de la tarjeta (ej. "Regalo al mundo").
- `description` *(Rich Text)*: Detalle en el interior.
- `button_text` *(Text)*: Botón CTAs internos ("VER MÁS").
- `button_link` *(Link)*: Vínculo del botón de la respectiva tarjeta.

---

## 5. Plataforma de Desarrollo (Pilares)
Sección clara con 4 emblemas o pilares circulares.

**Nombre del Bloque:** `pillars_section`
**Variables:**

- `title` *(Rich Text)*: Título (con etiquetas HTML para englobar "desarrollo femenino" en un span o estilo pastilla fondo rosa).
- `subtitle` *(Rich Text)*: Descripción breve bajo el título.
- `pillars` *(Blocks)*: Lista de sub-bloques `pillar_item`.

**Sub-bloque `pillar_item`:**
- `icon` *(Asset)*: Ilustración lineal central en el item.
- `title` *(Text)*: Nombre del pilar (ej. "Comunidad").
- `description` *(Rich Text)*: Texto bajada en el pilar.

---

## 6. Sección Autoras / Presentación (Fondo Amarillo)
Banda que presenta a "Sole y Flor".

**Nombre del Bloque:** `authors_section`
**Variables:**
- `background_color` *(Color)*: Color de fondo amarillo.
- `tag` *(Text)*: "AUTORAS".
- `image` *(Asset)*: Foto principal a la izquierda.
- `stickers` *(Asset - Array)*: Gráficos de adorno (ticket flotante sobre la foto).
- `title` *(Rich Text)*: Título ("¡Hola! Somos...").
- `description` *(Rich Text)*: Párrafo de redacción.

---

## 7. Llamado a la Acción (CTA / Lista de espera)
Bloque de texto centrado llamando al registro.

**Nombre del Bloque:** `cta_waitlist_section`
**Variables:**

- `title` *(Rich Text)*: Título ("Unite a la lista de espera", con "Unite" en otra tipografía).
- `subtitle` *(Rich Text)*: Bajada o texto de invitación.
- `button_text` *(Text)*: "QUIERO SUMARME A LA LISTA".
- `button_link` *(Link)*: Enlace del CTA.
- `stickers` *(Asset - Array)*: Íconos sueltos tipo stickers para el área de texto.

---

## 8. Sección Podcast (#LADOB)
Banner extendido destacando los contenidos del podcast.

**Nombre del Bloque:** `podcast_section`
**Variables:**

- `character_image` *(Asset)*: Foto retrato de la persona con auriculares.
- `title` *(Rich Text)*: Título gigante combinando fuentes.
- `left_tagline` *(Text)*: Etiqueta pequeña a la izquierda.
- `right_tagline` *(Text)*: Etiqueta pequeña bordeada a la derecha ("45 min").
- `link` *(Link)*: Link global (o botón) hacia Spotify o la plataforma seleccionada.

---

## 9. Suscripción al Newsletter
Un formulario a la izquierda y celular a la derecha, con componentes flotantes.

**Nombre del Bloque:** `newsletter_section`
**Variables:**
- 
- `title` *(Rich Text)*: "¡Sumate al newsletter...".
- `description` *(Rich Text)*: Detalle.
- `image` *(Asset)*: Imagen base del celular.


---

## 10. Social Gallery (Instagram)
Franja tipo feed oscuro. 

**Nombre del Bloque:** `social_gallery_section`
**Variables:**

- `title` *(Rich Text)*: Título "Unite a nuestra comunidad".
- `button_text` *(Text)*: Botón rosa central con icono de instagram.
- `button_link` *(Link)*: Enlace al Instagram.
- `social_posts` *(array de objetos con imagen, title, alt y url)*: Cada imagen tiene su propia url, alt, titulo e img.
- `phrase`*(Rich Text)*: Frase motivadora

---

## 11. Footer Prominente
Banda de cierre con texto decorativo de lado a lado.

**Nombre del Bloque:** `footer_section`
**Variables:**
- `background_color` *(Color)*: Color (Bordeaux o Marrón rojizo).
- `giant_text` *(Rich Text o Text)*: "La verdad se construye entre todas" (puede requerir comportamiento marquee o texto muy grande).
- `footer_links` *(Blocks / Enlaces)*: Lista de pequeños enlaces inferiores e informativos.
