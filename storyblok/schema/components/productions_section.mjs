import { text, option, withPos } from "../fields.mjs";
import { STATUS_OPTIONS } from "./production.mjs";

export default {
  name: "productions_section",
  display_name: "Producciones (automático)",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    title: text({ display_name: "Título", required: true }),
    status: option(STATUS_OPTIONS, {
      display_name: "Estado a mostrar",
      default_value: "distribution",
      required: true,
      description: "Muestra automáticamente las producciones que tengan este estado.",
    }),
    layout: option(
      [
        { name: "Grilla con póster", value: "grid" },
        { name: "Lista de títulos", value: "list" },
      ],
      { display_name: "Diseño", default_value: "grid" }
    ),
    anchor_id: text({ display_name: "ID de ancla", translatable: false }),
  }),
};
