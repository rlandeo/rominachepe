"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./SiteHeader.module.css";

// Desplazamiento mínimo (px) para considerar un cambio de dirección
const DELTA = 6;
// Por debajo de este scroll el header vuelve a su estado transparente inicial
const TOP_OFFSET = 8;

/**
 * Header fijo que se oculta al bajar y reaparece (con fondo) al subir.
 * Estados: "top" (transparente, inicio de página) · "hidden" · "pinned".
 */
export default function HeaderShell({ children }) {
  const ref = useRef(null);
  const [state, setState] = useState("top");

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      // No cambiar de estado mientras el menú está abierto (scroll bloqueado)
      if (document.body.style.overflow === "hidden") return;

      const y = Math.max(window.scrollY, 0);
      const headerHeight = ref.current?.offsetHeight ?? 0;

      if (y <= TOP_OFFSET) {
        setState("top");
      } else if (Math.abs(y - lastY) >= DELTA) {
        if (y > lastY) {
          // Bajando: se oculta solo cuando ya salió de la zona del header
          if (y > headerHeight) setState("hidden");
        } else {
          setState("pinned");
        }
      } else {
        return; // Movimiento demasiado pequeño: conservar referencia
      }
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header ref={ref} className={styles.header} data-state={state}>
      {children}
    </header>
  );
}
