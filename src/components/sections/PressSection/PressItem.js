import { storyblokEditable } from "@storyblok/react/rsc";
import { getLinkUrl, isExternalLink } from "@/lib/storyblok-utils";
import styles from "./PressSection.module.css";

export default function PressItem({ blok, lang }) {
  if (!blok.headline && !blok.outlet) return null;
  const content = (
    <>
      {blok.outlet && <span>{blok.outlet} </span>}
      {blok.headline && <q>{blok.headline}</q>}
    </>
  );
  const hasLink = blok.link?.url || blok.link?.cached_url;

  return (
    <li {...storyblokEditable(blok)} className={styles.item}>
      {hasLink ? (
        <a
          href={getLinkUrl(blok.link, lang)}
          className={styles.link}
          {...(isExternalLink(blok.link) && { target: "_blank", rel: "noopener noreferrer" })}
        >
          {content}
        </a>
      ) : (
        content
      )}
    </li>
  );
}
