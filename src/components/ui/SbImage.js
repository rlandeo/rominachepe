import Image from "next/image";
import { focusToPosition, getAssetDimensions } from "@/lib/storyblok-utils";

// Imagen de Storyblok con next/image (loader del Image Service + focus point).
// `fill`: ocupa el contenedor (que debe tener position: relative y tamaño).
export default function SbImage({ asset, fill = false, sizes = "100vw", priority, className, style }) {
  if (!asset?.filename) return null;
  const dims = getAssetDimensions(asset.filename) || { width: 1600, height: 1000 };
  const objectPosition = focusToPosition(asset);

  return (
    <Image
      src={asset.filename}
      alt={asset.alt || ""}
      sizes={sizes}
      {...(priority && { loading: "eager", fetchPriority: "high" })}
      className={className}
      style={{ objectFit: "cover", objectPosition, ...style }}
      {...(fill ? { fill: true } : { width: dims.width, height: dims.height })}
    />
  );
}
