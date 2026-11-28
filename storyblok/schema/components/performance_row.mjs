import { text, withPos } from "../fields.mjs";

export default {
  name: "performance_row",
  display_name: "Función",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    year: text({ display_name: "Año", required: true, translatable: false }),
    venue: text({ display_name: "Sala", required: true, translatable: false }),
  }),
};
