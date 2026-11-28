import { text, richtext, option, bloks, withPos } from "../fields.mjs";

export default {
  name: "text_section",
  display_name: "Texto (dos columnas)",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    title: text({ display_name: "Título (opcional)" }),
    text: richtext({ display_name: "Texto", required: true }),
    columns: option(
      [
        { name: "Dos columnas", value: "2" },
        { name: "Una columna", value: "1" },
      ],
      { display_name: "Columnas", default_value: "2" }
    ),
    buttons: bloks(["button"], {
      display_name: "Botones",
      maximum: 2,
      description: "0, 1 o 2 botones. Con uno solo, se ubica a la derecha.",
    }),
    anchor_id: text({ display_name: "ID de ancla", translatable: false }),
  }),
};
