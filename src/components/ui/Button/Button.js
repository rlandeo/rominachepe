import { storyblokEditable } from "@storyblok/react/rsc";
import { getLinkUrl, isExternalLink } from "@/lib/storyblok-utils";
import styles from "./Button.module.css";

// Bloque `button`: texto, link y variante (primary / secondary) editables.
export default function Button({ blok, lang }) {
  if (!blok?.text) return null;
  const external = isExternalLink(blok.link);

  return (
    <a
      {...storyblokEditable(blok)}
      href={getLinkUrl(blok.link, lang)}
      className={`${styles.button} ${styles[blok.variant] || styles.primary}`}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {blok.text}
    </a>
  );
}
