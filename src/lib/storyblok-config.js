// Opciones compartidas del cliente de Storyblok. `storyblokInit` se llama en dos sitios
// (`storyblok.js` y `storyblok-api.js`) y la última llamada reemplaza la instancia global,
// así que ambas deben usar exactamente la misma configuración.

// Identificador del deploy. Next incluye las cabeceras en la clave del Data Cache, así que
// esta cabecera da a cada deploy su propio espacio de caché: el build siempre pide el
// contenido actual a Storyblok en lugar de reutilizar respuestas cacheadas de deploys
// anteriores (el Data Cache de Vercel y el caché del build persisten entre deploys).
const DEPLOYMENT_ID =
  process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || "local";

export const STORYBLOK_API_OPTIONS = {
  region: process.env.NEXT_PUBLIC_STORYBLOK_REGION || "eu",
  headers: { "x-deployment-id": DEPLOYMENT_ID },
  // Sin esto el cliente recuerda en memoria (por instancia del servidor) el último `cv`
  // que vio y lo agrega a cada request. Como el `cv` forma parte de la URL, y la URL es la
  // clave del Data Cache de Next y del CDN de Storyblok, una instancia con un `cv` viejo
  // sigue sirviendo contenido viejo. El `cv` lo pasamos explícitamente en `storyblok-api.js`.
  cache: { cv: "manual" },
};
