import type { Metadata } from "next";
import { Commitments } from "@/components/sections/commitments";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroScrollStack } from "@/components/21st/hero-scroll-stack";
import { HomeContact } from "@/components/sections/home-contact";
import { HomeHero } from "@/components/sections/home-hero";
import { PhotoCarousel } from "@/components/sections/photo-carousel";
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
      <HeroScrollStack hero={<HomeHero />} next={<ServicesBento />} />
      <Commitments />
      <ServiceArea />
      <ProcessSteps />
      {/* Sur mobile, la galerie ferait doublon avec les cartes métiers : réservée aux grands écrans. */}
      <div className="hidden md:block">
      <PhotoCarousel
        title={
          <>
            Chantiers et menuiseries&nbsp;: <Accent>la matière de nos métiers.</Accent>
          </>
        }
        images={[photos.fenetresNoiresBrique, photos.pieceIsolantProjete, photos.maisonFenetresNoires, photos.poseLaine, photos.facadeEchafaudage, photos.facadeFenetresSombres, photos.isolantProjete, photos.porteEntree, photos.comblesIsolation]}
      />
      </div>
      <FaqSection items={homeFaq} reverse />
      <HomeContact />
    </>
  );
}
