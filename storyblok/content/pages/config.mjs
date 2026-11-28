import { blok, tr, storyLink } from "../helpers.mjs";

// Configuración global: colores, menú y textos de interfaz.
export default {
  name: "Configuración",
  slug: "config",
  content: blok("site_config", {
    color_background_secondary: "#106669",
    color_accent: "#92507E",
    logo_text: "RC",
    language_label: tr("ENGLISH", "ESPAÑOL"),
    director_label: tr("Dirección:", "Director:"),
    form_success_message: tr("¡Gracias! Te respondo a la brevedad.", "Thank you! I'll get back to you soon."),
    form_error_message: tr(
      "No se pudo enviar el mensaje. Intentá nuevamente.",
      "The message could not be sent. Please try again."
    ),
    nav_links: [
      blok("nav_link", { label: tr("Portada", "Home"), link: storyLink("home") }),
      blok("nav_link", { label: tr("Bio", "Bio"), link: storyLink("bio") }),
      blok("nav_link", { label: tr("Producciones", "Productions"), link: storyLink("producciones/") }),
      blok("nav_link", { label: tr("Asesorías", "Consulting"), link: storyLink("asesorias") }),
      blok("nav_link", { label: tr("Contacto", "Contact"), link: storyLink("contacto") }),
    ],
  }),
};
