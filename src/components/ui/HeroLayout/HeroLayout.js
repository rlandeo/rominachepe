import SbImage from "@/components/ui/SbImage";
import styles from "./HeroLayout.module.css";

// Cabecera a pantalla completa con imagen de fondo (Portada y detalle de producción).
// variant "home": título + bajada a la derecha, centrado verticalmente.
// variant "production": filtro oscuro, título alineado a la derecha y galardones abajo.
export default function HeroLayout({ image, title, subtitle, overlay = false, variant = "home", children, ...rest }) {
  return (
    <section className={`${styles.hero} ${styles[variant]}`} data-fullbleed {...rest}>
      <div className={styles.media}>
        <SbImage asset={image} fill priority sizes="100vw" className={styles.image} />
        {overlay && <div className={styles.overlay} />}
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.texts}>
          {title && <h1 className={styles.title}>{title}</h1>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        {children && <div className={styles.extra}>{children}</div>}
      </div>
    </section>
  );
}
