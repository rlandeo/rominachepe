// Loader de next/image: usa el Image Service de Storyblok para redimensionar.
// https://www.storyblok.com/docs/image-service
export default function storyblokImageLoader({ src, width, quality }) {
  if (!src.includes("storyblok.com") || src.endsWith(".svg")) return src;
  return `${src}/m/${width}x0/filters:quality(${quality || 75})`;
}
