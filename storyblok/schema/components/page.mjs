import { text, textarea, bloks, tab, background, withPos } from "../fields.mjs";
import { sectionNames } from "../index.mjs";

export default {
  name: "page",
  display_name: "Página",
  is_root: true,
  is_nestable: false,
  schema: withPos({
    title: textarea({
      display_name: "Título (opcional)",
      description: "Título grande arriba de la página. Los saltos de línea se respetan.",
    }),
    body: bloks(sectionNames, { display_name: "Secciones" }),
    background: background(),
    seo_title: text({ display_name: "Título SEO" }),
    seo_description: textarea({ display_name: "Descripción SEO" }),
    tab_design: tab("Diseño", ["background"]),
    tab_seo: tab("SEO", ["seo_title", "seo_description"]),
  }),
};
