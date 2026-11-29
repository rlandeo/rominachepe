"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { ChevronIcon } from "@/components/ui/Icons";
import styles from "./CustomScrollbar.module.css";

// Desplazamiento (px) por cada paso de las flechas
const ARROW_STEP = 120;
// Mantener apretada una flecha: espera antes de repetir y frecuencia de repetición (ms)
const REPEAT_DELAY = 350;
const REPEAT_INTERVAL = 90;
// Alto mínimo del pulgar (px)
const MIN_THUMB = 32;

/**
 * Barra de scroll propia para la página (solo en escritorio, ver CSS).
 * Flota sobre el contenido con el riel transparente: solo se ven las flechas
 * y el pulgar. La barra nativa del documento se oculta en globals.css.
 * Es decorativa para lectores de pantalla: el teclado y la rueda siguen
 * funcionando con el scroll nativo (suavizado por Lenis).
 */
export default function CustomScrollbar() {
  const lenis = useLenis();
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const thumbRef = useRef(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // ── Posición y tamaño del pulgar ──
  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const thumb = thumbRef.current;
    const doc = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = window.innerHeight;
      const content = doc.scrollHeight;
      const maxScroll = content - viewport;

      root.dataset.hidden = String(maxScroll <= 1);
      if (maxScroll <= 1) return;

      const trackHeight = track.clientHeight;
      const thumbHeight = Math.max(MIN_THUMB, (viewport / content) * trackHeight);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translateY(${progress * (trackHeight - thumbHeight)}px)`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(doc);
    resizeObserver.observe(document.body);

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // ── Acciones de scroll (con Lenis si está disponible) ──
  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

  const scrollBy = (delta) => {
    const l = lenisRef.current;
    if (l) {
      if (l.isStopped) return; // menú abierto
      l.scrollTo(l.targetScroll + delta);
    } else {
      window.scrollBy({ top: delta, behavior: "smooth" });
    }
  };

  const scrollToInstant = (y) => {
    const l = lenisRef.current;
    const target = Math.min(Math.max(y, 0), maxScroll());
    if (l) {
      if (l.isStopped) return;
      l.scrollTo(target, { immediate: true });
    } else {
      window.scrollTo({ top: target, behavior: "instant" });
    }
  };

  // ── Flechas: un paso al tocar, repetición mientras se mantiene apretada ──
  const repeatRef = useRef({ timeout: 0, interval: 0 });

  const stopRepeat = () => {
    clearTimeout(repeatRef.current.timeout);
    clearInterval(repeatRef.current.interval);
  };

  useEffect(() => stopRepeat, []);

  const onArrowPointerDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const direction = Number(e.currentTarget.dataset.direction);
    stopRepeat();
    scrollBy(direction * ARROW_STEP);
    repeatRef.current.timeout = setTimeout(() => {
      repeatRef.current.interval = setInterval(
        () => scrollBy(direction * ARROW_STEP),
        REPEAT_INTERVAL,
      );
    }, REPEAT_DELAY);
  };

  // ── Riel: clic en zona vacía = una pantalla hacia ese lado ──
  const onTrackPointerDown = (e) => {
    if (e.button !== 0 || e.target !== e.currentTarget) return;
    e.preventDefault();
    const thumbRect = thumbRef.current.getBoundingClientRect();
    const direction = e.clientY < thumbRect.top ? -1 : 1;
    scrollBy(direction * window.innerHeight * 0.9);
  };

  // ── Pulgar: arrastre ──
  const dragRef = useRef(null);

  const onThumbPointerDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const trackHeight = trackRef.current.clientHeight;
    const thumbHeight = thumbRef.current.offsetHeight;
    dragRef.current = {
      startY: e.clientY,
      startScroll: window.scrollY,
      ratio: maxScroll() / Math.max(trackHeight - thumbHeight, 1),
    };
    rootRef.current.dataset.dragging = "true";
  };

  const onThumbPointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag) return;
    scrollToInstant(drag.startScroll + (e.clientY - drag.startY) * drag.ratio);
  };

  const endDrag = () => {
    dragRef.current = null;
    if (rootRef.current) rootRef.current.dataset.dragging = "false";
  };

  return (
    <div ref={rootRef} className={styles.scrollbar} aria-hidden="true" data-hidden="true">
      <button
        type="button"
        tabIndex={-1}
        className={`${styles.arrow} ${styles.up}`}
        data-direction="-1"
        onPointerDown={onArrowPointerDown}
        onPointerUp={stopRepeat}
        onPointerCancel={stopRepeat}
        onLostPointerCapture={stopRepeat}
      >
        <ChevronIcon />
      </button>

      <div ref={trackRef} className={styles.track} onPointerDown={onTrackPointerDown}>
        <div
          ref={thumbRef}
          className={styles.thumb}
          onPointerDown={onThumbPointerDown}
          onPointerMove={onThumbPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        />
      </div>

      <button
        type="button"
        tabIndex={-1}
        className={`${styles.arrow} ${styles.down}`}
        data-direction="1"
        onPointerDown={onArrowPointerDown}
        onPointerUp={stopRepeat}
        onPointerCancel={stopRepeat}
        onLostPointerCapture={stopRepeat}
      >
        <ChevronIcon />
      </button>
    </div>
  );
}
