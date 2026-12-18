"use client";

// Carrousel de photos à faire glisser : à la souris (cliquer-glisser, avec
// élan), au doigt (défilement natif) ou avec les flèches et le clavier.
// Une pastille « Glisser » suit la souris au survol. Aucune animation liée
// au défilement de la page. Toutes les images sont des photos d'illustration.
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "@/components/ui/section-heading";
import type { Photo } from "@/data/photos";
import { cn } from "@/lib/utils";

export function PhotoCarousel({
  id = "galerie",
  eyebrow = "En images",
  title,
  intro,
  images,
}: {
  id?: string;
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  images: Photo[];
}) {
  const track = useRef<HTMLUListElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: 0, v: 0, t: 0, raf: 0 });
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const w = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  // Glisser à la souris uniquement : le tactile garde le défilement natif.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    const d = drag.current;
    cancelAnimationFrame(d.raf);
    Object.assign(d, { down: true, x: e.clientX, left: track.current.scrollLeft, moved: 0, v: 0, t: performance.now() });
    track.current.style.scrollSnapType = "none";
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const c = cursor.current;
    if (c) c.style.translate = `${e.clientX}px ${e.clientY}px`;
    const d = drag.current;
    const el = track.current;
    if (!d.down || !el) return;
    const dx = e.clientX - d.x;
    const now = performance.now();
    const prev = el.scrollLeft;
    el.scrollLeft = d.left - dx;
    d.v = (el.scrollLeft - prev) / Math.max(1, now - d.t);
    d.t = now;
    d.moved = Math.max(d.moved, Math.abs(dx));
  };
  const release = () => {
    const d = drag.current;
    const el = track.current;
    if (!d.down || !el) return;
    d.down = false;
    setDragging(false);
    // Élan : la piste continue un peu dans la direction du geste.
    let v = d.v * 16;
    const glide = () => {
      if (Math.abs(v) < 0.5) {
        el.style.scrollSnapType = "";
        return;
      }
      el.scrollLeft += v;
      v *= 0.92;
      d.raf = requestAnimationFrame(glide);
    };
    d.raf = requestAnimationFrame(glide);
  };

  return (
    <section aria-labelledby={id} className="snap-section relative flex min-h-svh flex-col justify-center overflow-hidden bg-sand/50 py-24 lg:pt-28 lg:pb-14">
      <div className="container-site flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id={id} className="mt-5 font-display text-h2">
            {title}
          </h2>
          <p className="mt-4 text-sm text-graphite">
            {intro ?? "Photos d'illustration : les chantiers de CJP Isolation seront présentés dans la page Réalisations."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => step(-1)} aria-label="Photos précédentes" className="grid size-11 place-items-center rounded-xl bg-white text-anthracite ring-1 ring-border transition hover:bg-anthracite hover:text-white disabled:opacity-40" disabled={progress <= 0.001}>
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Photos suivantes" className="grid size-11 place-items-center rounded-xl bg-white text-anthracite ring-1 ring-border transition hover:bg-anthracite hover:text-white disabled:opacity-40" disabled={progress >= 0.999}>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="group/car relative mt-10 lg:mt-12">
        <ul
          ref={track}
          tabIndex={0}
          aria-label="Photos, faites glisser pour en voir plus"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={release}
          onPointerLeave={release}
          onClickCapture={(e) => {
            if (drag.current.moved > 6) e.preventDefault();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className={cn(
            "car-track flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1.25rem,calc((100vw-90rem)/2+clamp(1.25rem,4vw,3.5rem)))] scroll-px-[max(1.25rem,calc((100vw-90rem)/2+clamp(1.25rem,4vw,3.5rem)))] pb-2 outline-none select-none lg:cursor-none",
            dragging && "car-dragging",
          )}
        >
          {images.map((img, i) => (
            <li key={img.src} className={cn("car-card shrink-0 snap-start", i % 3 === 0 ? "w-[78vw] sm:w-[26rem]" : "w-[64vw] sm:w-[20rem]")}>
              <figure>
                <div className="relative h-[min(26rem,46svh)] overflow-hidden rounded-2xl bg-concrete">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    draggable={false}
                    sizes="(min-width: 640px) 26rem, 78vw"
                    className="car-img object-cover"
                    style={{ objectPosition: img.position }}
                  />
                </div>
                <figcaption className="mt-3 line-clamp-2 max-w-[22rem] text-sm text-graphite">{img.alt}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        {/* Pastille qui suit la souris (décorative) */}
        <span
          ref={cursor}
          aria-hidden="true"
          className={cn(
            "car-cursor pointer-events-none fixed top-0 left-0 z-50 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-xl bg-anthracite px-3.5 py-2 text-sm font-semibold text-white shadow-lg lg:group-hover/car:flex",
            dragging && "car-cursor-down",
          )}
        >
          <ArrowLeft className="size-3.5 text-orange" /> Glisser <ArrowRight className="size-3.5 text-orange" />
        </span>
      </div>

      <div className="container-site mt-8">
        <div aria-hidden="true" className="h-0.5 w-full overflow-hidden rounded-full bg-concrete">
          <div className="h-full origin-left rounded-full bg-anthracite transition-[scale] duration-150" style={{ scale: `${0.12 + progress * 0.88} 1` }} />
        </div>
      </div>
    </section>
  );
}
