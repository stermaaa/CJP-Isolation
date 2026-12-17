import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/page/page-hero";
import { Section } from "@/components/page/prose-split";
import { CtaBand } from "@/components/sections/cta-band";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Réalisations",
  description: `Les chantiers d'isolation et de menuiserie de ${company.name} dans le Nord : photos réelles publiées avec l'accord des propriétaires.`,
  path: "/realisations",
});

// Aucun faux projet : cette page n'affichera que de vrais chantiers de
// l'entreprise, avec l'accord des propriétaires (voir CONTENT_CHECKLIST.md).
export default function RealisationsPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Réalisations", path: "/realisations" }]}
        eyebrow="Réalisations"
        title={
          <>
            De vrais chantiers, <span className="text-orange">pas des images de catalogue.</span>
          </>
        }
        lead="Nous publierons ici les photos de nos chantiers, avant, pendant et après les travaux, avec l'accord des propriétaires. Les images que vous voyez ailleurs sur le site sont des photos d'illustration."
      />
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
                className="group flex h-full flex-col rounded-3xl bg-paper p-7 ring-1 ring-anthracite/[0.06] transition-shadow duration-300 hover:shadow-header"
              >
                <span className="flex items-center justify-between">
                  <span className="eyebrow text-orange-deep tabular-nums">{s.index}</span>
                  <span className="grid size-10 place-items-center rounded-full bg-anthracite text-stone transition-[rotate,background-color,color] duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-orange group-hover:text-anthracite">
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
