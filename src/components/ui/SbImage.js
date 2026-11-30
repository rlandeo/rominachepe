/* eslint-disable @next/next/no-img-element */
import { focusToPosition, getAssetDimensions, storyblokImageUrl } from "@/lib/storyblok-utils";

// Anchos generados para el srcset (Image Service de Storyblok).
const WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048, 3840];

const FILL_STYLE = { position: "absolute", inset: 0, width: "100%", height: "100%" };

// Imagen de Storyblok con <img> nativo + srcset del Image Service + focus point.
// `fill`: ocupa el contenedor (que debe tener position: relative y tamaño).
export default function SbImage({ asset, fill = false, sizes = "100vw", priority, className, style }) {
  if (!asset?.filename) return null;
  const src = asset.filename;
  const dims = getAssetDimensions(src) || { width: 1600, height: 1000 };
  const objectPosition = focusToPosition(asset);

  // No generar tamaños mayores que el original (salvo el más chico).
  const widths = WIDTHS.filter((w) => w <= dims.width);
  if (!widths.length) widths.push(dims.width);
  const resizable = src.includes("storyblok.com") && !src.endsWith(".svg");
  const srcSet = resizable ? widths.map((w) => `${storyblokImageUrl(src, w)} ${w}w`).join(", ") : undefined;

  return (
    <img
      src={resizable ? storyblokImageUrl(src, widths[widths.length - 1]) : src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={asset.alt || ""}
      width={fill ? undefined : dims.width}
      height={fill ? undefined : dims.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={{
        ...(fill ? FILL_STYLE : { maxWidth: "100%", height: "auto" }),
        objectFit: "cover",
        objectPosition,
        ...style,
      }}
    />
  );
}
