import { blok, img } from "../helpers.mjs";
import { contactForm } from "./asesorias.mjs";

// Obras con datos de tarjeta del diseño. El contenido de detalle (sinopsis, ficha,
// galería…) se completa desde Storyblok con los mismos bloques que "Rota".
export const simpleProduction = ({ name, slug, poster, status }) => ({
  name,
  slug,
  folder: "producciones",
  content: blok("production", {
    title: name,
    ...(poster && { poster: img(poster, name), cover_image: img(poster, name) }),
    director: "Natalia Villamil",
    status,
    background: "primary",
    body: [contactForm("Me interesa esta obra", "I'm interested in this play")],
  }),
});

export default simpleProduction({
  name: "Respirar",
  slug: "respirar",
  poster: "poster-respirar.jpg",
  status: ["distribution", "in_progress", "past"],
});
