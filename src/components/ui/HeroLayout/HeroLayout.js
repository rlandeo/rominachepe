import SbImage from "@/components/ui/SbImage";
import HeroMotion from "./HeroMotion";
import styles from "./HeroLayout.module.css";

// Cabecera a pantalla completa con imagen o video de fondo (Portada y detalle de producción).
// variant "home": título + bajada a la derecha, centrado verticalmente.
// variant "production": filtro oscuro, título alineado a la derecha y galardones abajo.
// Si hay video, la imagen queda debajo como respaldo (mientras carga / movimiento reducido).
export default function HeroLayout({
  image,
  video,
  title,
  subtitle,
  overlay = false,
  variant = "home",
  children,
  ...rest
}) {
  return (
    <HeroMotion className={`${styles.hero} ${styles[variant]}`} data-fullbleed {...rest}>
      <div className={styles.media} data-hero-media>
        <div className={styles.mediaInner}>
          <SbImage asset={image} fill priority sizes="100vw" className={styles.image} />
          {video?.filename && (
            <video
              className={styles.video}
              src={video.filename}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
            />
          )}
        </div>
        {overlay && <div className={styles.overlay} />}
      </div>
      <div className={styles.shade} data-hero-shade aria-hidden="true" />

      <div className={`container ${styles.content}`} data-hero-content>
        <div className={styles.texts}>
          {title && (
            <div className={styles.mask}>
              <h1 className={styles.title}>{title}</h1>
            </div>
          )}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        {children && <div className={styles.extra}>{children}</div>}
      </div>
    </HeroMotion>
  );
}
