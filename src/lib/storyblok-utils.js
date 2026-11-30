import { storyPath } from "@/lib/i18n";

// Multilink de Storyblok → href, con el prefijo del idioma actual en links internos.
export function getLinkUrl(link, lang = "es") {
  if (!link) return "#";
  const anchor = link.anchor ? `#${link.anchor}` : "";

  switch (link.linktype) {
    case "story": {
      const slug = link.story?.full_slug || link.cached_url;
      if (!slug && anchor) return anchor;
      return `${storyPath(slug, lang)}${anchor}`;
    }
    case "email":
      return `mailto:${link.email || link.url}`;
    case "asset":
      return link.url || "#";
    default: {
      const url = link.url || link.cached_url || "";
      return url ? `${url}${anchor}` : anchor || "#";
    }
  }
}

export const isExternalLink = (link) =>
  link?.linktype === "asset" ||
  link?.target === "_blank" ||
  (link?.linktype === "url" && /^https?:\/\//.test(link.url || ""));

// "https://a.storyblok.com/f/123/1200x800/abc/foto.jpg" → { width: 1200, height: 800 }
export function getAssetDimensions(filename) {
  const match = /\/(\d+)x(\d+)\//.exec(filename || "");
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
}

// URL redimensionada con el Image Service de Storyblok (https://www.storyblok.com/docs/image-service)
export function storyblokImageUrl(src, width, quality = 75) {
  if (!src?.includes("storyblok.com") || src.endsWith(".svg")) return src;
  return `${src}/m/${width}x0/filters:quality(${quality})`;
}

// Focus point de Storyblok ("120x340:121x341") → object-position
export function focusToPosition(asset) {
  const dims = getAssetDimensions(asset?.filename);
  const match = /^(\d+)x(\d+):/.exec(asset?.focus || "");
  if (!dims || !match) return undefined;
  const x = Math.round((Number(match[1]) / dims.width) * 100);
  const y = Math.round((Number(match[2]) / dims.height) * 100);
  return `${x}% ${y}%`;
}

// ¿El rich text tiene contenido real?
export function hasRichText(doc) {
  return Boolean(
    doc?.content?.some((node) => node.content?.length || node.type !== "paragraph")
  );
}
