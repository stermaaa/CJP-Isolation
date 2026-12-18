import { ClipboardList, FileCheck, MapPin, Palette, Scale, UserRound } from "lucide-react";
import { SwipeDeck } from "@/components/21st/swipe-deck";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { DotPattern } from "@/components/21st/dot-pattern";
import { WhyBento } from "./why-bento";

/**
 * « Pourquoi CJP » : uniquement des engagements déjà publiés sur l'ancien site
 * (devis gratuits, fixes et forfaitaires, rapport détaillé des travaux,
 * entreprise indépendante aux conseils impartiaux, finitions, Nord 59). Les qualifications (RGE, décennale…) s'ajouteront
 * automatiquement via `company.certifications` une fois les justificatifs reçus.
 */

/**
 * « Pourquoi CJP » : bento de six engagements, chacun avec une scène animée
 * (composants Magic UI de 21st.dev, voir why-bento.tsx). Tient sur un écran 16/9.
 */
const quick = [
  { icon: UserRound, title: "Un seul interlocuteur", text: "Murs, toiture, façade et menuiseries : une même entreprise coordonne tout.", tone: "bg-white" },
  { icon: FileCheck, title: "Un devis gratuit et forfaitaire", text: "Un prix fixe et clair, établi selon votre maison et votre budget.", tone: "bg-[#fff4ec]" },
  { icon: Scale, title: "Une entreprise indépendante", text: "Aucune marque imposée : la solution est choisie avec vous.", tone: "bg-sand" },
  { icon: ClipboardList, title: "Un rapport détaillé des travaux", text: "Vous savez précisément ce qui est prévu sur votre maison.", tone: "bg-white" },
  { icon: Palette, title: "Une finition à votre goût", text: "Enduit, bardage, fibrociment, brique ou plaquette de parement.", tone: "bg-[#f3f4f6]" },
  { icon: MapPin, title: "Une entreprise du Nord", text: "Installés à Denain, nous intervenons dans tout le département du Nord (59).", tone: "bg-[#fff4ec]" },
];

export function Commitments() {
  return (
    <section aria-labelledby="why-title" className="snap-section relative isolate flex lg:min-h-svh flex-col justify-center overflow-hidden py-16 sm:py-20 lg:pt-28 lg:pb-10">
      <DotPattern
        aria-hidden="true"
        width={22}
        height={22}
        cr={1.1}
        className="-z-10 text-anthracite/[0.1] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_20%,transparent_80%)]"
      />
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="why-title"
            eyebrow="Pourquoi CJP Isolation"
            className="lg:col-span-7"
            title={
              <>
                Un chantier simple, <Accent>du devis à la finition.</Accent>
              </>
            }
          />
          <p className="hidden text-lead text-graphite md:block lg:col-span-5 lg:pb-2">
            Une maison perd sa chaleur par les murs, la toiture, les sols et les ouvertures. Nous traitons ces points
            ensemble.
          </p>
        </div>

        <div className="mt-10 md:hidden">
          <SwipeDeck
            label="Nos engagements"
            cards={quick.map((q, i) => ({
              key: q.title,
              className: q.tone,
              content: (
                <>
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-white/90 text-orange-deep shadow-sm ring-1 ring-black/[0.05]">
                      <q.icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-5xl leading-none text-anthracite/10 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-auto font-display text-[1.75rem] leading-[1.05] text-balance text-anthracite">{q.title}</p>
                  <p className="mt-3 text-graphite">{q.text}</p>
                </>
              ),
            }))}
          />
        </div>
        <div className="mt-8 hidden md:block">
          <WhyBento />
        </div>
        {company.certifications.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-3">
            {company.certifications.map((c) => (
              <li key={c.name} className="rounded-lg bg-paper px-4 py-2 text-sm ring-1 ring-border">
                <strong>{c.name}</strong> · {c.detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
