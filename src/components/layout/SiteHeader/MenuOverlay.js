"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { LOCALE_COOKIE, switchLocalePath } from "@/lib/i18n";
import styles from "./SiteHeader.module.css";

export default function MenuOverlay({ links, lang, languageLabel, labels }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const targetLang = lang === "es" ? "en" : "es";

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const rememberLanguage = () => {
    document.cookie = `${LOCALE_COOKIE}=${targetLang}; path=/; max-age=31536000; samesite=lax`;
  };

  return (
    <>
      <button
        type="button"
        className={styles.iconButton}
        onClick={() => setOpen(true)}
        aria-label={labels.open}
        aria-expanded={open}
        aria-controls="site-menu"
      >
        <MenuIcon />
      </button>

      {open && (
        <div id="site-menu" className={styles.overlay} role="dialog" aria-modal="true">
          <div className={`container ${styles.overlayInner}`}>
            <button
              type="button"
              className={`${styles.iconButton} ${styles.close}`}
              onClick={() => setOpen(false)}
              aria-label={labels.close}
              autoFocus
            >
              <CloseIcon />
            </button>

            <nav className={styles.nav}>
              <ul className={styles.links}>
                {links.map((link) => (
                  <li key={link.id}>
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
      )}
    </>
  );
}
