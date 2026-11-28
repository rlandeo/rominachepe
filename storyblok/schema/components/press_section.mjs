import { text, bloks, withPos } from "../fields.mjs";

export default {
  name: "press_section",
  display_name: "Prensa",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    title: text({ display_name: "Título", default_value: "Prensa" }),
    items: bloks(["press_item"], { display_name: "Notas", required: true }),
  }),
};
