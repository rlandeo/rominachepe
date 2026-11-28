import { text, withPos } from "../fields.mjs";

export default {
  name: "contact_form_section",
  display_name: "Formulario de contacto",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    title: text({ display_name: "Título", required: true }),
    email_label: text({ display_name: "Etiqueta e-mail", default_value: "E-mail" }),
    message_label: text({ display_name: "Etiqueta mensaje", default_value: "Mensaje" }),
    button_text: text({ display_name: "Texto del botón", default_value: "Enviar" }),
    anchor_id: text({
      display_name: "ID de ancla",
      default_value: "contacto",
      translatable: false,
      description: "Para linkear desde botones: #contacto",
    }),
  }),
};
