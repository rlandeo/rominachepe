import { text, textarea, withPos } from "../fields.mjs";

export default {
  name: "credit_row",
  display_name: "Fila de ficha técnica",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    label: text({ display_name: "Rol", required: true }),
    value: textarea({ display_name: "Nombres", required: true, translatable: false }),
  }),
};
