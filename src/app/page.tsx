import type { Metadata } from "next";
import { Commitments } from "@/components/sections/commitments";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { HomeHero } from "@/components/sections/home-hero";
import { PhotoGallery } from "@/components/sections/photo-gallery";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ServiceArea } from "@/components/sections/service-area";
import { ServicesBento } from "@/components/sections/services-bento";
import { homeFaq } from "@/data/faq";
import { photos } from "@/data/photos";
import { Accent } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: { absolute: "CJP Isolation | Isolation et menuiserie à Denain (Nord)" },
  description:
    "Entreprise d'isolation et de menuiserie à Denain : isolation intérieure, isolation extérieure (ITE), fenêtres, portes et volets PVC, bois, alu. Devis gratuit dans le Nord.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ServicesBento />
      <Commitments />
      <ProcessSteps />
      <PhotoGallery
        tone="light"
        title={
          <>
            Du chantier au salon&nbsp;: <Accent>l&apos;univers de nos métiers.</Accent>
          </>
        }
        images={[photos.couvreur, photos.salonCheminee, photos.maisonCrepuscule, photos.isolantProjete, photos.fenetreBanquette, photos.facadeEchafaudage, photos.maisonBardageNoir, photos.chambreCombles, photos.poseTuiles, photos.porteEntree, photos.enduitTruelle, photos.salonLumineux]}
      />
      <ServiceArea />
      <FaqSection items={homeFaq} />
      <CtaBand />
    </>
  );
}
