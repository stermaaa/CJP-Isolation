import { FileCheck, MapPin, Scale, UserRound } from "lucide-react";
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
  { icon: UserRound, title: "Un seul interlocuteur", text: "Murs, toiture, façade et fenêtres." },
  { icon: FileCheck, title: "Devis gratuit", text: "Un prix fixe et clair." },
  { icon: Scale, title: "Indépendants", text: "Aucune marque imposée." },
  { icon: MapPin, title: "Basés à Denain", text: "Dans tout le Nord (59)." },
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

        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 md:hidden">
          {quick.map((q, i) => (
            <li key={q.title} className="reveal" style={{ "--d": i * 0.06 } as React.CSSProperties}>
              <span className="grid size-10 place-items-center rounded-xl bg-white text-orange-deep shadow-sm ring-1 ring-border">
                <q.icon className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-3 font-display text-[1.05rem] leading-tight text-anthracite">{q.title}</p>
              <p className="mt-1 text-sm leading-snug text-graphite">{q.text}</p>
            </li>
          ))}
        </ul>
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
