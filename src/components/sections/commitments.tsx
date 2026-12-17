import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { ClipboardList, FileText, MapPin, Palette, Scale, Users } from "lucide-react";
import { DotPattern } from "@/components/21st/dot-pattern";
import { MagicCard } from "@/components/21st/magic-card";
import { IconBadge } from "@/components/ui/icon-badge";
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

const icons = [Users, FileText, Scale, ClipboardList, Palette, MapPin];

/**
 * Grille « bento » : deux grandes photos et six engagements dans des
 * « Magic Card » (Magic UI, 21st.dev) dont le contour s'illumine sous la
 * souris, sur un fond « Dot Pattern ».
 */
export function Commitments() {
  return (
    <section aria-labelledby="why-title" className="relative isolate overflow-hidden bg-paper py-24 lg:py-36">
      <DotPattern
        aria-hidden="true"
        width={22}
        height={22}
        cr={1.1}
        className="-z-10 text-anthracite/[0.13] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_20%,transparent_80%)]"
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
          <p className="text-lead text-graphite lg:col-span-5 lg:pb-3">
            Une maison perd sa chaleur par les murs, la toiture, les sols et les ouvertures. CJP Isolation traite ces
            points ensemble pour améliorer la performance énergétique de votre logement et son DPE.
          </p>
        </div>

        <ul className="bento mt-14 lg:mt-20">
          <li className="bento-photo-a">
            <PhotoFrame photo={photos.salonCheminee} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full min-h-80 rounded-[2rem]">
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <p className="absolute inset-x-6 bottom-6 font-display text-3xl text-stone lg:inset-x-8 lg:bottom-8 lg:text-4xl">
                Isoler, c&apos;est d&apos;abord <span className="font-accent text-orange">gagner en confort.</span>
              </p>
            </PhotoFrame>
          </li>
          {points.map((p, i) => {
            const Icon = icons[i];
            return (
              <li key={p.title} className={`bento-tile reveal bento-${i + 1}`}>
                <MagicCard
                  className="h-full rounded-[2rem] p-7"
                  gradientSize={260}
                  gradientFrom="#f58135"
                  gradientTo="#ffd2ad"
                  gradientColor="#fff3ea"
                  gradientOpacity={0.9}
                >
                  <IconBadge icon={Icon} />
                  <h3 className="mt-8 font-display text-title">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-graphite">{p.text}</p>
                </MagicCard>
              </li>
            );
          })}
          <li className="bento-photo-b">
            <PhotoFrame photo={photos.chantierPlans} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full min-h-72 rounded-[2rem]" />
          </li>
          {company.certifications.map((c) => (
            <li key={c.name} className="bento-tile reveal bg-paper p-7 ring-1 ring-border">
              <h3 className="font-display text-title">{c.name}</h3>
              <p className="mt-3 leading-relaxed text-graphite">{c.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
