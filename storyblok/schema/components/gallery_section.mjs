import { multiasset, withPos } from "../fields.mjs";

export default {
  name: "gallery_section",
  display_name: "Galería de fotos",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    images: multiasset({ display_name: "Imágenes", required: true }),
  }),
};
