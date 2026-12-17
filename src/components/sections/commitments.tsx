import { BlurFade } from "@/components/ui/blur-fade";
import { SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { WallSectionDiagram } from "./wall-section-diagram";

/**
 * « Pourquoi CJP » : uniquement des engagements déjà publiés par l'entreprise
 * (devis gratuit et détaillé, conseil adapté, entreprise locale, isolation et
 * menuiserie réunies). Les qualifications (RGE, décennale…) s'ajouteront
 * automatiquement via `company.certifications` une fois les justificatifs reçus.
 */
const points = [
  {
    title: "Un seul interlocuteur",
    text: "Isolation intérieure, isolation extérieure et menuiseries : une même entreprise coordonne tous les travaux qui touchent à l'enveloppe de votre maison.",
  },
  {
    title: "Un devis gratuit et détaillé",
    text: "Un devis clair, établi sur mesure selon votre logement, vos attentes et votre budget, pour décider en toute transparence.",
  },
  {
    title: "Une solution adaptée à votre maison",
    text: "Type de logement, exposition, état existant : la technique et les matériaux sont choisis avec vous, au cas par cas.",
  },
  {
    title: "Une entreprise du Nord",
    text: `Installés à ${company.address.city}, nous connaissons les maisons de la région et restons joignables directement par téléphone.`,
  },
];

export function Commitments() {
  return (
    <section aria-labelledby="why-title" className="bg-sand/60 py-24 lg:py-36">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            id="why-title"
            eyebrow="Pourquoi CJP Isolation"
            title={
              <>
                Penser la maison <span className="accent-serif">comme un tout.</span>
              </>
            }
            intro="Une maison perd sa chaleur par les murs, la toiture, les sols et les ouvertures. Traiter ces points ensemble, c'est éviter les travaux qui se contredisent."
          />
          <WallSectionDiagram className="mt-14 max-w-xl text-anthracite" />
        </div>

        <ol className="grid content-start self-start gap-px overflow-hidden rounded-2xl border border-concrete bg-concrete sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:mt-6">
          {points.map((p, i) => (
            <li key={p.title} className="bg-stone p-8 lg:p-10">
              <BlurFade inView delay={i * 0.08} direction="up">
                <span className="font-display text-sm tabular-nums text-orange-deep">0{i + 1}</span>
                <h3 className="mt-8 font-display text-xl font-medium tracking-tight">{p.title}</h3>
                <p className="mt-3 text-graphite leading-relaxed">{p.text}</p>
              </BlurFade>
            </li>
          ))}
          {company.certifications.map((c) => (
            <li key={c.name} className="bg-stone p-8 lg:p-10">
              <h3 className="font-display text-xl font-medium tracking-tight">{c.name}</h3>
              <p className="mt-3 text-graphite leading-relaxed">{c.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
