import { storyblokEditable } from "@storyblok/react/rsc";
import RichText from "@/components/ui/RichText";
import SbImage from "@/components/ui/SbImage";
import styles from "./QuoteImageSection.module.css";

// Frase destacada (negrita = color de acento) + imagen vertical, sobre recuadro translúcido.
export default function QuoteImageSection({ blok }) {
  const reverse = blok.image_position === "left";
  return (
    <section {...storyblokEditable(blok)} className="container">
      <div className={`${styles.box} ${reverse ? styles.reverse : ""}`}>
        <RichText doc={blok.phrase} className={styles.phrase} />
        {blok.image?.filename && (
          <div className={styles.media}>
            <SbImage asset={blok.image} fill sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
        )}
      </div>
    </section>
  );
}
