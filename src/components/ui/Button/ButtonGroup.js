import { StoryblokServerComponent } from "@storyblok/react/rsc";
import styles from "./Button.module.css";

// Grupo de 0–2 bloques `button`.
export default function ButtonGroup({ buttons, lang, className = "" }) {
  const items = buttons?.filter((b) => b?.text).slice(0, 2);
  if (!items?.length) return null;
  return (
    <div className={`${styles.group} ${className}`.trim()}>
      {items.map((button) => (
        <StoryblokServerComponent blok={button} key={button._uid} lang={lang} />
      ))}
    </div>
  );
}
