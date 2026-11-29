"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";
import CustomScrollbar from "./CustomScrollbar/CustomScrollbar";

gsap.registerPlugin(ScrollTrigger);

// Sincroniza Lenis con GSAP: un único loop (gsap.ticker) mueve el scroll
// y ScrollTrigger se actualiza en cada frame de scroll suavizado.
function GsapSync() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    const update = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, [lenis]);

  return null;
}

// Smooth scroll global (Lenis). Respeta `prefers-reduced-motion` por defecto.
export default function SmoothScroll({ children }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.1,
        anchors: true,
        stopInertiaOnNavigate: true,
      }}
    >
      <GsapSync />
      <CustomScrollbar />
      {children}
    </ReactLenis>
  );
}
