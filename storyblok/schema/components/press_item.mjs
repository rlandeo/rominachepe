import { text, link, withPos } from "../fields.mjs";

export default {
  name: "press_item",
  display_name: "Nota de prensa",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    outlet: text({ display_name: "Medio y año", required: true, translatable: false }),
    headline: text({ display_name: "Título de la nota", required: true }),
    link: link({ display_name: "Link a la nota" }),
  }),
};
