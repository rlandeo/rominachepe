import { text, bloks, withPos } from "../fields.mjs";

export default {
  name: "credits_section",
  display_name: "Ficha técnica",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    title: text({ display_name: "Título", default_value: "Ficha técnica" }),
    items: bloks(["credit_row"], { display_name: "Filas", required: true }),
  }),
};
