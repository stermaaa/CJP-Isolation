import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { PhotoFrame } from "@/components/ui/photo-frame";
import { photos } from "@/data/photos";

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
    <section aria-labelledby="why-title" className="bg-sand/70 py-24 lg:py-36">
      <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            id="why-title"
            eyebrow="Pourquoi CJP Isolation"
            title={
              <>
                Penser la maison <Accent>comme un tout.</Accent>
              </>
            }
            intro="Une maison perd sa chaleur par les murs, la toiture, les sols et les ouvertures. Traiter ces points ensemble, c'est éviter les travaux qui se contredisent."
          />
          <PhotoFrame
            photo={photos.maisonNuit}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="reveal mt-12 aspect-[4/5] max-w-xl"
          />
        </div>

        <ol className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-6 lg:col-start-7 lg:self-center">
          {points.map((p, i) => (
            <li
              key={p.title}
              className="reveal group flex flex-col rounded-3xl bg-paper p-7 shadow-hairline ring-1 ring-anthracite/[0.06] lg:p-8"
            >
              <span
                aria-hidden="true"
                className="grid size-11 place-items-center rounded-full bg-anthracite font-display text-lg text-orange tabular-nums"
              >
                {i + 1}
              </span>
              <h3 className="mt-10 font-display text-title">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-graphite">{p.text}</p>
            </li>
          ))}
          {company.certifications.map((c) => (
            <li key={c.name} className="reveal rounded-3xl bg-paper p-7 ring-1 ring-anthracite/[0.06] lg:p-8">
              <h3 className="font-display text-title">{c.name}</h3>
              <p className="mt-3 leading-relaxed text-graphite">{c.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
