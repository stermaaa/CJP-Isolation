import { AlternatingRows, GoodToKnow, NumberedRows, OnThisPage, RelatedServices } from "@/components/metier/blocks";
import { FeatureShowcase } from "@/components/metier/feature-showcase";
import { PageHero } from "@/components/page/page-hero";
import { FeatureCards, Section } from "@/components/page/prose-split";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PhotoGallery } from "@/components/sections/photo-gallery";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { itiFaq } from "@/data/faq";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Isolation thermique par l'intérieur à Denain",
  description:
    "Isolation par l'intérieur à Denain et dans le Nord : combles perdus, rampants et combles aménagés, doublage des murs, planchers bas. Pare-vapeur, plaques de plâtre, déroulement du chantier. Devis gratuit.",
  path: "/isolation-thermique-par-linterieur",
});

const zones = [
  {
    kicker: "Le grenier non habité",
    title: "Combles perdus",
    text: "C'est souvent par là qu'il faut commencer : la chaleur monte. Un isolant en vrac est soufflé sur le plancher du grenier en couche épaisse et régulière, sans toucher aux pièces de vie.",
    points: ["Laine soufflée en vrac", "Repères de hauteur", "Trappe d'accès isolée", "Spots et conduits protégés"],
    image: photos.comblesIsolation,
  },
  {
    kicker: "Les combles aménagés",
    title: "Toiture et rampants",
    text: "Sous la toiture habitée, l'isolant est posé entre puis sous les chevrons. Une membrane pare-vapeur assure l'étanchéité à l'air, avant la pose des plaques de plâtre.",
    points: ["Isolant entre et sous chevrons", "Membrane pare-vapeur", "Suspentes et fourrures", "Plaques de plâtre"],
    image: photos.comblesPareVapeur,
  },
  {
    kicker: "Le doublage",
    title: "Murs",
    text: "Contre les murs donnant sur l'extérieur, on monte une ossature métallique garnie d'isolant, ou on colle un complexe isolant. Les murs sont refaits à neuf, prêts à peindre.",
    points: ["Doublage sur ossature métallique", "Doublage collé", "Laine minérale ou isolant rigide", "Retours en tableaux de fenêtres"],
    image: photos.ossatureMetallique,
  },
  {
    kicker: "Au-dessus d'une cave",
    title: "Plancher bas",
    text: "Quand la maison est sur cave, vide sanitaire ou garage, des panneaux isolants sont fixés en sous-face du plancher. Le sol des pièces du rez-de-chaussée n'est plus froid sous les pieds.",
    points: ["Panneaux en sous-face", "Fixation mécanique ou collée", "Sans toucher aux sols", "Cave, garage ou vide sanitaire"],
    image: photos.murOsb,
  },
];

const when = [
  {
    kicker: "Brique apparente",
    title: "La façade doit rester telle quelle",
    text: "Beaucoup de maisons du Nord ont une façade en brique que l'on souhaite garder, ou se trouvent dans un secteur où l'aspect extérieur est encadré. L'isolation par l'intérieur ne change rien côté rue.",
    points: ["Aucune modification de façade", "Adaptée aux maisons de ville mitoyennes"],
    image: photos.fenetreBrique,
  },
  {
    kicker: "À votre rythme",
    title: "Vous avancez pièce par pièce",
    text: "Les travaux peuvent être organisés zone par zone : les combles une année, les murs d'une chambre la suivante, au fil d'une rénovation ou d'un changement d'usage.",
    points: ["Chantier découpé par pièce", "Combles perdus en priorité"],
    image: photos.comblesAmenages,
  },
  {
    kicker: "Rénovation intérieure",
    title: "Vous refaites l'intérieur",
    text: "Le doublage laisse des murs droits et neufs, prêts à peindre : c'est le bon moment pour isoler, reprendre l'électricité et refaire les finitions en même temps.",
    points: ["Murs neufs et plans", "Gaines électriques intégrées"],
    image: photos.lissageMur,
  },
];

const vigilance = [
  { tag: "01", title: "Étanchéité à l'air", text: "Le pare-vapeur est posé en continu, avec des adhésifs aux jonctions et autour des sorties de câbles : sans cela, l'air humide passe dans l'isolant." },
  { tag: "02", title: "Ventilation", text: "Une maison mieux isolée doit rester bien ventilée. Nous vérifions les entrées d'air et l'extraction avant de refermer les murs." },
  { tag: "03", title: "Électricité", text: "Prises et interrupteurs sont déplacés sur le doublage, dans des boîtiers adaptés qui ne percent pas l'étanchéité à l'air." },
  { tag: "04", title: "Ponts thermiques", text: "Retours d'isolant en tableaux de fenêtres, jonctions avec les planchers et les cloisons : les détails font la différence." },
];

