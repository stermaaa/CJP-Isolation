import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { ClipboardList, FileText, MapPin, Palette, Scale, Users } from "lucide-react";
import { DotPattern } from "@/components/21st/dot-pattern";
import { FeaturesSectionWithHoverEffects } from "@/components/21st/feature-section-with-hover-effects";

/**
 * « Pourquoi CJP » : uniquement des engagements déjà publiés sur l'ancien site
 * (devis gratuits, fixes et forfaitaires, rapport détaillé des travaux,
 * entreprise indépendante aux conseils impartiaux, finitions, Nord 59). Les qualifications (RGE, décennale…) s'ajouteront
 * automatiquement via `company.certifications` une fois les justificatifs reçus.
 */
const points = [
  {
    title: "Un seul interlocuteur",
    description: "Murs, toiture, façade et menuiseries : une même entreprise coordonne tout.",
  },
  {
    title: "Un devis gratuit et forfaitaire",
    description: "Un prix fixe et clair, établi selon votre maison, vos souhaits et votre budget.",
  },
  {
    title: "Une entreprise indépendante",
    description: "Aucune marque imposée : des conseils impartiaux, une solution choisie avec vous.",
  },
  {
    title: "Un rapport détaillé des travaux",
    description: "Vous savez précisément ce qui est prévu sur votre maison, en toute transparence.",
  },
  {
    title: "Une finition à votre goût",
    description: "Enduit avec nuancier, bardage bois, PVC ou fibrociment, brique ou plaquette.",
  },
  {
    title: "Une entreprise du Nord",
    description: `Installés à ${company.address.city}, nous intervenons dans tout le département du Nord (59).`,
  },
];

const icons = [Users, FileText, Scale, ClipboardList, Palette, MapPin];

/**
 * « Pourquoi CJP » : grille compacte « Features Section With Hover Effects »
 * (Aceternity UI, 21st.dev). Au survol : dégradé pêche, barre orange qui
 * s'allonge, titre qui glisse. Tient sur un écran 16/9.
 */
export function Commitments() {
  return (
    <section aria-labelledby="why-title" className="snap-section relative isolate flex min-h-svh flex-col justify-center overflow-hidden py-24">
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
                Pour un meilleur DPE, <Accent>une seule solution.</Accent>
              </>
            }
          />
          <p className="text-lead text-graphite lg:col-span-5 lg:pb-2">
            Une maison perd sa chaleur par les murs, la toiture, les sols et les ouvertures. Nous traitons ces points
            ensemble.
          </p>
        </div>

        <FeaturesSectionWithHoverEffects
          className="mt-12 lg:mt-16"
          features={points.map((p, i) => {
            const Icon = icons[i];
            return { ...p, icon: <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" /> };
          })}
        />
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
