import { bloks, withPos } from "../fields.mjs";

export default {
  name: "buttons_section",
  display_name: "Botones",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    buttons: bloks(["button"], {
      display_name: "Botones",
      required: true,
      maximum: 2,
      description:
        "1 o 2 botones, en dos columnas iguales. Con uno solo, se ubica a la derecha. Debajo de otra sección queda pegado a ella.",
    }),
  }),
};
