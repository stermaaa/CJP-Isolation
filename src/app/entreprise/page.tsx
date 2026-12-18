import { PageHero } from "@/components/page/page-hero";
import { FeatureCards, Section } from "@/components/page/prose-split";
import { Commitments } from "@/components/sections/commitments";
import { PhotoGallery } from "@/components/sections/photo-gallery";
import { CtaBand } from "@/components/sections/cta-band";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ServiceArea } from "@/components/sections/service-area";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { photos } from "@/data/photos";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "L'entreprise",
  description: `${company.name}, entreprise d'isolation et de menuiserie installée à ${company.address.city} : isolation intérieure, isolation extérieure et menuiseries dans le Nord.`,
  path: "/entreprise",
});

export default function EntreprisePage() {
  return (
    <>
      <PageHero
        trail={[{ name: "L'entreprise", path: "/entreprise" }]}
        eyebrow="L'entreprise"
        title={
          <>
            Une entreprise du Nord, <Accent>au service de votre confort.</Accent>
          </>
        }
        lead={`${company.name} est une entreprise indépendante installée à ${company.address.city}. Nous isolons les maisons par l'intérieur et par l'extérieur, et nous remplaçons portes, fenêtres et volets, pour améliorer le confort et la performance énergétique des logements du Nord.`}
        photo={photos.fenetresFacade}
      />
      <Section
        id="metiers"
        eyebrow="Nos trois métiers"
        title={
          <>
            Isolation et menuiserie, <Accent>sous un même toit.</Accent>
          </>
        }
        intro="Murs, toiture, planchers, façade et ouvertures : traiter l'ensemble de l'enveloppe avec une seule entreprise, c'est éviter les travaux qui se contredisent."
      >
        <FeatureCards items={services.map((s) => ({ tag: s.index, title: s.title, text: s.summary, image: s.image }))} />
      </Section>
      <Section
        id="atouts"
        eyebrow="Notre façon de travailler"
        title={
          <>
            Ce qui fait <Accent>la différence sur un chantier.</Accent>
          </>
        }
        intro="Les principes que nous appliquons sur chaque projet, de la première visite à la fin des travaux."
      >
        <FeatureCards
          items={[
            { title: "Qualité d'exécution", text: "Un travail soigné, des finitions propres et des matériaux choisis pour durer." },
            { title: "Une équipe de spécialistes", text: "Isolation intérieure, isolation extérieure et menuiserie : chaque métier est maîtrisé par l'équipe qui intervient chez vous." },
            { title: "Des solutions sur mesure", text: "Chaque maison est différente. Nous adaptons la solution à votre logement, à vos envies et à votre budget." },
            { title: "Des matériaux plus respectueux", text: "Lorsque le projet s'y prête, nous proposons des isolants écologiques." },
            { title: "Rapidité et réactivité", text: "Une intervention rapide et un interlocuteur joignable du devis à la fin du chantier." },
            { title: "Des conseils impartiaux", text: "Entreprise indépendante, nous vous conseillons la solution adaptée à votre maison, en toute transparence, avec un devis clair et un rapport détaillé." },
          ]}
        />
      </Section>
      <Section
        id="devis"
        tone="stone"
        layout="split"
        eyebrow="Votre devis"
        title={
          <>
            Un devis pensé <Accent>pour votre maison.</Accent>
          </>
        }
        intro="Pour vous proposer la bonne solution, nous tenons compte de plusieurs éléments, étudiés ensemble lors de la visite."
      >
        <ul className="grid gap-3 sm:grid-cols-2">
          {[
            ["L'habitation", "Son origine, son année et ses caractéristiques."],
            ["Le style", "L'architecture de la maison et l'aspect que vous souhaitez lui donner."],
            ["La localité", "L'environnement et les règles d'urbanisme de votre commune."],
            ["Vos souhaits", "Confort, esthétique, finitions : ce qui compte pour vous."],
            ["Votre budget", "Une proposition claire, adaptée à l'enveloppe que vous prévoyez."],
          ].map(([t, d]) => (
            <li key={t} className="reveal rounded-2xl bg-white p-6 ring-1 ring-border">
              <p className="font-display text-lg text-anthracite">{t}</p>
              <p className="mt-1.5 text-graphite">{d}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Commitments />
      <ProcessSteps />
      <PhotoGallery
        title={
          <>
            Nos métiers <Accent>en images.</Accent>
          </>
        }
        images={[photos.couvreur, photos.maisonCrepuscule, photos.artisanPerceuse, photos.salonCheminee, photos.poseTuiles, photos.chantierPlans, photos.outils, photos.maisonBois, photos.enduitTruelle]}
      />
      <ServiceArea />
      <section aria-labelledby="identite-title" className="pb-24 lg:pb-32">
        <div className="container-site">
          <div className="reveal grid gap-8 rounded-3xl bg-sand/60 p-8 ring-1 ring-border lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-4">
              <h2 id="identite-title" className="font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.05] tracking-tight">L&apos;entreprise en bref</h2>
              <p className="mt-3 text-graphite">Les informations officielles de {company.name}.</p>
            </div>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-8">
              {[
                ["Forme juridique", `${company.legal.form} au capital de ${company.legal.capital}`],
                ["Immatriculation", company.legal.rcs],
                ["Gérant", company.legal.manager],
                ["Adresse", `${company.address.street}, ${company.address.postalCode} ${company.address.city}`],
                ["Zone d'intervention", "Denain, Bruay-sur-l'Escaut et le Nord (59)"],
                ["Métiers", "Isolation intérieure, isolation extérieure, menuiserie"],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-anthracite/10 pt-4">
                  <dt className="text-sm text-mist">{k}</dt>
                  <dd className="mt-1 font-medium text-anthracite">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
