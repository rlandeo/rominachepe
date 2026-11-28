import { text, bloks, withPos } from "../fields.mjs";

export default {
  name: "performances_section",
  display_name: "Histórico de funciones",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    title: text({ display_name: "Título", default_value: "Histórico de funciones" }),
    items: bloks(["performance_row"], { display_name: "Funciones", required: true }),
  }),
};
