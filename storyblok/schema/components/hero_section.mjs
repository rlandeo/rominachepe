import { text, asset, withPos } from "../fields.mjs";

export default {
  name: "hero_section",
  display_name: "Hero (Portada)",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    background_image: asset({ display_name: "Imagen de fondo", required: true }),
    title: text({ display_name: "Título", required: true, translatable: false }),
    subtitle: text({ display_name: "Bajada" }),
  }),
};
