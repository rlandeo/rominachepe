import { storyblokEditable } from "@storyblok/react/rsc";
import Carousel from "@/components/ui/Carousel/Carousel";
import SbImage from "@/components/ui/SbImage";
import styles from "./GallerySection.module.css";

// Tira de fotos de alto fijo y ancho según la proporción de cada imagen.
export default function GallerySection({ blok, lang }) {
  const images = blok.images?.filter((img) => img?.filename) || [];
  if (!images.length) return null;
  const labels = lang === "en" ? { prev: "Previous", next: "Next" } : { prev: "Anterior", next: "Siguiente" };

  return (
    <section {...storyblokEditable(blok)} className={styles.section}>
      <Carousel labels={labels} className={styles.carousel}>
        {images.map((image, index) => (
          <SbImage
            key={`${image.id || image.filename}-${index}`}
            asset={image}
            sizes="(min-width: 768px) 70vw, 90vw"
            className={styles.image}
          />
        ))}
      </Carousel>
    </section>
  );
}
