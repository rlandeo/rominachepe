import { blok, tr, rt, bold, img } from "../helpers.mjs";

export const contactForm = (titleEs, titleEn) =>
  blok("contact_form_section", {
    title: tr(titleEs, titleEn),
    email_label: tr("E-mail", "E-mail"),
    message_label: tr("Mensaje", "Message"),
    button_text: tr("Enviar", "Send"),
    anchor_id: "contacto",
  });

const testimonial = (image) =>
  blok("testimonial_card", {
    quote: tr(
      "Romina nos ayudó a delinear un plan para incrementar la financiación del proyecto y nos asesoró en el diseño de la estrategia de circulación en festivales y en la organización de los materiales de postulación, para maximizar la elegibilidad de la obra.",
      "Romina helped us outline a plan to increase the project's funding and advised us on designing the festival touring strategy and organizing the application materials, to maximize the play's eligibility."
    ),
    author_name: "Macarena Garcia Lenzi",
    author_role: tr("Autora / Directora de La Paciencia.", "Author / Director of La Paciencia."),
    image,
  });

export const pressItems = [
  blok("press_item", {
    outlet: "DIARIO CLARIN 2022",
    headline: tr(
      "Mujeres productoras de teatro: abrirse paso en un mundo de varones",
      "Women theatre producers: making their way in a men's world"
    ),
  }),
  blok("press_item", {
    outlet: "PALENCIA 2024",
    headline: tr(
      "El otoño cultural se abre a la internalizacion con la cia argentina Romina Chepe",
      "The cultural autumn opens up to internationalization with the Argentine company of Romina Chepe"
    ),
  }),
];

export default {
  name: "Asesorías",
  slug: "asesorias",
  content: blok("page", {
    background: "secondary",
    seo_title: tr("Asesorías para proyectos teatrales", "Consulting for theatre projects"),
    seo_description: tr(
      "Acompañamiento estratégico, financiación y circulación de proyectos teatrales.",
      "Strategic support, funding and touring for theatre projects."
    ),
    body: [
      blok("page_header_section", {
        title: tr("Asesorías para proyectos teatrales", "Consulting for theatre projects"),
        image: img("romina-butacas.jpg", "Romina Chepe sentada en la platea de un teatro"),
      }),
      blok("text_section", {
        title: tr("Mi propio terreno", "My own ground"),
        columns: "2",
        text: tr(
          rt(
            "Romina Chepe es una gestora cultural y productora artística cuya trayectoria se define por la intersección entre la estrategia ejecutiva y una profunda sensibilidad artística. Con un enfoque especializado en la coordinación de contenidos y la apertura de mercados globales, su labor ha sido fundamental para la internacionalización de las artes escénicas argentinas.",
            [
              "En la actualidad, Romina vuelca su vasta experiencia en el acompañamiento estratégico de proyectos y el fortalecimiento de capacidades de gestión a través de asesorías y mentorías profesionales. ",
              bold("Su actividad actual encuentra su pulso vital en el teatro independiente"),
              ", donde aplica su visión experta para potenciar la creación contemporánea y autogestiva.",
            ]
          ),
          rt(
            "Romina Chepe is a cultural manager and artistic producer whose career is defined by the intersection of executive strategy and a deep artistic sensibility. With a focus on content coordination and opening global markets, her work has been key to the internationalization of the Argentine performing arts.",
            [
              "Today, Romina channels her extensive experience into the strategic support of projects and the strengthening of management skills through professional consulting and mentoring. ",
              bold("Her current work finds its pulse in independent theatre"),
              ", where she applies her expertise to boost contemporary, self-managed creation.",
            ]
          )
        ),
      }),
      blok("press_section", { title: tr("Prensa", "Press"), items: pressItems }),
      blok("testimonials_section", {
        items: [
          testimonial(img("testimonio-1.jpg", "Macarena Garcia Lenzi")),
          testimonial(img("testimonio-2.jpg", "Macarena Garcia Lenzi")),
        ],
      }),
      contactForm("Hablemos de tu proyecto", "Let's talk about your project"),
    ],
  }),
};
