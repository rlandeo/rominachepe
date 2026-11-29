"use client";

import { useEffect, useRef } from "react";

// Video en bucle y sin sonido que se reproduce solo cuando está en pantalla.
// Con movimiento reducido queda en pausa (y, si hay imagen de respaldo, se oculta por CSS).
export default function AutoplayVideo({ src, poster, label, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    // React no siempre serializa `muted`: lo forzamos para que el navegador permita el autoplay.
    video.muted = true;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const update = () => {
      if (visible && !reduced.matches) video.play().catch(() => {});
      else video.pause();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    reduced.addEventListener("change", update);

    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      {...(label ? { "aria-label": label } : { "aria-hidden": true })}
    />
  );
}
