import { text, link, option, withPos } from "../fields.mjs";

export default {
  name: "button",
  display_name: "Botón",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    text: text({ display_name: "Texto", required: true }),
    link: link({ display_name: "Link", required: true }),
    variant: option(
      [
        { name: "Primario (color de acento)", value: "primary" },
        { name: "Secundario (solo borde)", value: "secondary" },
      ],
      { display_name: "Estilo", default_value: "primary" }
    ),
  }),
};
