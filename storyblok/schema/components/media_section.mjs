import { asset, video, boolean, option, withPos } from "../fields.mjs";

export default {
  name: "media_section",
  display_name: "Imagen / video",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    image: asset({
      display_name: "Imagen",
      description: "Si también hay video, se usa como portada mientras carga y como respaldo.",
    }),
    video: video({
      display_name: "Video (opcional)",
      description: "Reemplaza a la imagen. MP4 (H.264), idealmente de menos de 8 MB.",
    }),
    autoplay: boolean({
      display_name: "Reproducción automática",
      default_value: true,
      description:
        "Activado: el video se reproduce solo, sin sonido y en bucle. Desactivado: se muestra con controles (play, volumen, pantalla completa).",
    }),
    ratio: option(
      [
        { name: "Horizontal (3:2)", value: "3/2" },
        { name: "Panorámica (16:9)", value: "16/9" },
        { name: "Vertical (4:5)", value: "4/5" },
        { name: "Cuadrada (1:1)", value: "1/1" },
        { name: "Original", value: "original" },
      ],
      { display_name: "Proporción", default_value: "3/2" }
    ),
  }),
};
