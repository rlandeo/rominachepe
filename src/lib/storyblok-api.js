import { apiPlugin, storyblokInit } from "@storyblok/react/rsc";
import { draftMode } from "next/headers";
import { sbLanguage } from "@/lib/i18n";
import { STORYBLOK_API_OPTIONS } from "@/lib/storyblok-config";

// Cliente de la Content Delivery API (cada storyblokInit reemplaza la instancia global).
// El registro de componentes vive en `@/lib/storyblok`.
const getApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  apiOptions: { ...STORYBLOK_API_OPTIONS },
});

export const CACHE_TAG = "storyblok";

async function getVersion() {
  try {
    const { isEnabled } = await draftMode();
    if (isEnabled) return "draft";
  } catch {
    // fuera de un request (por ejemplo en el render del live editing)
  }
  return process.env.STORYBLOK_VERSION === "draft" ? "draft" : "published";
}

// Versión actual del contenido publicado (`cv`). Cambia cada vez que se publica algo.
// Se cachea con el mismo tag que el contenido: el webhook la invalida junto con todo lo
// demás. `revalidate` es una red de seguridad por si el webhook falla o no llega.
const CV_REVALIDATE_SECONDS = 60;

async function getCacheVersion() {
  try {
    const { data } = await getApi().get("cdn/spaces/me", {}, {
      cache: "force-cache",
      next: { tags: [CACHE_TAG], revalidate: CV_REVALIDATE_SECONDS },
    });
    return data?.space?.version || undefined;
  } catch {
    return undefined;
  }
}

async function sbGet(path, params = {}, { forceDraft = false } = {}) {
  if (!process.env.NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN) return null;
  const version = forceDraft ? "draft" : await getVersion();

  if (version === "draft") {
    const { data } = await getApi().get(path, { version, ...params }, { cache: "no-store" });
    return data;
  }

  // Con el `cv` actual en la URL, cada publicación genera URLs nuevas: el contenido de un
  // `cv` dado no cambia nunca, así que se puede cachear indefinidamente sin quedar viejo.
  const cv = await getCacheVersion();
  const { data } = await getApi().get(
    path,
    { version, ...params, ...(cv ? { cv } : {}) },
    { cache: "force-cache", next: { tags: [CACHE_TAG] } }
  );
  return data;
}

// Story por slug ("home", "producciones/rota") en el idioma pedido.
// Si no existe, prueba con "/" final: así responde la página de inicio de una carpeta
// (por ejemplo "producciones" → startpage de la carpeta producciones/).
export async function fetchStory(slug, lang, options) {
  const params = { language: sbLanguage(lang) };
  for (const candidate of slug.endsWith("/") ? [slug] : [slug, `${slug}/`]) {
    try {
      const data = await sbGet(`cdn/stories/${candidate}`, params, options);
      if (data?.story) return data.story;
    } catch (err) {
      if (err?.status === 401 && options?.forceDraft) {
        console.warn(
          "[storyblok] 401 al pedir versión draft: usá un token de tipo Preview en NEXT_PUBLIC_STORYBLOK_ACCESS_TOKEN para previsualizar borradores en el Visual Editor."
        );
        return fetchStory(slug, lang, { ...options, forceDraft: false });
      }
      // 404 → probar el siguiente candidato
    }
  }
  return null;
}

// Configuración global (colores, menú, textos de interfaz).
export async function fetchConfig(lang) {
  const story = await fetchStory("config", lang);
  return story?.content || {};
}

// Producciones cuyo `status` (multi-option) incluye el estado pedido, en el orden de la carpeta.
export async function fetchProductions(status, lang) {
  try {
    const data = await sbGet("cdn/stories", {
      language: sbLanguage(lang),
      starts_with: "producciones/",
      content_type: "production",
      filter_query: { status: { in_array: status } },
      sort_by: "position:asc",
      per_page: 100,
    });
    return data?.stories || [];
  } catch {
    return [];
  }
}
