import SbImage from "@/components/ui/SbImage";
import AutoplayVideo from "./AutoplayVideo";
import styles from "./Media.module.css";

// Proporciones disponibles (mismos valores que el campo `ratio` de Storyblok).
// "original": respeta el tamaño propio de la imagen / video.
const RATIOS = {
  "3/2": "3 / 2",
  "16/9": "16 / 9",
  "4/5": "4 / 5",
  "1/1": "1 / 1",
};

// Portada del video a partir de la imagen (Image Service de Storyblok).
const posterUrl = (image) => {
  const src = image?.filename;
  if (!src) return undefined;
  return src.includes("storyblok.com") && !src.endsWith(".svg") ? `${src}/m/1600x0` : src;
};

// Imagen o video reutilizable.
// - Solo imagen: <img> (SbImage) con el focus point de Storyblok.
// - Video con `autoplay`: sin sonido, en bucle (como fondo). La imagen queda debajo como
//   respaldo mientras carga y con movimiento reducido.
// - Video sin `autoplay`: con controles; la imagen se usa como portada.
export default function Media({
  image,
  video,
  autoplay = true,
  ratio = "3/2",
  sizes = "100vw",
  priority = false,
  className = "",
  ...rest
}) {
  const hasImage = Boolean(image?.filename);
  const hasVideo = Boolean(video?.filename);
  if (!hasImage && !hasVideo) return null;

  const aspectRatio = RATIOS[ratio];
  const fixed = Boolean(aspectRatio);
  const label = video?.alt || video?.title || undefined;

  const classes = [styles.media, fixed ? styles.fixed : styles.natural, className].filter(Boolean).join(" ");

  return (
    <div className={classes} style={fixed ? { aspectRatio } : undefined} {...rest}>
      {/* Imagen: sola, o de respaldo debajo del video automático (solo con proporción fija) */}
      {hasImage && (!hasVideo || (autoplay && fixed)) && (
        <SbImage
          asset={image}
          fill={fixed}
          priority={priority}
          sizes={sizes}
          className={styles.image}
        />
      )}

      {hasVideo &&
        (autoplay ? (
          <AutoplayVideo
            src={video.filename}
            poster={fixed ? undefined : posterUrl(image)}
            label={label}
            className={`${styles.video} ${hasImage && fixed ? styles.hideOnReducedMotion : ""}`}
          />
        ) : (
          <video
            className={`${styles.video} ${styles.controls}`}
            src={video.filename}
            poster={posterUrl(image)}
            controls
            playsInline
            preload="metadata"
            aria-label={label}
          />
        ))}
    </div>
  );
}
