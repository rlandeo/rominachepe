import { blok, tr } from "../helpers.mjs";
import { introText, introTextEn, productionSections } from "./home.mjs";

// Página de inicio de la carpeta producciones/ → /es/producciones (Portada sin hero)
export default {
  name: "Producciones",
  slug: "index",
  folder: "producciones",
  startpage: true,
  content: blok("page", {
    title: tr("Producciones", "Productions"),
    background: "primary",
    seo_title: tr("Producciones", "Productions"),
    body: [
      blok("text_section", { text: tr(introText, introTextEn), columns: "2" }),
      ...productionSections(),
    ],
  }),
};
