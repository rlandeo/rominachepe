import { text, textarea, asset, video, options, bloks, tab, background, withPos } from "../fields.mjs";
import { sectionNames } from "../index.mjs";

export const STATUS_OPTIONS = [
  { name: "En distribución", value: "distribution" },
  { name: "En proceso", value: "in_progress" },
  { name: "Anteriores", value: "past" },
];

export default {
  name: "production",
  display_name: "Producción",
  is_root: true,
  is_nestable: false,
  schema: withPos({
    title: text({ display_name: "Título", required: true }),
    cover_image: asset({
      display_name: "Imagen de portada",
      description: "Fondo del hero de la página de la obra (horizontal, mín. 1920px de ancho).",
    }),
    cover_video: video({
      display_name: "Video de portada",
      description:
        "Opcional. Reemplaza la imagen de portada en el hero (la imagen queda de respaldo). MP4 (H.264) sin audio, idealmente de menos de 8 MB.",
    }),
    poster: asset({
      display_name: "Póster",
      description: "Imagen vertical de la tarjeta en Portada / Producciones (proporción 5:7).",
    }),
    director: text({ display_name: "Dirección", translatable: false }),
    status: options(STATUS_OPTIONS, {
      display_name: "Estado",
      description: "Puede tener más de uno. Define en qué secciones aparece la obra.",
      required: true,
    }),
    awards: bloks(["award_item"], { display_name: "Galardones", maximum: 4 }),
    body: bloks(sectionNames.filter((n) => n !== "hero_section"), { display_name: "Secciones" }),
    background: background(),
    seo_title: text({ display_name: "Título SEO" }),
    seo_description: textarea({ display_name: "Descripción SEO" }),
    tab_content: tab("Contenido", ["body"]),
    tab_design: tab("Diseño", ["background"]),
    tab_seo: tab("SEO", ["seo_title", "seo_description"]),
  }),
};
