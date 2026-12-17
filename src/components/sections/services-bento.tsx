// Nos métiers en « accordéon horizontal », inspiré des galeries extensibles de
// 21st.dev (« Expandable Gallery », « Image Accordion ») : sur ordinateur, le
// panneau survolé ou ciblé au clavier s'élargit lentement et dévoile son texte,
// les autres se resserrent et n'affichent qu'un titre vertical. Sur mobile, tablette et écrans tactiles, les panneaux
// s'empilent avec tout leur contenu visible. Transitions CSS uniquement.
import { ArrowUpRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { WordRotate } from "@/components/21st/word-rotate";
import { ShimmerCta } from "@/components/ui/shimmer-cta";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { services } from "@/data/services";

export function ServicesBento() {
  return (
    <section aria-labelledby="services-title" className="py-24 lg:py-36">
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
            Murs, toiture, façade, ouvertures : nous intervenons sur chaque partie qui laisse filer la chaleur, avec une
            vision d&apos;ensemble de votre logement.
          </p>
        </div>

        <ul className="svc-row reveal mt-14 lg:mt-20">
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
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/5" />
              <span className="absolute top-4 left-4 rounded-full bg-ink/55 px-3 py-1 text-xs text-stone/85 backdrop-blur-md">
                Photo d&apos;illustration
              </span>
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-stone text-anthracite transition-[rotate,background-color] duration-700 ease-out-expo group-hover:rotate-45 group-hover:bg-orange group-focus-within:bg-orange"
              >
                <ArrowUpRight className="size-5" />
              </span>

              {/* Panneau fermé : titre vertical (doublon visuel, masqué aux lecteurs d'écran) */}
              <p aria-hidden="true" className="svc-label">
                <span className="eyebrow text-orange tabular-nums">{s.index}</span>
                <span className="font-display text-3xl text-stone xl:text-4xl">{s.shortTitle}</span>
              </p>

              {/* Panneau ouvert : largeur fixe, il apparaît en fondu sans se recomposer */}
              <div className="svc-body">
                <span className="eyebrow text-orange tabular-nums">{s.index}</span>
                <h3 className="mt-3 font-display text-4xl text-stone xl:text-5xl">
                  <Link href={s.href} className="after:absolute after:inset-0 focus-visible:outline-none">
                    {s.shortTitle}
                  </Link>
                </h3>
                <p className="mt-4 max-w-md text-stone/80">{s.summary}</p>
                <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
                  {s.items.map((item) => (
                    <li key={item} className="rounded-full bg-stone/12 px-3 py-1 text-sm text-stone ring-1 ring-stone/15 backdrop-blur">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

        {/* Bandeau d'action sous les métiers */}
        <div className="reveal mt-4 flex flex-col gap-6 rounded-[2.25rem] bg-white/70 p-7 text-anthracite shadow-[0_20px_60px_-30px_rgb(0_0_0/0.25)] ring-1 ring-black/[0.05] backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between lg:p-10">
          <p className="font-display text-3xl lg:text-4xl">
            <span className="sr-only">Un projet pour vos murs, vos combles, votre façade ou vos fenêtres ?</span>
            <span aria-hidden="true" className="block">
              <span className="block">Un projet pour</span>
              {/* Mot qui change sur sa propre ligne : rien ne bouge autour de lui. */}
              <WordRotate
                words={["vos murs ?", "vos combles ?", "votre façade ?", "vos fenêtres ?"]}
                duration={2600}
                className="text-anthracite/40"
              />
            </span>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ShimmerCta href={quoteHref}>Demander un devis</ShimmerCta>
            <a
              href={company.phone.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-anthracite/15 px-6 font-semibold tabular-nums transition-colors duration-200 hover:border-anthracite/50"
            >
              <Phone className="size-4" aria-hidden="true" />
              {company.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
