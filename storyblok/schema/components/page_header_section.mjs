import { textarea, asset, withPos } from "../fields.mjs";

export default {
  name: "page_header_section",
  display_name: "Encabezado de página",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    title: textarea({
      display_name: "Título",
      required: true,
      description: "Los saltos de línea se respetan.",
    }),
    image: asset({ display_name: "Imagen" }),
  }),
};
