import type { Metadata } from "next";
import { Commitments } from "@/components/sections/commitments";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { HomeHero } from "@/components/sections/home-hero";
import { ProcessSteps } from "@/components/sections/process-steps";
import { ServiceArea } from "@/components/sections/service-area";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { homeFaq } from "@/data/faq";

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
      <ServicesShowcase />
      <Commitments />
      <ProcessSteps />
      <ServiceArea />
      <FaqSection items={homeFaq} />
      <CtaBand />
    </>
  );
}
