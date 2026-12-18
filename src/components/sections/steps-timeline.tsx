"use client";

// Étapes sur téléphone : frise verticale animée, inspirée de deux composants
// 21st.dev, « Timeline » (karaui) et « Scroll animated timeline » (ibrandify) :
// pastilles-icônes reliées par une ligne qui se dessine au défilement, contenu
// qui glisse depuis le côté à son arrivée, badge « Terminé » sur les étapes
// passées. Une seule écoute de défilement (requestAnimationFrame), animations
// en transform/opacity uniquement.
import { Check, ClipboardList, FileText, HardHat, Home, PhoneCall } from "lucide-react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const icons = [PhoneCall, ClipboardList, FileText, HardHat, Home];

export function StepsTimeline({ steps, className }: { steps: { title: string; text: string }[]; className?: string }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>("[data-step]"));
    // Section parente : reçoit l'index de l'étape en cours (photo, compteur…).
    const root = list.closest<HTMLElement>("[data-steps-root]");
    // Grand écran : une seule étape « en cours », celle dont le centre est le plus
    // proche du milieu de l'écran (aligné sur la photo épinglée à gauche).
    const lg = window.matchMedia("(min-width: 1024px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const box = list.getBoundingClientRect();
      const rects = items.map((it) => it.getBoundingClientRect());
      if (lg.matches) {
        const focus = vh * 0.52;
        let current = 0;
        let best = Infinity;
        rects.forEach((r, i) => {
          const d = Math.abs(r.top + r.height / 2 - focus);
          if (d < best) { best = d; current = i; }
        });
        const track = list.querySelector(".tl-track")!.getBoundingClientRect();
        const dot = rects[current].top + rects[current].height / 2 - track.top;
        list.style.setProperty("--fill", Math.min(1, Math.max(0, dot / track.height)).toFixed(3));
        items.forEach((it, i) => {
          const state = i < current ? "done" : i === current ? "active" : "next";
          if (it.dataset.state !== state) it.dataset.state = state;
        });
        if (root && root.dataset.active !== String(current)) root.dataset.active = String(current);
        return;
      }
      // Téléphone : la ligne se remplit jusqu'au repère placé aux 60 % de l'écran.
      const fill = Math.min(1, Math.max(0, (vh * 0.6 - box.top) / box.height));
      list.style.setProperty("--fill", fill.toFixed(3));
      rects.forEach((r, i) => {
        const state = r.top < vh * 0.4 ? "done" : r.top < vh * 0.82 ? "active" : "next";
        if (items[i].dataset.state !== state) items[i].dataset.state = state;
      });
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
  }, []);

  return (
    <ol ref={ref} className={cn("tl relative", className)}>
      <span aria-hidden="true" className="tl-track" />
      <span aria-hidden="true" className="tl-fill" />
      {steps.map((s, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li key={s.title} data-step data-state="next" className="tl-item relative pl-16 lg:pl-20">
            <span aria-hidden="true" className="tl-dot">
              <Icon className="tl-icon size-[18px]" strokeWidth={2} />
              <Check className="tl-check size-[18px]" strokeWidth={2.6} />
            </span>
            <div className="tl-card rounded-2xl bg-white p-4 ring-1 ring-border lg:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-orange-deep tabular-nums">Étape {i + 1}</span>
                <span className="tl-badge inline-flex items-center gap-1 rounded-md bg-[#fff1e6] px-2 py-0.5 text-[11px] font-semibold text-orange-deep">
                  <Check className="size-3" strokeWidth={3} aria-hidden="true" /> Terminé
                </span>
              </div>
              <h3 className="mt-1 font-display text-lg leading-tight text-anthracite lg:text-2xl">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-snug text-graphite lg:mt-2 lg:text-base lg:leading-relaxed">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
