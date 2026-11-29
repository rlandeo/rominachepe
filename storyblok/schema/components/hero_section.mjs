import { text, asset, video, withPos } from "../fields.mjs";

export default {
  name: "hero_section",
  display_name: "Hero (Portada)",
  is_root: false,
  is_nestable: true,
  schema: withPos({
    background_image: asset({
      display_name: "Imagen de fondo",
      description: "Si se carga un video, se muestra mientras carga y en dispositivos con movimiento reducido.",
      required: true,
    }),
    background_video: video({
      display_name: "Video de fondo",
      description: "Opcional. MP4 (H.264) sin audio, en loop, idealmente de menos de 8 MB.",
    }),
    title: text({ display_name: "Título", required: true, translatable: false }),
    subtitle: text({ display_name: "Bajada" }),
  }),
};
