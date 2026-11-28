import { blok, tr } from "../helpers.mjs";
import { contactForm } from "./asesorias.mjs";

export default {
  name: "Contacto",
  slug: "contacto",
  content: blok("page", {
    background: "primary",
    seo_title: tr("Contacto", "Contact"),
    body: [contactForm("Hablemos de tu proyecto", "Let's talk about your project")],
  }),
};
