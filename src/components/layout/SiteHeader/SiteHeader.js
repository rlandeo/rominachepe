import Link from "next/link";
import { getLinkUrl } from "@/lib/storyblok-utils";
import MenuOverlay from "./MenuOverlay";
import HeaderShell from "./HeaderShell";
import styles from "./SiteHeader.module.css";

const FALLBACK_LABEL = { es: "ENGLISH", en: "ESPAÑOL" };

export default function SiteHeader({ config = {}, lang }) {
  const links = (config.nav_links || [])
    .filter((item) => item.label)
    .map((item) => ({ id: item._uid, label: item.label, href: getLinkUrl(item.link, lang) }));

  return (
    <HeaderShell>
      <div className={`container ${styles.inner}`}>
        <Link href={`/${lang}`} className={styles.logo} aria-label="Romina Chepe – inicio">
          {config.logo_text || "RC"}
        </Link>
        <MenuOverlay
          links={links}
          lang={lang}
          languageLabel={config.language_label || FALLBACK_LABEL[lang]}
          labels={lang === "en" ? { open: "Open menu", close: "Close menu" } : { open: "Abrir menú", close: "Cerrar menú" }}
        />
      </div>
    </HeaderShell>
  );
}
