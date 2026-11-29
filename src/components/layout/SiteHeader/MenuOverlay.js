"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { LOCALE_COOKIE, switchLocalePath } from "@/lib/i18n";
import styles from "./SiteHeader.module.css";

export default function MenuOverlay({ links, lang, languageLabel, labels }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();
  const targetLang = lang === "es" ? "en" : "es";

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const root = document.documentElement;
    // Ancho de la barra de scroll (0 en móviles / scrollbars superpuestas).
    // Se compensa con padding para que el layout no salte al ocultarla.
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    root.style.setProperty("--scrollbar-compensation", `${scrollbarWidth}px`);
    lenis?.stop();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      root.style.removeProperty("--scrollbar-compensation");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  const rememberLanguage = () => {
    document.cookie = `${LOCALE_COOKIE}=${targetLang}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <>
      <button
        type="button"
        className={styles.iconButton}
        data-open={open}
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? labels.close : labels.open}
        aria-expanded={open}
        aria-controls="site-menu"
      >
        <span className={styles.menuIcon} aria-hidden="true">
          <span className={styles.menuBar} />
          <span className={styles.menuBar} />
          <span className={styles.menuBar} />
        </span>
      </button>

      <div
        id="site-menu"
        className={styles.overlay}
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        inert={!open}
        data-lenis-prevent
      >
        <div className={`container ${styles.overlayInner}`}>
          <nav className={styles.nav} style={{ "--count": links.length }}>
            <ul className={styles.links}>
              {links.map((link, i) => (
                <li key={link.id} className={styles.linkItem} style={{ "--i": i }}>
                  <Link href={link.href} className={styles.link} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={switchLocalePath(pathname, targetLang)}
              hrefLang={targetLang}
              lang={targetLang}
              className={styles.language}
              onClick={rememberLanguage}
            >
              {languageLabel}
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}
