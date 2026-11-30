import { storyblokEditable } from "@storyblok/react/rsc";
import ButtonGroup from "@/components/ui/Button/ButtonGroup";
import styles from "./ButtonsSection.module.css";

// Botonera de 1 o 2 botones (grilla de dos columnas; con uno solo, a la derecha).
export default function ButtonsSection({ blok, lang }) {
  return (
    <section {...storyblokEditable(blok)} className={`container ${styles.section}`}>
      <ButtonGroup buttons={blok.buttons} lang={lang} />
    </section>
  );
}
