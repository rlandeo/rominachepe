import { text, hexColor, bloks, tab, withPos } from "../fields.mjs";

export default {
  name: "site_config",
  display_name: "Configuración del sitio",
  is_root: true,
  is_nestable: false,
  schema: withPos({
    color_background_secondary: hexColor({
      display_name: "Fondo secundario (Bio / Asesorías)",
      default_value: "#106669",
      required: true,
    }),
    color_accent: hexColor({
      display_name: "Color de acento",
      default_value: "#92507E",
      required: true,
    }),
    logo_text: text({ display_name: "Logo (texto)", default_value: "RC", translatable: false }),
    nav_links: bloks(["nav_link"], { display_name: "Menú" }),
    language_label: text({
      display_name: "Selector de idioma",
      description: "Texto del link al otro idioma: ENGLISH (en español) / ESPAÑOL (en inglés).",
    }),
    director_label: text({ display_name: "Etiqueta de dirección", default_value: "Dirección:" }),
    form_success_message: text({ display_name: "Formulario: mensaje de éxito" }),
    form_error_message: text({ display_name: "Formulario: mensaje de error" }),
    tab_colors: tab("Colores", ["color_background_secondary", "color_accent"]),
    tab_nav: tab("Navegación", ["logo_text", "nav_links", "language_label"]),
    tab_texts: tab("Textos de interfaz", ["director_label", "form_success_message", "form_error_message"]),
  }),
};
