import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page/page-hero";
import { Section } from "@/components/page/prose-split";
import { CtaBand } from "@/components/sections/cta-band";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { photos } from "@/data/photos";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Réalisations",
  description: `Les chantiers d'isolation et de menuiserie de ${company.name} dans le Nord : photos réelles publiées avec l'accord des propriétaires.`,
  path: "/realisations",
});

// Les vrais chantiers seront publiés avec l'accord des propriétaires
// (voir CONTENT_CHECKLIST.md). La fiche ci-dessous est un EXEMPLE FICTIF,
// demandé pour la démonstration de la mise en page : à remplacer ou supprimer.
const demo = {
  title: "Isolation extérieure et fenêtres noires sur une maison en brique",
  place: "Haveluy (59)",
  tags: ["Isolation extérieure", "Menuiserie"],
  text: "Une maison des années 1930 en brique, froide en hiver, aux fenêtres d'origine fatiguées. Isolation de la façade arrière par l'extérieur avec finition enduit, conservation de la brique en façade avant, et remplacement des fenêtres par des modèles aux cadres noirs, dans l'esprit de la maison.",
  steps: ["Visite et étude du logement", "Devis détaillé poste par poste", "Pose de l'isolant et de l'enduit", "Remplacement des fenêtres"],
  images: [photos.fenetresNoiresBrique, photos.facadeEchafaudage, photos.maisonFenetresNoires],
};


export default function RealisationsPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Réalisations", path: "/realisations" }]}
        eyebrow="Réalisations"
        title={
          <>
            De vrais chantiers, <Accent>pas des images de catalogue.</Accent>
          </>
        }
        lead="Nous publierons ici les photos de nos chantiers, avant, pendant et après les travaux, avec l'accord des propriétaires. Les images que vous voyez ailleurs sur le site sont des photos d'illustration."
      />
      <section aria-labelledby="demo-title" className="pb-24 lg:pb-32">
        <div className="container-site">
          <article className="reveal overflow-hidden rounded-3xl bg-white ring-1 ring-border shadow-[0_40px_80px_-50px_rgb(0_0_0/0.35)]">
            <div className="grid gap-2 p-2 md:h-[30rem] md:grid-cols-[1.4fr_1fr] md:grid-rows-2">
              {demo.images.map((img, i) => (
                <div key={img.src} className={`relative overflow-hidden rounded-2xl bg-sand ${i === 0 ? "aspect-[4/3] md:row-span-2 md:aspect-auto" : "aspect-[16/10] md:aspect-auto"}`}>
                  <Image src={img.src} alt={img.alt} fill sizes={i === 0 ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 40vw, 100vw"} className="object-cover" style={{ objectPosition: img.position }} />
                </div>
              ))}
            </div>
            <div className="grid gap-8 p-7 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-orange/10 px-2.5 py-1 text-xs font-semibold text-orange-deep ring-1 ring-orange/25">Exemple de démonstration</span>
                  {demo.tags.map((t) => (
                    <span key={t} className="rounded-lg bg-sand px-2.5 py-1 text-xs font-semibold text-anthracite">{t}</span>
                  ))}
                </div>
                <p className="mt-5 text-sm font-semibold text-graphite">{demo.place}</p>
                <h2 id="demo-title" className="mt-1 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.05] tracking-tight text-balance">{demo.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-graphite">{demo.text}</p>
                <p className="mt-5 text-sm text-mist">
                  Chantier fictif, présenté pour montrer la future mise en page de cette rubrique. Photos d&apos;illustration, ne montrant pas un chantier de l&apos;entreprise.
                </p>
              </div>
              <ol className="space-y-3 lg:col-span-4 lg:col-start-9">
                {demo.steps.map((st, i) => (
                  <li key={st} className="flex items-center gap-3 rounded-xl bg-sand/70 px-4 py-3 text-sm font-medium text-anthracite">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white text-xs font-semibold tabular-nums ring-1 ring-border">{i + 1}</span>
                    {st}
                  </li>
                ))}
              </ol>
            </div>
          </article>
        </div>
      </section>
      <Section
        id="metiers"
        eyebrow="En attendant"
        title={
          <>
            Découvrez nos métiers <Accent>en détail.</Accent>
          </>
        }
        intro="Chaque page explique comment nous travaillons, les solutions possibles et les finitions proposées."
      >
        <ul className="grid gap-4 md:grid-cols-3">
          {services.map((s) => (
            <li key={s.href} className="reveal">
              <Link
                href={s.href}
                className="group flex h-full flex-col rounded-xl bg-paper p-7 ring-1 ring-anthracite/[0.06] transition-shadow duration-300 hover:shadow-header"
              >
                <span className="flex items-center justify-between">
                  <span className="eyebrow text-orange-deep tabular-nums">{s.index}</span>
                  <span className="grid size-10 place-items-center rounded-lg bg-anthracite text-stone transition-[rotate,background-color,color] duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-orange group-hover:text-anthracite">
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </span>
                <span className="mt-8 font-display text-title">{s.shortTitle}</span>
                <span className="mt-3 text-graphite">{s.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
