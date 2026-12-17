import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { PhotoFrame } from "@/components/ui/photo-frame";
import { photos } from "@/data/photos";

/**
 * « Pourquoi CJP » : uniquement des engagements déjà publiés sur l'ancien site
 * (devis gratuits, fixes et forfaitaires, rapport détaillé des travaux,
 * entreprise indépendante aux conseils impartiaux, finitions, Nord 59). Les qualifications (RGE, décennale…) s'ajouteront
 * automatiquement via `company.certifications` une fois les justificatifs reçus.
 */
const points = [
  {
    title: "Un seul interlocuteur",
    text: "Isolation intérieure, isolation extérieure et menuiseries : une même entreprise coordonne tous les travaux qui touchent à l'enveloppe de votre maison.",
  },
  {
    title: "Un devis gratuit et forfaitaire",
    text: "Un devis fixe et clair, établi selon les caractéristiques et le style de votre maison, sa localisation, vos souhaits et votre budget.",
  },
  {
    title: "Une entreprise indépendante",
    text: "Nous ne dépendons d'aucune marque : nos conseils sont impartiaux et la solution est choisie avec vous, pour votre maison.",
  },
  {
    title: "Un rapport détaillé des travaux",
    text: "Les travaux sont décrits en détail, pour que vous sachiez précisément ce qui est prévu sur votre maison, en toute transparence.",
  },
  {
    title: "Une finition à votre goût",
    text: "Bardage bois, PVC ou fibrociment, enduit avec nuancier, brique ou plaquette de parement : la façade isolée prend le visage que vous voulez.",
  },
  {
    title: "Une entreprise du Nord",
    text: `Installés à ${company.address.city}, nous intervenons dans tout le département du Nord (59) et restons joignables directement par téléphone.`,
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
                Pour un meilleur DPE, <Accent>une seule solution.</Accent>
              </>
            }
            intro="Une maison perd sa chaleur par les murs, la toiture, les sols et les ouvertures. CJP Isolation traite ces points ensemble pour améliorer la performance énergétique de votre logement et son DPE."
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
