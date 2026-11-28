import { storyblokEditable } from "@storyblok/react/rsc";
import SbImage from "@/components/ui/SbImage";
import styles from "./PageHeaderSection.module.css";

export default function PageHeaderSection({ blok }) {
  return (
    <section {...storyblokEditable(blok)} className={`container ${styles.section}`}>
      {blok.title && <h1 className={styles.title}>{blok.title}</h1>}
      {blok.image?.filename && (
        <div className={styles.media}>
          <SbImage asset={blok.image} fill priority sizes="(min-width: 1330px) 1250px, 100vw" />
        </div>
      )}
    </section>
  );
}
