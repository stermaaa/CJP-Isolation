import { PhotoFrame } from "@/components/ui/photo-frame";
import { ItiHouseDiagram } from "@/components/diagrams/iti-house-diagram";
import { PageHero } from "@/components/page/page-hero";
import { FeatureCards, Section } from "@/components/page/prose-split";
import { PhotoGallery } from "@/components/sections/photo-gallery";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { itiFaq } from "@/data/faq";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Isolation thermique par l'intérieur à Denain",
  description:
    "Isolation par l'intérieur à Denain et dans le Nord : murs, combles perdus, toitures et rampants, planchers bas. Schémas, composition et déroulement. Devis gratuit.",
  path: "/isolation-thermique-par-linterieur",
});

const zones = [
  {
    tag: "Combles perdus",
    image: photos.comblesIsolation,
    title: "Le grenier non habité",
    text: "Un isolant en vrac est soufflé sur le plancher du grenier, en couche régulière, sans toucher aux pièces de vie.",
  },
  {
    tag: "Toiture et rampants",
    image: photos.chambreCombles,
    title: "Les combles aménagés",
    text: "L'isolant est posé entre et sous les chevrons, puis fermé par un pare-vapeur et des plaques de plâtre.",
  },
  {
    tag: "Murs",
    image: photos.poseLaine,
    title: "Le doublage des murs",
    text: "Isolant, ossature et plaque de plâtre côté intérieur : la solution quand la façade doit rester telle quelle.",
  },
  {
    tag: "Plancher bas",
    image: photos.murOsb,
    title: "Au-dessus d'une cave",
    text: "Des panneaux isolants sont fixés sous le plancher, depuis la cave, le vide sanitaire ou le garage.",
  },
];

const when = [
  {
    title: "La façade doit rester intacte",
    text: "Brique apparente, décor ou règles d'urbanisme : l'isolation par l'intérieur ne modifie pas l'aspect extérieur.",
  },
  {
    title: "Vous avancez pièce par pièce",
    text: "Les travaux peuvent être organisés zone par zone, par exemple au fil d'une rénovation intérieure.",
  },
  {
    title: "Vous refaites l'intérieur",
    text: "Le doublage laisse des murs neufs, prêts à peindre : isolation et finitions avancent ensemble.",
  },
];

export default function ItiPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Isolation intérieure", path: "/isolation-thermique-par-linterieur" }]}
        eyebrow="Isolation thermique par l'intérieur"
        title={
          <>
            Traiter chaque paroi, <span className="text-orange">du grenier à la cave.</span>
          </>
        }
        lead={`Murs, toiture, combles perdus ou planchers bas : nous repérons les points faibles de votre logement et proposons l'isolation adaptée à chacun, à ${company.address.city} et dans le Nord.`}
        photo={photos.renovationInterieure}
      />

      <Section
        id="zones"
        eyebrow="Où isoler"
        title={
          <>
            Quatre zones, <Accent>quatre techniques.</Accent>
          </>
        }
        intro="Une maison perd sa chaleur par la toiture, les murs, le sol et les ouvertures. Chaque paroi se traite avec une technique qui lui est propre."
      >
        <ItiHouseDiagram />
        <div className="mt-6">
          <FeatureCards items={zones} columns={4} />
        </div>
      </Section>

      <Section
        id="quand"
        tone="stone"
        layout="split"
        eyebrow="Quand la choisir"
        title={
          <>
            L&apos;isolation qui <Accent>respecte la façade.</Accent>
          </>
        }
        intro="Dans le Nord, beaucoup de maisons ont une façade en brique que l'on souhaite conserver. L'isolation par l'intérieur est alors la solution naturelle."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <PhotoFrame photo={photos.fenetresFacade} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw" className="reveal min-h-96 sm:row-span-3" />
          {when.map((w) => (
            <div key={w.title} className="reveal rounded-3xl bg-paper p-6 ring-1 ring-anthracite/[0.06]">
              <h3 className="font-display text-title">{w.title}</h3>
              <p className="mt-2 text-graphite">{w.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <ProcessSteps />

      <PhotoGallery
        title={
          <>
            Combles, murs, rampants&nbsp;: <Accent tone="dark">du chantier au confort.</Accent>
          </>
        }
        images={[photos.comblesIsolation, photos.salonCheminee, photos.isolantProjete, photos.bureauCombles, photos.renovationInterieure, photos.chambreCombles, photos.poseLaine, photos.salonBaies, photos.charpente]}
      />
      <FaqSection
        items={itiFaq}
        title={
          <>
            Isolation intérieure&nbsp;: <Accent>vos questions.</Accent>
          </>
        }
      />
      <CtaBand />
    </>
  );
}
