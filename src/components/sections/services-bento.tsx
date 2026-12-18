// Nos métiers en « accordéon horizontal », inspiré des galeries extensibles de
// 21st.dev (« Expandable Gallery », « Image Accordion ») : sur ordinateur, le
// panneau survolé ou ciblé au clavier s'élargit lentement et dévoile son texte,
// les autres se resserrent et n'affichent qu'un titre vertical. Sur mobile, tablette et écrans tactiles, les panneaux
// s'empilent avec tout leur contenu visible. Transitions CSS uniquement.
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

export function ServicesBento() {
  return (
    <section aria-labelledby="services-title" className="snap-section flex lg:min-h-svh flex-col justify-center py-16 sm:py-24 lg:pt-28 lg:pb-10">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Nos métiers"
            className="lg:col-span-8"
            title={
              <>
                Toute l&apos;enveloppe de la maison, <Accent>un seul artisan.</Accent>
              </>
            }
          />
          <p className="text-lead text-graphite lg:col-span-4 lg:pb-3">
            Murs, toiture, façade, ouvertures : chaque point par où la chaleur s&apos;échappe.
            <span className="mt-2 hidden text-sm text-mist lg:block">Survolez un métier pour en voir le détail.</span>
          </p>
        </div>

        <ul className="svc-row reveal mt-10">
          {services.map((s) => (
            <li key={s.slug} data-unveil className="svc group">
              {/* Photo à largeur fixe : seul le cadrage change pendant l'animation,
                  l'image n'est jamais redimensionnée (animation plus fluide). */}
              <div aria-hidden="true" className="svc-photo">
                <Image
                  src={s.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="svc-img object-cover"
                  style={{ objectPosition: s.image.position }}
                />
              </div>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-transparent" />
              <span className="absolute top-4 left-4 rounded-lg bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md">
                Photo d&apos;illustration
              </span>
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 grid size-12 place-items-center rounded-lg bg-white/80 text-anthracite backdrop-blur transition-[rotate,background-color] duration-700 ease-out-expo group-hover:rotate-45 group-hover:bg-white group-focus-within:bg-white"
              >
                <ArrowUpRight className="size-5" />
              </span>

              {/* Panneau fermé : titre vertical (doublon visuel, masqué aux lecteurs d'écran) */}
              <p aria-hidden="true" className="svc-label">
                <span className="eyebrow text-stone/60 tabular-nums">{s.index}</span>
                <span className="font-display text-3xl text-stone xl:text-4xl">{s.shortTitle}</span>
              </p>

              {/* Panneau ouvert : largeur fixe, il apparaît en fondu sans se recomposer */}
              <div className="svc-body">
                <span className="eyebrow text-stone/60 tabular-nums">{s.index}</span>
                <h3 className="svc-in mt-3 font-display text-4xl text-stone xl:text-5xl" style={{ "--i": 0 } as React.CSSProperties}>
                  <Link href={s.href} className="after:absolute after:inset-0 focus-visible:outline-none">
                    {s.shortTitle}
                  </Link>
                </h3>
                <p className="svc-in mt-3 max-w-sm text-stone/80" style={{ "--i": 1 } as React.CSSProperties}>{s.tagline}</p>
                <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
                  {s.items.map((item, i) => (
                    <li key={item} className="svc-in rounded-lg bg-white/15 px-3 py-1 text-sm text-stone ring-1 ring-white/20 backdrop-blur" style={{ "--i": i + 2 } as React.CSSProperties}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
