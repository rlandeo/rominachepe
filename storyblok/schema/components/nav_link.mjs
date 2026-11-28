import { text, link, withPos } from "../fields.mjs";

export default {
  name: "nav_link",
  display_name: "Link del menú",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    label: text({ display_name: "Texto", required: true }),
    link: link({ display_name: "Destino", required: true }),
  }),
};
