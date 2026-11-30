import { NextResponse } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE, SPANISH_COUNTRIES } from "@/lib/i18n";

// Detección de idioma para URLs sin prefijo (/, /bio…):
// 1. Visual Editor de Storyblok (?_storyblok_lang)  2. Cookie elegida desde el menú
// 3. País del visitante (header del hosting)  4. Accept-Language  5. Español
function detectLocale(request) {
  const { searchParams } = request.nextUrl;
  if (searchParams.has("_storyblok")) {
    const sbLang = searchParams.get("_storyblok_lang");
    return hasLocale(sbLang) ? sbLang : defaultLocale;
  }

  const cookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (hasLocale(cookie)) return cookie;

  const country =
    request.headers.get("x-vercel-ip-country") || request.headers.get("cf-ipcountry");
  if (country && country !== "XX") {
    return SPANISH_COUNTRIES.has(country.toUpperCase()) ? "es" : "en";
  }

  const accept = request.headers.get("accept-language");
  if (accept) {
    const preferred = accept
      .split(",")
      .map((part) => {
        const [tag, q] = part.trim().split(";q=");
        return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
      })
      .sort((a, b) => b.q - a.q)
      .find(({ lang }) => hasLocale(lang));
    if (preferred) return preferred.lang;
  }

  return defaultLocale;
}

export function proxy(request) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  if (hasLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${detectLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Excluye API, archivos internos de Next y cualquier archivo con extensión.
  // También los iconos generados (/icon, /apple-icon), que no llevan extensión.
  matcher: ["/((?!api|_next/static|_next/image|icon|apple-icon|.*\\..*).*)"],
};
