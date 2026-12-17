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
            Une entreprise du Nord, <span className="text-orange">au service de votre confort.</span>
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
      <Commitments />
      <ProcessSteps />
      <PhotoGallery
        title={
          <>
            Nos métiers <Accent tone="dark">en images.</Accent>
          </>
        }
        images={[photos.couvreur, photos.maisonCrepuscule, photos.artisanPerceuse, photos.salonCheminee, photos.poseTuiles, photos.chantierPlans, photos.outils, photos.maisonBois, photos.enduitTruelle]}
      />
      <ServiceArea />
      <CtaBand />
    </>
  );
}
