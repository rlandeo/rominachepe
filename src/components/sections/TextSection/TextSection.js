import { storyblokEditable } from "@storyblok/react/rsc";
import RichText from "@/components/ui/RichText";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import styles from "./TextSection.module.css";

// Texto a dos columnas (un solo rich text que fluye entre columnas) y título opcional.
export default function TextSection({ blok }) {
  const columns = blok.columns === "1" ? styles.one : styles.two;
  return (
    <section {...storyblokEditable(blok)} id={blok.anchor_id || undefined} className={`container ${styles.section}`}>
      <SectionTitle>{blok.title}</SectionTitle>
      <RichText doc={blok.text} className={`${styles.text} ${columns}`} />
    </section>
  );
}
