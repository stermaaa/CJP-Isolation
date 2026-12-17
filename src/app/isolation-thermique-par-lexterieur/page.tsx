import Image from "next/image";
import { IteLayersDiagram } from "@/components/diagrams/ite-layers-diagram";
import { IteStepsDiagram } from "@/components/diagrams/ite-steps-diagram";
import { ThermalBridgeDiagram } from "@/components/diagrams/thermal-bridge-diagram";
import { PageHero } from "@/components/page/page-hero";
import { FeatureCards, Section } from "@/components/page/prose-split";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { iteFaq } from "@/data/faq";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Isolation thermique par l'extérieur (ITE) à Denain",
  description:
    "Isolation des façades par l'extérieur à Denain et dans le Nord : principe, composition, finitions enduit, bardage ou plaquettes de parement, étapes du chantier. Devis gratuit.",
  path: "/isolation-thermique-par-lexterieur",
});

const benefits = [
  {
    title: "Aucune surface perdue",
    text: "L'isolant est posé à l'extérieur : les pièces gardent leurs dimensions, et vous n'avez pas à vider la maison.",
  },
  {
    title: "Une enveloppe continue",
    text: "L'isolant passe devant les planchers et les murs de refend, là où l'isolation intérieure est interrompue.",
  },
  {
    title: "Une façade rénovée",
    text: "Le chantier isole et refait l'aspect de la maison en une seule intervention, avec la finition de votre choix.",
  },
];

const finishes = [
  { tag: "Finition", title: "Enduit", text: "La finition la plus courante, en différentes teintes et grains, à choisir dans un nuancier." },
  { tag: "Finition", title: "Bardage PVC", text: "Des lames rapportées sur l'isolant, pour un rendu net et un entretien simple." },
  { tag: "Finition", title: "Bardage fibrociment", text: "Des lames ou panneaux au rendu plus minéral, dans des teintes variées." },
  {
    tag: "Finition",
    title: "Plaquettes de parement",
    text: "De fines plaquettes collées sur l'isolant : la solution pour retrouver un aspect brique, typique du Nord.",
  },
];

export default function ItePage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Isolation extérieure", path: "/isolation-thermique-par-lexterieur" }]}
        eyebrow="Isolation thermique par l'extérieur"
        title={
          <>
            Isoler la maison <span className="text-orange">par sa façade.</span>
          </>
        }
        lead={`Un isolant posé sur les murs extérieurs, puis une finition neuve : la maison est enveloppée sans perdre un mètre carré à l'intérieur. Nous intervenons à ${company.address.city} et dans le Nord.`}
        photo={{ ...photos.lilleEchafaudage, position: "50% 50%" }}
      />

      <Section
        id="principe"
        eyebrow="Le principe"
        title={
          <>
            Une seule enveloppe, <Accent>sans coupure.</Accent>
          </>
        }
        intro="L'isolation par l'extérieur traite les murs depuis le dehors. Elle supprime l'essentiel des ponts thermiques aux jonctions entre murs et planchers, et protège la maçonnerie des écarts de température."
      >
        <FeatureCards items={benefits} />
        <ThermalBridgeDiagram className="mt-6" />
      </Section>

      <Section
        id="composition"
        tone="stone"
        eyebrow="La composition"
        title={
          <>
            Du mur à l&apos;enduit, <Accent>couche par couche.</Accent>
          </>
        }
        intro="Voici la composition d'une isolation par l'extérieur sous enduit, le système le plus répandu. Avec un bardage, l'isolant est posé entre des ossatures qui portent les lames."
      >
        <IteLayersDiagram />
      </Section>

      <Section
        id="finitions"
        eyebrow="Les finitions"
        title={
          <>
            Le moment de <Accent>changer de visage.</Accent>
          </>
        }
        intro="L'isolation par l'extérieur est l'occasion de choisir un nouvel aspect pour la maison. Nous vous présentons les possibilités lors de l'étude."
      >
        <div className="grid gap-4 lg:grid-cols-12">
          <figure className="reveal relative min-h-80 overflow-hidden rounded-3xl lg:col-span-5 lg:row-span-2">
            <Image
              src={photos.denainRue.src}
              alt={photos.denainRue.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute inset-x-3 bottom-3 w-fit rounded-2xl bg-ink/65 px-3 py-1.5 text-xs text-stone/80 backdrop-blur">
              <span className="text-stone">{photos.denainRue.place} · </span>Photo d&apos;illustration · {photos.denainRue.credit}
            </figcaption>
          </figure>
          <div className="lg:col-span-7">
            <FeatureCards items={finishes} columns={2} />
          </div>
        </div>
      </Section>

      <Section
        id="etapes"
        tone="stone"
        eyebrow="Le chantier"
        title={
          <>
            Six étapes, <Accent>du support à la finition.</Accent>
          </>
        }
        intro="Chaque façade est différente, mais un chantier d'isolation par l'extérieur sous enduit suit toujours la même logique."
      >
        <IteStepsDiagram />
      </Section>

      <FaqSection
        items={iteFaq}
        title={
          <>
            Isolation extérieure : <Accent>vos questions.</Accent>
          </>
        }
      />
      <CtaBand />
    </>
  );
}
