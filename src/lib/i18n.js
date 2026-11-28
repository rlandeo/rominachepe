// Idiomas del sitio. El slug de las stories es siempre el mismo (en español);
// solo cambia el prefijo de la URL: /es/producciones/rota ↔ /en/producciones/rota.
export const locales = ["es", "en"];
export const defaultLocale = "es";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (lang) => locales.includes(lang);

// Idioma de la Content Delivery API: el español es el idioma por defecto del space.
export const sbLanguage = (lang) => (lang === defaultLocale ? undefined : lang);

// Países de habla hispana (ISO 3166-1 alpha-2) → español. El resto → inglés.
export const SPANISH_COUNTRIES = new Set([
  "AR", "BO", "CL", "CO", "CR", "CU", "DO", "EC", "ES", "GQ", "GT", "HN",
  "MX", "NI", "PA", "PE", "PR", "PY", "SV", "UY", "VE",
]);

// "/es/bio" → "/en/bio"
export function switchLocalePath(pathname, target) {
  const parts = (pathname || "/").split("/");
  if (hasLocale(parts[1])) parts[1] = target;
  else parts.splice(1, 0, target);
  return parts.join("/").replace(/\/$/, "") || `/${target}`;
}

// Story slug ("home", "producciones/rota", o "en/bio" si viene con idioma de Storyblok) → URL del idioma
export function storyPath(fullSlug, lang) {
  let slug = (fullSlug || "").replace(/^\/+|\/+$/g, "");
  const [first, ...rest] = slug.split("/");
  if (hasLocale(first)) slug = rest.join("/");
  if (!slug || slug === "home") return `/${lang}`;
  return `/${lang}/${slug}`;
}
