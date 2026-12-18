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

        <div className="mt-8">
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
