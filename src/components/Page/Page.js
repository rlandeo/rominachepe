import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import styles from "./Page.module.css";

// Content type "page": renderiza `body` y aplica el fondo elegido (primary / secondary).
export default function Page({ blok, lang, pageTitle }) {
  return (
    <main
      {...storyblokEditable(blok)}
      className={styles.main}
      data-background={blok.background === "secondary" ? "secondary" : "primary"}
    >
      {blok.body?.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} lang={lang} pageTitle={pageTitle} />
      ))}
    </main>
  );
}
