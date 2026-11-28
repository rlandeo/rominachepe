import { text, textarea, withPos } from "../fields.mjs";

export default {
  name: "quote_section",
  display_name: "Cita destacada",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    quote: textarea({ display_name: "Cita (sin comillas)", required: true }),
    source: text({ display_name: "Fuente" }),
  }),
};
