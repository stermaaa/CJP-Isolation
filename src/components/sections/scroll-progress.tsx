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
  /**
   * Nombre d'étapes : publie aussi --pos (0 à steps-1), qui marque un temps
   * d'arrêt sur chaque étape puis glisse en douceur vers la suivante, avec
   * une légère inertie pour lisser les crans de molette.
   */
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
    let glide = 0;
    let pos = -1;
    let target = 0;
    const easeTo = () => {
      glide = 0;
      pos = pos < 0 ? target : pos + (target - pos) * 0.16;
      if (Math.abs(target - pos) < 0.001) pos = target;
      el.style.setProperty("--pos", pos.toFixed(4));
      if (pos !== target) glide = requestAnimationFrame(easeTo);
    };
    // Bas du bloc marqué data-measure (ex. le titre du hero), publié dans --t0
    // pour que la photo démarre juste en dessous, sans jamais le recouvrir.
    const measure = () => {
      const m = el.querySelector<HTMLElement>("[data-measure]");
      if (m) el.style.setProperty("--t0", `${m.offsetTop + m.offsetHeight}px`);
      // Bloc marqué data-flip (photo du hero sur mobile) : rapports d'échelle entre
      // la carte de départ (sous le titre) et le plein cadre final. L'agrandissement
      // se fait alors en pures transformations, sans redessiner la photo.
      const f = el.querySelector<HTMLElement>("[data-flip]");
      if (m && f && f.offsetWidth) {
        const W = f.offsetWidth;
        const H = f.offsetHeight;
        const w = W - 2 * window.innerWidth * 0.04;
        const h = Math.max(120, H - (m.offsetTop + m.offsetHeight + 24 - f.offsetTop));
        el.style.setProperty("--kx", (w / W).toFixed(4));
        el.style.setProperty("--ky", (h / H).toFixed(4));
        el.style.setProperty("--dy", `${((H - h) / 2).toFixed(1)}px`);
      }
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
        // Palier sur chaque étape (20 % du trajet de part et d'autre), transition douce entre deux.
        const raw = p * (steps - 1);
        const i = Math.min(steps - 2, Math.floor(raw));
        const t = Math.min(1, Math.max(0, (raw - i - 0.2) / 0.6));
        target = i + t * t * (3 - 2 * t);
        if (!glide) glide = requestAnimationFrame(easeTo);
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
      if (glide) cancelAnimationFrame(glide);
    };
  }, [expandAt, range, steps]);

  return (
    <section ref={ref} className={className} {...rest}>
      {children}
    </section>
  );
}
