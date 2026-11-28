import { storyblokEditable } from "@storyblok/react/rsc";
import RichText from "@/components/ui/RichText";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import ButtonGroup from "@/components/ui/Button/ButtonGroup";
import styles from "./TextSection.module.css";

// Texto a dos columnas (un solo rich text que fluye entre columnas), título y botones opcionales.
export default function TextSection({ blok, lang }) {
  const columns = blok.columns === "1" ? styles.one : styles.two;
  return (
    <section {...storyblokEditable(blok)} id={blok.anchor_id || undefined} className={`container ${styles.section}`}>
      <SectionTitle>{blok.title}</SectionTitle>
      <RichText doc={blok.text} className={`${styles.text} ${columns}`} />
      <ButtonGroup buttons={blok.buttons} lang={lang} className={styles.buttons} />
    </section>
  );
}