const steps = [
  {
    title: "Visite et repérage des déperditions",
    text: "Nous faisons le tour de la maison, du grenier à la cave : état de la toiture et de la charpente, nature des murs, accès, réseaux électriques. Vous savez où isoler en priorité.",
    tags: ["Combles", "Murs", "Plancher bas"],
    image: photos.chantierPlans,
  },
  {
    title: "Protection et préparation",
    text: "Sols et mobilier protégés, plinthes et équipements déposés, prises repérées. Dans les combles, le plancher est dégagé et les spots protégés par des capots.",
    tags: ["Protections", "Dépose", "Repérage"],
    image: photos.renovationInterieure,
  },
  {
    title: "Ossature et isolant",
    text: "Rails, montants ou suspentes sont fixés, puis l'isolant est posé sans espace entre les panneaux. Dans les combles perdus, la laine est soufflée jusqu'à la hauteur prévue.",
    tags: ["Ossature métallique", "Laine minérale", "Soufflage"],
    image: photos.railsDoublage,
  },
  {
    title: "Pare-vapeur et étanchéité à l'air",
    text: "La membrane est tendue côté chaud, les lés se recouvrent et sont scotchés, les passages de gaines sont traités avec des manchons ou de l'adhésif.",
    tags: ["Membrane", "Adhésifs", "Manchons"],
    image: photos.comblesFenetreToit,
  },
  {
    title: "Plaques de plâtre et bandes",
    text: "Les plaques sont vissées sur l'ossature, les joints sont repris avec bandes et enduit, les angles renforcés. Les prises et interrupteurs sont remis en place.",
    tags: ["Plaques de plâtre", "Bandes", "Enduit"],
    image: photos.platreNeuf,
  },
  {
    title: "Finitions et nettoyage",
    text: "Les murs sont livrés prêts à peindre, le chantier est nettoyé, et nous faisons le point avec vous pièce par pièce.",
    tags: ["Prêt à peindre", "Nettoyage", "Réception"],
    image: photos.lissageMur,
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
            Traiter chaque paroi, <Accent>du grenier à la cave.</Accent>
          </>
        }
        lead={`Combles perdus, rampants, murs ou plancher bas : nous repérons par où votre maison perd sa chaleur et posons l'isolation adaptée à chaque paroi, à ${company.address.city} et dans le Nord.`}
        photo={photos.comblesPareVapeur}
      />
      <OnThisPage
        links={[
          { href: "#zones", label: "Où isoler" },
          { href: "#quand", label: "Quand la choisir" },
          { href: "#vigilance", label: "Les points clés" },
          { href: "#etapes", label: "Le chantier" },
          { href: "#faq-title", label: "Questions" },
        ]}
      />

      <Section
        id="zones"
        eyebrow="Où isoler"
        title={
          <>
            Quatre parois, <Accent>quatre techniques.</Accent>
          </>
        }
        intro="Une maison perd sa chaleur par la toiture, les murs, le sol et les ouvertures. Chaque paroi se traite avec une technique qui lui est propre : choisissez-en une pour voir comment on l'isole."
      >
        <FeatureShowcase items={zones} />
      </Section>

      <Section
        id="quand"
        tone="stone"
        eyebrow="Quand la choisir"
        title={
          <>
            L&apos;isolation qui <Accent>respecte la façade.</Accent>
          </>
        }
        intro="Isoler par l'intérieur, c'est la solution naturelle quand la façade ne doit pas changer, ou quand les travaux s'organisent pièce par pièce."
      >
        <AlternatingRows items={when} />
      </Section>

      <Section
        id="vigilance"
        eyebrow="Les points clés"
        title={
          <>
            Ce qui fait <Accent>une isolation durable.</Accent>
          </>
        }
        intro="L'isolant ne fait pas tout. Ces quatre points, souvent invisibles une fois les plaques posées, décident du confort pour les années qui viennent."
      >
        <FeatureCards items={vigilance} columns={4} />
      </Section>

      <Section
        id="etapes"
        tone="stone"
        eyebrow="Le chantier"
        title={
          <>
            De la visite <Accent>aux murs prêts à peindre.</Accent>
          </>
        }
        intro="Voici le déroulé type d'un doublage de murs ou d'une isolation de combles aménagés."
      >
        <NumberedRows items={steps} />
        <div className="mt-16">
          <GoodToKnow title="Commencer par le haut.">
            <p>
              L&apos;air chaud monte : une toiture ou des combles mal isolés laissent filer une bonne part de la chaleur de la maison. Quand le budget impose
              de choisir, l&apos;isolation des combles est souvent la première étape.
            </p>
          </GoodToKnow>
        </div>
      </Section>

      <PhotoGallery
        title={
          <>
            Combles, murs, rampants&nbsp;: <Accent>du chantier au confort.</Accent>
          </>
        }
        images={[photos.comblesPareVapeur, photos.ossatureMetallique, photos.laineChevrons, photos.comblesAmenages, photos.railsDoublage, photos.doublageFenetre, photos.comblesFenetreToit, photos.lissageMur, photos.chambreCombles]}
      />
      <FaqSection
        items={itiFaq}
        title={
          <>
            Isolation intérieure&nbsp;: <Accent>vos questions.</Accent>
          </>
        }
      />
      <RelatedServices current="isolation-interieure" />
      <CtaBand project={"Isolation par l'intérieur"} />
    </>
  );
}
