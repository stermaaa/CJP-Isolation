"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Dévoile les éléments marqués data-unveil quand ils entrent à l'écran (les
 * photos se découvrent du haut vers le bas, voir globals.css).
 * Sans JavaScript, la classe unveil-ready n'est jamais posée : tout reste visible.
 * Les éléments déjà visibles au chargement sont affichés d'emblée, sans effet.
 */
export function UnveilObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-unveil]:not([data-shown]):not([data-watched])").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.setAttribute("data-shown", "");
        } else {
          el.setAttribute("data-watched", "");
          io.observe(el);
        }
      });
      document.documentElement.classList.add("unveil-ready");
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return null;
}
