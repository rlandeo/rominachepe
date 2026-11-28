import { blok, tr, rt, img } from "../helpers.mjs";

export const introText = rt(
  "Romina Chepe es una gestora cultural y productora artística cuya trayectoria se define por la intersección entre la estrategia ejecutiva y una profunda sensibilidad artística. Con un enfoque especializado en la coordinación de contenidos y la apertura de mercados globales, su labor ha sido fundamental para la internacionalización de las artes escénicas argentinas."
);

export const introTextEn = rt(
  "Romina Chepe is a cultural manager and artistic producer whose career is defined by the intersection of executive strategy and a deep artistic sensibility. With a focus on content coordination and opening global markets, her work has been key to the internationalization of the Argentine performing arts."
);

export const productionSections = (anchorPrefix = "") => [
  blok("productions_section", {
    title: tr("En distribución", "On tour"),
    status: "distribution",
    layout: "grid",
    anchor_id: `${anchorPrefix}en-distribucion`,
  }),
  blok("productions_section", {
    title: tr("En proceso", "In progress"),
    status: "in_progress",
    layout: "grid",
    anchor_id: `${anchorPrefix}en-proceso`,
  }),
  blok("productions_section", {
    title: tr("Anteriores", "Previous"),
    status: "past",
    layout: "list",
    anchor_id: `${anchorPrefix}anteriores`,
  }),
];

export default {
  name: "Portada",
  slug: "home",
  content: blok("page", {
    background: "primary",
    seo_title: tr("Romina Chepe · Productora artística y gestora cultural", "Romina Chepe · Artistic producer and cultural manager"),
    seo_description: tr(
      "Producción artística, gestión cultural y asesorías para proyectos teatrales.",
      "Artistic production, cultural management and consulting for theatre projects."
    ),
    body: [
      blok("hero_section", {
        background_image: img("hero-romina.jpg", "Romina Chepe"),
        title: "Romina Chepe",
        subtitle: tr("La gestión como acto creativo", "Management as a creative act"),
      }),
      blok("text_section", {
        text: tr(introText, introTextEn),
        columns: "2",
      }),
      ...productionSections(),
    ],
  }),
};
