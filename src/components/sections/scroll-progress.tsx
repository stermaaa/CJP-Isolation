"use client";

import { useEffect, useRef } from "react";

/**
 * Publie l'avancement du défilement à travers la section parente dans la
 * variable CSS --p (de 0 à 1). Ne bloque jamais le défilement : simple écoute
 * passive + requestAnimationFrame. Toute la mise en scène est en CSS.
 * Pose aussi data-expanded au-delà du seuil expandAt (pour masquer ou
 * rendre interactifs certains éléments).
 */
export function ScrollProgress({
  children,
  className,
  expandAt = 1,
  range = "sticky",
  steps,
  ...rest
}: React.ComponentProps<"section"> & {
  /** Nombre d'étapes : publie aussi --step (0 à steps-1) et data-step. */
  steps?: number;
  /** Seuil à partir duquel l'attribut data-expanded est posé. */
  expandAt?: number;
  /**
   * sticky : du haut à la fin d'une section plus haute que l'écran ;
   * exit : pendant que la section quitte l'écran ;
   * view : de son entrée par le bas à sa sortie par le haut.
   */
  range?: "sticky" | "exit" | "view";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    // Bas du bloc marqué data-measure (ex. le titre du hero), publié dans --t0
    // pour que la photo démarre juste en dessous, sans jamais le recouvrir.
    const measure = () => {
      const m = el.querySelector<HTMLElement>("[data-measure]");
      if (m) el.style.setProperty("--t0", `${m.offsetTop + m.offsetHeight}px`);
    };
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const travel = range === "exit" ? el.offsetHeight : range === "view" ? el.offsetHeight + vh : el.offsetHeight - vh;
      const start = range === "view" ? vh - rect.top : -rect.top;
      const p = travel > 0 ? Math.min(1, Math.max(0, start / travel)) : 1;
      el.style.setProperty("--p", p.toFixed(4));
      el.toggleAttribute("data-expanded", p >= expandAt);
      if (steps) {
        const step = String(Math.min(steps - 1, Math.floor(p * steps)));
        if (el.dataset.step !== step) {
          el.dataset.step = step;
          el.style.setProperty("--step", step);
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    // Les polices web peuvent changer la hauteur du titre après le chargement.
    document.fonts?.ready.then(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [expandAt, range, steps]);

  return (
    <section ref={ref} className={className} {...rest}>
      {children}
    </section>
  );
}
