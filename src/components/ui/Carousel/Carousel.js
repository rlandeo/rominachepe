"use client";

import { useRef } from "react";
import { ChevronIcon } from "@/components/ui/Icons";
import styles from "./Carousel.module.css";

// Carrusel horizontal con scroll-snap (swipe en mobile) y flechas < >.
export default function Carousel({ children, className = "", labels = {} }) {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className={`${styles.carousel} ${className}`.trim()}>
      <div ref={trackRef} className={styles.track} tabIndex={0}>
        {children}
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => scroll(-1)} aria-label={labels.prev || "Anterior"}>
          <ChevronIcon />
        </button>
        <button
          type="button"
          className={`${styles.arrow} ${styles.next}`}
          onClick={() => scroll(1)}
          aria-label={labels.next || "Siguiente"}
        >
          <ChevronIcon />
        </button>
      </div>
    </div>
  );
}
