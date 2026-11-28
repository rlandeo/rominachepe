import { storyblokEditable } from "@storyblok/react/rsc";
import SbImage from "@/components/ui/SbImage";
import styles from "./TestimonialsSection.module.css";

export default function TestimonialCard({ blok }) {
  return (
    <figure {...storyblokEditable(blok)} className={styles.card}>
      <blockquote className={styles.quote}>
        <p>{blok.quote}</p>
      </blockquote>
      <figcaption className={styles.author}>
        {blok.author_name && <strong>{blok.author_name}</strong>}
        {blok.author_role && <span>{blok.author_role}</span>}
      </figcaption>
      {blok.image?.filename && (
        <div className={styles.media}>
          <SbImage asset={blok.image} fill sizes="(min-width: 768px) 40vw, 85vw" />
        </div>
      )}
    </figure>
  );
}
