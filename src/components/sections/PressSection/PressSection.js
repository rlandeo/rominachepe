import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import styles from "./PressSection.module.css";

export default function PressSection({ blok, lang }) {
  if (!blok.items?.length) return null;
  return (
    <section {...storyblokEditable(blok)} className="container">
      <div className={styles.box}>
        <h2 className={styles.title}>{blok.title || (lang === "en" ? "Press" : "Prensa")}</h2>
        <ul className={styles.list}>
          {blok.items.map((item) => (
            <StoryblokServerComponent blok={item} key={item._uid} lang={lang} />
          ))}
        </ul>
      </div>
    </section>
  );
}
