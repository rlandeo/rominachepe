import { richtext, asset, option, withPos } from "../fields.mjs";

export default {
  name: "quote_image_section",
  display_name: "Frase + imagen",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    phrase: richtext({
      display_name: "Frase",
      required: true,
      description: "Las palabras en negrita se muestran en el color de acento.",
    }),
    image: asset({ display_name: "Imagen (vertical)", required: true }),
    image_position: option(
      [
        { name: "Derecha", value: "right" },
        { name: "Izquierda", value: "left" },
      ],
      { display_name: "Posición de la imagen", default_value: "right" }
    ),
  }),
};
