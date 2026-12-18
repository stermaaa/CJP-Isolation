// Blocs éditoriaux des pages métiers.
// - AlternatingRows : photo et texte en alternance, avec puces cochées
//   (structure de « AI Feature Showcase », 21st.dev, @shadcnspace/feature-24).
// - NumberedRows : lignes numérotées 01/02/03 avec titre, texte, étiquettes
//   et vignette (structure de « Services List », 21st.dev, @balick/services-01).
// - OnThisPage : sommaire de la page en pastilles.
// - RelatedServices : renvoi vers les deux autres métiers.
import { ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PhotoFrame } from "@/components/ui/photo-frame";
import type { Photo } from "@/data/photos";
import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

export function AlternatingRows({
  items,
}: {
  items: { kicker?: string; title: string; text: string; points?: string[]; image: Photo }[];
}) {
  return (
    <div className="space-y-16 lg:space-y-24">
      {items.map((it, i) => (
        <article key={it.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-16">
          <PhotoFrame
            photo={it.image}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className={cn("aspect-[4/3] rounded-3xl lg:col-span-6", i % 2 === 1 && "lg:order-2")}
          />
          <div className={cn("lg:col-span-6", i % 2 === 1 && "lg:order-1")}>
            {it.kicker ? <p className="eyebrow text-orange-deep">{it.kicker}</p> : null}
            <h3 className="mt-3 font-display text-h3 text-balance">{it.title}</h3>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-graphite">{it.text}</p>
            {it.points ? (
              <ul className="mt-6 space-y-3">
                {it.points.map((p) => (
                  <li key={p} className="flex gap-3 text-anthracite">
                    <span aria-hidden="true" className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#fff3ea]">
                      <Check className="size-3 text-orange-deep" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export function NumberedRows({
  items,
}: {
  items: { title: string; text: string; tags?: string[]; image?: Photo }[];
}) {
  return (
    <ol className="border-t border-anthracite/15">
      {items.map((it, i) => (
        <li
          key={it.title}
          className="group grid gap-4 border-b border-anthracite/15 py-8 transition-colors duration-300 hover:bg-white/60 sm:grid-cols-12 sm:gap-6 lg:py-10"
        >
          <span className="font-display text-h3 text-anthracite/25 tabular-nums transition-colors duration-300 group-hover:text-orange-deep sm:col-span-2 lg:col-span-1">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="sm:col-span-10 lg:col-span-7">
            <h3 className="font-display text-title">{it.title}</h3>
            <p className="mt-3 max-w-2xl leading-relaxed text-graphite">{it.text}</p>
            {it.tags ? (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Mots-clés">
                {it.tags.map((t) => (
                  <li key={t} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-graphite ring-1 ring-anthracite/10">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {it.image ? (
            <div className="relative hidden aspect-[16/10] overflow-hidden rounded-2xl bg-sand sm:col-span-10 sm:col-start-3 sm:block lg:col-span-4 lg:col-start-auto">
              <Image
                src={it.image.src}
                alt={it.image.alt}
                fill
                sizes="(min-width: 1024px) 28vw, 70vw"
                className="object-cover transition-[scale] duration-700 ease-out-expo group-hover:scale-[1.04]"
                style={{ objectPosition: it.image.position }}
              />
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function OnThisPage({ links }: { links: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Sur cette page" className="border-b border-border bg-paper">
      <div className="container-site flex gap-2 overflow-x-auto py-4 [scrollbar-width:none]">
        <span className="shrink-0 self-center pr-2 text-sm text-graphite">Sur cette page</span>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="shrink-0 rounded-full bg-sand px-4 py-2 text-sm font-medium text-anthracite transition-colors hover:bg-orange/20"
          >
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function RelatedServices({ current }: { current: Service["slug"] }) {
  const others = services.filter((s) => s.slug !== current);
  return (
    <section aria-labelledby="autres-metiers" className="py-24 lg:py-32">
      <div className="container-site">
        <h2 id="autres-metiers" className="font-display text-h3">
          Penser la maison <span className="text-anthracite/40">dans son ensemble.</span>
        </h2>
        <p className="mt-4 max-w-2xl text-graphite">
          Murs, toiture et ouvertures fonctionnent ensemble : un seul interlocuteur pour les trois évite les travaux qui se contredisent.
        </p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                href={s.href}
                className="group grid h-full grid-cols-[8rem_1fr] overflow-hidden rounded-2xl bg-white ring-1 ring-border transition-shadow duration-500 hover:shadow-[0_28px_50px_-30px_rgb(0_0_0/0.35)] sm:grid-cols-[12rem_1fr]"
              >
                <div className="relative bg-sand">
                  <Image src={s.image.src} alt="" fill sizes="12rem" className="object-cover" style={{ objectPosition: s.image.position }} />
                </div>
                <div className="p-6">
                  <p className="eyebrow text-orange-deep">{s.index}</p>
                  <h3 className="mt-2 font-display text-title">{s.title}</h3>
                  <p className="mt-2 text-sm text-graphite">{s.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                    Découvrir <ArrowUpRight aria-hidden="true" className="size-4 text-orange transition-transform group-hover:rotate-45" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Encadré « Bon à savoir ». */
export function GoodToKnow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <aside className="rounded-3xl bg-ink p-8 text-stone lg:p-12">
      <p className="eyebrow text-orange">Bon à savoir</p>
      <h3 className="mt-4 font-display text-h3">{title}</h3>
      <div className="mt-4 max-w-3xl space-y-3 text-lg leading-relaxed text-stone/75">{children}</div>
    </aside>
  );
}
