import { blok, tr, rt, bold, br, img } from "../helpers.mjs";

export default {
  name: "Bio",
  slug: "bio",
  content: blok("page", {
    background: "secondary",
    seo_title: tr("Bio", "Bio"),
    seo_description: tr(
      "Romina Chepe, productora artística y gestora cultural.",
      "Romina Chepe, artistic producer and cultural manager."
    ),
    body: [
      blok("page_header_section", {
        title: tr("Productora artística\ny gestora cultural", "Artistic producer\nand cultural manager"),
        image: img("romina-butacas.jpg", "Romina Chepe sentada en la platea de un teatro"),
      }),
      blok("text_section", {
        columns: "2",
        text: tr(
          rt(
            [
              bold("Romina Chepe es una gestora cultural y productora artística"),
              " cuya trayectoria se define por la intersección entre la estrategia ejecutiva y una profunda sensibilidad artística. Con un enfoque especializado en la coordinación de contenidos y la apertura de mercados globales, su labor ha sido fundamental para la internacionalización de las artes escénicas argentinas.",
            ],
            "En la actualidad, Romina vuelca su vasta experiencia en el acompañamiento estratégico de proyectos y el fortalecimiento de capacidades de gestión a través de asesorías y mentorías profesionales.",
            [
              bold("Su actividad actual encuentra su pulso vital en el teatro independiente"),
              ", donde aplica su visión experta para potenciar la creación contemporánea y autogestiva.",
              br(),
              "Su sólido recorrido en la Gestión Pública e Institucional incluye roles de alta responsabilidad, habiéndose desempeñado como Coordinadora de Contenidos Artísticos y de Producción del Teatro Nacional Cervantes (2020-2021) y, más recientemente, como Asesora de Gestión para la Casa Nacional del Bicentenario (2023).",
            ]
          ),
          rt(
            [
              bold("Romina Chepe is a cultural manager and artistic producer"),
              " whose career is defined by the intersection of executive strategy and a deep artistic sensibility. With a focus on content coordination and opening global markets, her work has been key to the internationalization of the Argentine performing arts.",
            ],
            "Today, Romina channels her extensive experience into the strategic support of projects and the strengthening of management skills through professional consulting and mentoring.",
            [
              bold("Her current work finds its pulse in independent theatre"),
              ", where she applies her expertise to boost contemporary, self-managed creation.",
              br(),
              "Her solid track record in public and institutional management includes senior roles such as Coordinator of Artistic Content and Production at the Teatro Nacional Cervantes (2020-2021) and, more recently, Management Advisor to the Casa Nacional del Bicentenario (2023).",
            ]
          )
        ),
      }),
      blok("quote_image_section", {
        phrase: tr(
          rt("La gestión como ", bold("acto creativo")),
          rt("Management as a ", bold("creative act"))
        ),
        image: img("bio-retrato.jpg", "Retrato de Romina Chepe"),
        image_position: "right",
      }),
      blok("text_section", {
        columns: "2",
        text: tr(
          rt(
            [
              "En el ámbito comercial, lideró espacios clave para la vanguardia y el patrimonio cultural, ejerciendo la gerencia del ",
              bold("Teatro Metropolitan"),
              " (2007-2012) y la gerencia general del ",
              bold("Teatro Picadero"),
              ".",
            ],
            [
              "Como productora artística, ha diseñado la arquitectura de producción para directores referentes de la escena actual, tales como ",
              bold("Guillermo Cacace"),
              " (Gaviota, Mi hijo solo camina un poco más lento), ",
              bold("Pilar Ruiz"),
              " (Respirar, Suyay), ",
              bold("Franco Verdoia"),
              " (Matar a un elefante), ",
              bold("Marian Obersztern"),
              ", ",
              bold("Laura Yusem"),
              " y ",
              bold("Alejandro Tantanian"),
              ".",
            ],
            "Entre sus trabajos destaca la producción de piezas fundamentales de la dramaturgia contemporánea como La Enamorada de Santiago Loza, protagonizada por Julieta Venegas.",
            [
              "Su proyección internacional se consolida mediante una participación activa en nodos de intercambio profesional de prestigio mundial, incluyendo el ",
              bold("MICA"),
              " (Argentina), el ",
              bold("FIB de Bogotá"),
              " (Colombia), ",
              bold("Santiago a Mil"),
              " (Chile) y ",
              bold("Mercartes"),
              " (España). Las producciones bajo su firma han circulado por los festivales más exigentes del globo, desde el ",
              bold("BAM - Brooklyn Academy of Music"),
              " en Nueva York y los ",
              bold("Teatros del Canal"),
              " en Madrid, hasta encuentros internacionales en Viena, Montpellier, Rumania, Rusia, Países Bajos, Portugal y diversas ciudades de Brasil y España.",
            ]
          ),
          rt(
            [
              "In the commercial field, she led key venues for the avant-garde and cultural heritage, managing the ",
              bold("Teatro Metropolitan"),
              " (2007-2012) and serving as general manager of the ",
              bold("Teatro Picadero"),
              ".",
            ],
            [
              "As an artistic producer, she has designed the production architecture for leading directors of today's scene, such as ",
              bold("Guillermo Cacace"),
              " (Gaviota, Mi hijo solo camina un poco más lento), ",
              bold("Pilar Ruiz"),
              " (Respirar, Suyay), ",
              bold("Franco Verdoia"),
              " (Matar a un elefante), ",
              bold("Marian Obersztern"),
              ", ",
              bold("Laura Yusem"),
              " and ",
              bold("Alejandro Tantanian"),
              ".",
            ],
            "Her work includes the production of key pieces of contemporary playwriting such as La Enamorada by Santiago Loza, starring Julieta Venegas.",
            [
              "Her international reach is strengthened by active participation in world-renowned professional exchange hubs, including ",
              bold("MICA"),
              " (Argentina), ",
              bold("FIB Bogotá"),
              " (Colombia), ",
              bold("Santiago a Mil"),
              " (Chile) and ",
              bold("Mercartes"),
              " (Spain). Productions under her name have toured the most demanding festivals in the world, from ",
              bold("BAM - Brooklyn Academy of Music"),
              " in New York and ",
              bold("Teatros del Canal"),
              " in Madrid, to international gatherings in Vienna, Montpellier, Romania, Russia, the Netherlands, Portugal and several cities in Brazil and Spain.",
            ]
          )
        ),
      }),
    ],
  }),
};
