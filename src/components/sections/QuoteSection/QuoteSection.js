import { storyblokEditable } from "@storyblok/react/rsc";
import styles from "./QuoteSection.module.css";

export default function QuoteSection({ blok }) {
  if (!blok.quote) return null;
  return (
    <section {...storyblokEditable(blok)} className="container">
      <figure className={styles.figure}>
        <blockquote className={styles.quote}>
          <p>{blok.quote}</p>
        </blockquote>
        {blok.source && <figcaption className={styles.source}>{blok.source}</figcaption>}
      </figure>
    </section>
  );
}
