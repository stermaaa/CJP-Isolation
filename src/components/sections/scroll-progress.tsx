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
  ...rest
}: React.ComponentProps<"section"> & {
  /** Seuil à partir duquel l'attribut data-expanded est posé. */
  expandAt?: number;
  /** sticky : de l'entrée à la fin d'une section plus haute que l'écran ; exit : pendant que la section quitte l'écran. */
  range?: "sticky" | "exit";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = range === "exit" ? el.offsetHeight : el.offsetHeight - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 1;
      el.style.setProperty("--p", p.toFixed(4));
      el.toggleAttribute("data-expanded", p >= expandAt);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [expandAt, range]);

  return (
    <section ref={ref} className={className} {...rest}>
      {children}
    </section>
  );
}
