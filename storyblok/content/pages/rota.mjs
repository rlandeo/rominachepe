import { blok, tr, rt, img, anchor } from "../helpers.mjs";
import { contactForm, pressItems } from "./asesorias.mjs";

const credit = (labelEs, labelEn, value) => blok("credit_row", { label: tr(labelEs, labelEn), value });

export default {
  name: "Rota",
  slug: "rota",
  folder: "producciones",
  content: blok("production", {
    title: "Rota",
    cover_image: img("rota-cover.jpg", "Escena de Rota"),
    poster: img("poster-rota.jpg", "Rota"),
    director: "Natalia Villamil",
    status: ["distribution", "in_progress", "past"],
    background: "primary",
    seo_description: tr(
      "ROTA narra en primera persona el derrotero de una madre que trata de reconstruir su vida.",
      "ROTA tells, in the first person, the journey of a mother trying to rebuild her life."
    ),
    awards: [
      blok("award_item", {
        icon: "trophy",
        text: tr(
          "Premio Dramaturgia Femenina del Instituto Nacional del Teatro",
          "Women's Playwriting Award, Instituto Nacional del Teatro"
        ),
      }),
      blok("award_item", {
        icon: "medal",
        text: tr(
          "Premio Dramaturgia Femenina del Instituto Nacional del Teatro",
          "Women's Playwriting Award, Instituto Nacional del Teatro"
        ),
      }),
      blok("award_item", {
        icon: "laurel",
        text: tr(
          "Premio trayectoria Gobierno de la Ciudad de Buenos Aires - 2025",
          "Career Award, Government of the City of Buenos Aires - 2025"
        ),
      }),
    ],
    body: [
      blok("text_section", {
        title: tr("Sinopsis", "Synopsis"),
        columns: "2",
        text: tr(
          rt(
            "ROTA narra en primera persona el derrotero de una madre que trata de reconstruir su vida luego de esa tragedia que la rompió para siempre. Con lenguaje poético y descarnado intentará, a través de recuerdos y palabras, elaborar el duelo de ser la madre de un monstruo y así poder convertirse en una mujer capaz de transformarlo todo."
          ),
          rt(
            "ROTA tells, in the first person, the journey of a mother trying to rebuild her life after the tragedy that broke her forever. With poetic, raw language she will try, through memories and words, to work through the grief of being the mother of a monster and thus become a woman capable of transforming everything."
          )
        ),
      }),
      blok("buttons_section", {
        buttons: [
          blok("button", { text: tr("Me interesa", "I'm interested"), link: anchor("contacto"), variant: "primary" }),
          blok("button", { text: tr("Descargar dossier", "Download press kit"), link: anchor("contacto"), variant: "secondary" }),
        ],
      }),
      blok("quote_section", {
        quote: tr(
          "Bella, conmovedora, con un nivel de actuación impecable, con una dirección brillante.",
          "Beautiful, moving, with flawless acting and brilliant direction."
        ),
        source: "DIARIO LA NACIÓN",
      }),
      blok("gallery_section", {
        images: [
          img("rota-afiche.jpg", "Afiche de Rota"),
          img("rota-cover.jpg", "Escena de Rota"),
          img("rota-galeria-2.jpg", "Escena de Rota"),
          img("rota-galeria-3.jpg", "Escena de Rota"),
        ],
      }),
      blok("credits_section", {
        title: tr("Ficha técnica", "Credits"),
        items: [
          credit("Dramaturgia", "Playwright", "Ivor Martinić"),
          credit("Traducción", "Translation", "Nikolina Zidek"),
          credit(
            "Actúan",
            "Cast",
            "Aldo Alessandrini, Antonio Bax, Luis Blanco, Pochi Ducasse, Paula Fernandez Mbarak, Julia Gárriz, Alejandro Guerscovich, Clarisa Korovsky, Romina Padoan, Juan Andrés Romanazzi, Muriel Sago"
          ),
          credit("Escenografía", "Set design", "Alberto Albelda"),
          credit("Diseño de luces", "Lighting design", "David Seldes"),
          credit("Asistencia de dirección", "Assistant direction", "Catalina Napolitano"),
          credit("Arreglos musicales", "Musical arrangements", "Francisco Casares"),
          credit("Producción", "Production", "Romina Chepe"),
          credit("Director asistente", "Assistant director", "Julieta Abriola"),
          credit("Dirección", "Director", "Guillermo Cacace"),
        ],
      }),
      blok("press_section", { title: tr("Prensa", "Press"), items: pressItems }),
      blok("performances_section", {
        title: tr("Histórico de funciones", "Performance history"),
        items: [
          blok("performance_row", { year: "2024", venue: "Apacheta Sala Estudio" }),
          blok("performance_row", { year: "2024", venue: "Apacheta Sala Estudio" }),
          blok("performance_row", { year: "2024", venue: "Apacheta Sala Estudio" }),
        ],
      }),
      contactForm("Me interesa esta obra", "I'm interested in this play"),
    ],
  }),
};
