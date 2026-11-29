import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import styles from "./Page.module.css";

// Content type "page": título opcional + `body`, con el fondo elegido (primary / secondary).
export default function Page({ blok, lang, pageTitle }) {
  return (
    <main
      {...storyblokEditable(blok)}
      className={styles.main}
      data-background={blok.background === "secondary" ? "secondary" : "primary"}
    >
      {blok.title && (
        <header className={`container ${styles.header}`}>
          <h1 className={styles.title}>{blok.title}</h1>
        </header>
      )}
      {/* `isFirst`: la primera sección carga su imagen con prioridad (LCP) */}
      {blok.body?.map((nestedBlok, i) => (
        <StoryblokServerComponent
          blok={nestedBlok}
          key={nestedBlok._uid}
          lang={lang}
          pageTitle={pageTitle}
          isFirst={i === 0}
        />
      ))}
    </main>
  );
}
