"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Envoltorio cliente del hero: parallax con profundidad al hacer scroll.
// - El fondo baja más lento que la página y se acerca levemente (scale).
// - Los textos suben más rápido y se desvanecen.
// - Una capa oscura aumenta para separar el hero del contenido siguiente.
// La animación de entrada vive en CSS (corre desde el primer paint, sin parpadeo).
export default function HeroMotion({ children, ...rest }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const section = ref.current;
      const videos = gsap.utils.toArray("video", section);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // React no siempre serializa `muted`: lo forzamos para que el autoplay no se bloquee.
        videos.forEach((video) => {
          video.muted = true;
          video.play().catch(() => {});
        });

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
          })
          .to("[data-hero-media]", { yPercent: 30, scale: 1.08 }, 0)
          .to("[data-hero-content]", { yPercent: -25, autoAlpha: 0 }, 0)
          .to("[data-hero-shade]", { opacity: 0.6 }, 0);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        videos.forEach((video) => video.pause());
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}
