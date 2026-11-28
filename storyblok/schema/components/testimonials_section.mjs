import { text, bloks, withPos } from "../fields.mjs";

export default {
  name: "testimonials_section",
  display_name: "Testimonios",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    title: text({ display_name: "Título (opcional)" }),
    items: bloks(["testimonial_card"], { display_name: "Testimonios", required: true }),
  }),
};
