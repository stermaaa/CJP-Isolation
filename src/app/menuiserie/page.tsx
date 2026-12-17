import { WindowSectionDiagram } from "@/components/diagrams/window-section-diagram";
import { PageHero } from "@/components/page/page-hero";
import { FeatureCards, Section } from "@/components/page/prose-split";
import { PhotoGallery } from "@/components/sections/photo-gallery";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { menuiserieFaq } from "@/data/faq";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Menuiserie : fenêtres, portes et volets à Denain",
  description:
    "Fenêtres, portes d'entrée, volets et portes de garage en PVC, bois ou aluminium, posés sur mesure à Denain et dans le Nord. Devis gratuit.",
  path: "/menuiserie",
});

const products = [
  { tag: "01", image: photos.fenetreBlanche, title: "Fenêtres", text: "Fenêtres et portes-fenêtres sur mesure, en remplacement ou en neuf." },
  { tag: "02", image: photos.porteEntree, title: "Portes d'entrée", text: "Une entrée qui ferme bien, isole et donne le ton de la façade." },
  { tag: "03", image: photos.facadeVolets, title: "Volets", text: "Des volets pour l'occultation, la protection et le confort d'été comme d'hiver." },
  { tag: "04", image: photos.maisonGarage, title: "Portes de garage", text: "Des portes de garage adaptées à l'ouverture existante et à l'usage." },
];

const materials = [
  {
    tag: "Matériau",
    title: "PVC",
    text: "Peu d'entretien, bonne isolation, large choix de teintes et de finitions. Un choix fréquent en rénovation.",
  },
  {
    tag: "Matériau",
    title: "Bois",
    text: "Chaleureux et naturel, il s'accorde avec les maisons anciennes. Il demande un entretien régulier.",
  },
  {
    tag: "Matériau",
    title: "Aluminium",
    text: "Des profils fins et rigides pour de grandes surfaces vitrées, avec une rupture de pont thermique.",
  },
];

export default function MenuiseriePage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Menuiserie", path: "/menuiserie" }]}
        eyebrow="Menuiserie"
        title={
          <>
            Des ouvertures qui isolent <span className="text-orange">autant qu&apos;elles embellissent.</span>
          </>
        }
        lead={`Fenêtres, portes, volets et portes de garage en PVC, bois ou aluminium, posés sur mesure à ${company.address.city} et dans le Nord.`}
        photo={photos.facadeVolets}
      />

      <Section
        id="produits"
        eyebrow="Ce que nous posons"
        title={
          <>
            Toutes les ouvertures <Accent>de la maison.</Accent>
          </>
        }
      >
        <FeatureCards items={products} columns={4} />
      </Section>

      <Section
        id="materiaux"
        tone="stone"
        eyebrow="Les matériaux"
        title={
          <>
            PVC, bois ou aluminium&nbsp;: <Accent>à chacun ses atouts.</Accent>
          </>
        }
        intro="Le bon choix dépend des caractéristiques et du style de la maison, de sa localisation, de vos souhaits et de votre budget. Nous vous aidons à choisir."
      >
        <FeatureCards items={materials} />
      </Section>

      <Section
        id="pose"
        eyebrow="La pose"
        title={
          <>
            Une fenêtre performante, <Accent>c&apos;est d&apos;abord une bonne pose.</Accent>
          </>
        }
        intro="Fixation, calfeutrement, appui et raccord avec l'isolation : ce sont les détails de pose qui rendent une fenêtre étanche à l'air et à l'eau."
      >
        <WindowSectionDiagram />
      </Section>

      <ProcessSteps />

      <PhotoGallery
        title={
          <>
            Fenêtres, portes, volets&nbsp;: <Accent tone="dark">des ouvertures qui changent tout.</Accent>
          </>
        }
        images={[photos.fenetreBanquette, photos.porteEntree, photos.fenetresFacade, photos.maisonEclairee, photos.fenetreBlanche, photos.poseFenetreToit, photos.maisonPorteBleue, photos.salonLumineux, photos.maisonGarage]}
      />
      <FaqSection
        items={menuiserieFaq}
        title={
          <>
            Menuiserie&nbsp;: <Accent>vos questions.</Accent>
          </>
        }
      />
      <CtaBand />
    </>
  );
}
