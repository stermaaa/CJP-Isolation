"use client";

// Liste d'items à gauche, photo à droite : l'item actif se déplie et la photo
// change en fondu. Structure et comportement repris de « Feature List
// Showcase » (21st.dev, @felipemenezes098/feature-01), adaptés aux couleurs
// du site. Sur mobile, la photo s'affiche dans l'item déplié.
import { Check, Plus } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";
import type { Photo } from "@/data/photos";
import { cn } from "@/lib/utils";

export type ShowcaseItem = {
  title: string;
  kicker?: string;
  text: string;
  points?: string[];
  image: Photo;
};

export function FeatureShowcase({ items, tone = "light" }: { items: ShowcaseItem[]; tone?: "light" | "stone" }) {
  const [active, setActive] = useState(0);
  const uid = useId();

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <ul className="divide-y divide-anthracite/10 border-y border-anthracite/10 lg:col-span-6">
        {items.map((it, i) => {
          const open = i === active;
          return (
            <li key={it.title}>
              <h3>
                <button
                  type="button"
                  id={`${uid}-t${i}`}
                  aria-expanded={open}
                  aria-controls={`${uid}-p${i}`}
                  onClick={() => setActive(i)}
                  className="group flex w-full items-center gap-5 py-6 text-left"
                >
                  <span className={cn("eyebrow w-7 shrink-0 tabular-nums transition-colors", open ? "text-orange-deep" : "text-mist")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    {it.kicker ? <span className="block text-sm text-graphite">{it.kicker}</span> : null}
                    <span
                      className={"block font-display text-title " + cn(
                        "transition-colors duration-300",
                        open ? "text-anthracite" : "text-anthracite/55 group-hover:text-anthracite/80",
                      )}
                    >
                      {it.title}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-full ring-1 transition-[rotate,background-color] duration-500 ease-out-expo",
                      open ? "rotate-45 bg-orange text-anthracite ring-orange" : "text-anthracite ring-anthracite/15",
                    )}
                  >
                    <Plus className="size-4" />
                  </span>
                </button>
              </h3>
              <div
                id={`${uid}-p${i}`}
                role="region"
                aria-labelledby={`${uid}-t${i}`}
                hidden={!open}
                className="pb-8 pl-12"
              >
                <p className="max-w-xl leading-relaxed text-graphite">{it.text}</p>
                {it.points ? (
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {it.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[15px] text-anthracite">
                        <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange-deep" />
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl bg-sand lg:hidden">
                  <Image src={it.image.src} alt={it.image.alt} fill sizes="90vw" className="object-cover" style={{ objectPosition: it.image.position }} />
                  <span className="absolute top-3 left-3 rounded-lg bg-ink/55 px-2.5 py-1 text-xs text-stone/85 backdrop-blur-md">Photo d&apos;illustration</span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:col-span-6 lg:block">
        <figure
          className={cn(
            "sticky top-28 aspect-[4/5] overflow-hidden rounded-3xl",
            tone === "stone" ? "bg-sand" : "bg-sand",
          )}
        >
          {items.map((it, i) => (
            <Image
              key={it.image.src}
              src={it.image.src}
              alt={i === active ? it.image.alt : ""}
              aria-hidden={i !== active}
              fill
              sizes="(min-width: 1024px) 45vw, 1px"
              className={cn(
                "object-cover transition-[opacity,scale] duration-500 ease-out-expo",
                i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
              )}
              style={{ objectPosition: it.image.position }}
            />
          ))}
          <figcaption className="absolute top-4 left-4 rounded-lg bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md">
            Photo d&apos;illustration
          </figcaption>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-6 pt-20">
            <p className="font-display text-title text-stone">{items[active].title}</p>
          </div>
        </figure>
      </div>
    </div>
  );
}
