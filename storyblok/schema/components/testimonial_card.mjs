import { text, textarea, asset, withPos } from "../fields.mjs";

export default {
  name: "testimonial_card",
  display_name: "Testimonio",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    quote: textarea({ display_name: "Testimonio", required: true }),
    author_name: text({ display_name: "Nombre", required: true, translatable: false }),
    author_role: text({ display_name: "Rol" }),
    image: asset({ display_name: "Foto (horizontal)" }),
  }),
};
