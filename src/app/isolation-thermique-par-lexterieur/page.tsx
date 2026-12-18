import { AlternatingRows, GoodToKnow, NumberedRows, OnThisPage, RelatedServices } from "@/components/metier/blocks";
import { FeatureShowcase } from "@/components/metier/feature-showcase";
import { PageHero } from "@/components/page/page-hero";
import { FeatureCards, Section } from "@/components/page/prose-split";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PhotoGallery } from "@/components/sections/photo-gallery";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { iteFaq } from "@/data/faq";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Isolation thermique par l'extérieur (ITE) à Denain",
  description:
    "Isolation des façades par l'extérieur à Denain et dans le Nord : ITE sous enduit, sous bardage ou plaquettes de parement, isolants, étapes du chantier et finitions. Devis gratuit.",
  path: "/isolation-thermique-par-lexterieur",
});

const benefits = [
  {
    kicker: "À l'intérieur",
    title: "Aucun mètre carré perdu, aucune pièce à vider",
    text: "Tout se passe côté rue et côté jardin : l'isolant est posé sur les murs extérieurs. Vous continuez à vivre normalement chez vous pendant le chantier, et les pièces gardent leurs dimensions.",
    points: ["Pas de doublage dans les pièces", "Pas de déménagement des meubles", "Plinthes, prises et radiateurs restent en place"],
    image: photos.facadeFilets,
  },
  {
    kicker: "Ponts thermiques",
    title: "Une enveloppe continue, du sol à la toiture",
    text: "Posé côté extérieur, l'isolant passe devant les nez de planchers et les murs de refend : ces jonctions, où la chaleur s'échappe quand on isole par l'intérieur, sont recouvertes sans interruption.",
    points: ["Jonctions murs et planchers traitées", "Maçonnerie protégée du froid et des intempéries", "Murs plus chauds au toucher, l'hiver comme l'été"],
    image: photos.panneauxIsolants,
  },
  {
    kicker: "Façade",
    title: "Isoler et ravaler en une seule intervention",
    text: "Une isolation par l'extérieur se termine par une finition neuve. C'est le moment de changer l'aspect de la maison : teinte d'enduit, bardage ou aspect brique avec des plaquettes de parement.",
    points: ["Fissures et façade fatiguée recouvertes", "Choix de teinte sur nuancier", "Un seul chantier, un seul échafaudage"],
    image: photos.maisonCrepuscule,
  },
];

const systems = [
  {
    kicker: "Le système le plus répandu",
    title: "ITE sous enduit",
    text: "Des panneaux isolants sont collés et chevillés sur le mur, puis recouverts d'un sous-enduit armé d'un treillis en fibre de verre. Un enduit de finition, teinté dans la masse, vient fermer le système.",
    points: ["Panneaux calés-chevillés", "Sous-enduit + treillis d'armature", "Enduit gratté, taloché ou ribbé", "Nuancier de teintes"],
    image: photos.enduitTexture,
  },
  {
    kicker: "Une façade ventilée",
    title: "ITE sous bardage",
    text: "Une ossature est fixée au mur, l'isolant est glissé entre les montants, puis protégé par un pare-pluie. Les lames du bardage sont posées sur des tasseaux qui ménagent une lame d'air ventilée.",
    points: ["Ossature bois ou métal", "Isolant semi-rigide", "Pare-pluie + lame d'air", "Lames bois, PVC ou fibrociment"],
    image: photos.maisonBardageNoir,
  },
  {
    kicker: "L'aspect brique du Nord",
    title: "Plaquettes de parement",
    text: "De fines plaquettes de terre cuite sont collées sur l'isolant et jointoyées comme un vrai mur de briques. La maison est isolée sans perdre l'aspect qui fait le charme des rues du Nord.",
    points: ["Aspect brique conservé", "Plaquettes d'angle pour les retours", "Joints teintés", "Idéal en maison de ville"],
    image: photos.maisonPorteBleue,
  },
  {
    kicker: "Ce que l'on pose sur le mur",
    title: "Les isolants",
    text: "Le choix de l'isolant dépend du support, de la finition et de l'exposition de la façade. Nous vous expliquons nos préconisations lors de l'étude, et les indiquons clairement sur le devis.",
    points: ["Polystyrène expansé (PSE)", "PSE graphité", "Laine de roche", "Fibre de bois"],
    image: photos.isolantProjete,
  },
];

const finishes = [
  { tag: "Enduit", image: photos.enduitTruelle, title: "Enduit minéral ou organique", text: "La finition la plus courante : grain fin ou plus marqué, teinte choisie dans un nuancier." },
  { tag: "Bardage", image: photos.maisonBois, title: "Bardage bois ou PVC", text: "L'aspect chaleureux du bois, ou un rendu net et un entretien réduit avec le PVC." },
  { tag: "Bardage", image: photos.maisonBardageNoir, title: "Bardage fibrociment", text: "Des lames ou panneaux au rendu minéral, dans des teintes variées, très stables dans le temps." },
  { tag: "Parement", image: photos.maisonsTuiles, title: "Plaquettes de parement", text: "Pour retrouver l'aspect brique, typique des maisons du Nord, par-dessus l'isolant." },
];

const steps = [
  {
    title: "Visite, relevés et choix des finitions",
    text: "Nous examinons la façade : nature et état du mur, fissures, humidité, débords de toiture, appuis de fenêtres. Vous choisissez la finition et la teinte, nous chiffrons sur cette base.",
    tags: ["Diagnostic du support", "Métrés", "Nuancier"],
    image: photos.chantierPlans,
  },
  {
    title: "Installation et préparation du support",
    text: "Échafaudage, protections des abords et des menuiseries. Le mur est nettoyé, les parties qui sonnent creux sont reprises, les descentes d'eau et équipements de façade sont déposés.",
    tags: ["Échafaudage", "Nettoyage", "Reprises du mur"],
    image: photos.facadeFilets,
  },
  {
    title: "Profilé de départ et pose de l'isolant",
    text: "Un rail de départ est posé en pied de façade, au-dessus du sol. Les panneaux sont collés en quinconce, puis chevillés : l'isolant couvre le mur sans joint ouvert.",
    tags: ["Rail de départ", "Collage", "Chevillage"],
    image: photos.panneauxIsolants,
  },
  {
    title: "Sous-enduit armé",
    text: "Un sous-enduit est appliqué sur l'isolant et un treillis d'armature en fibre de verre y est marouflé. Les angles et les tableaux de fenêtres reçoivent des profilés de renfort.",
    tags: ["Treillis fibre de verre", "Cornières d'angle", "Renforts"],
    image: photos.enduitTruelle,
  },
  {
    title: "Finition",
    text: "L'enduit de finition est appliqué dans la teinte choisie, ou les lames de bardage et les plaquettes de parement sont posées sur leur support.",
    tags: ["Enduit teinté", "Bardage", "Plaquettes"],
    image: photos.enduitTexture,
  },
  {
    title: "Points singuliers et réception",
    text: "Appuis de fenêtres, couvertines, raccords en bas de toiture, repose des descentes d'eau. L'échafaudage est retiré, le chantier nettoyé, et nous faisons le tour de la façade avec vous.",
    tags: ["Appuis", "Couvertines", "Réception"],
    image: photos.maisonCrepuscule,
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
            Isoler la maison <Accent>par sa façade.</Accent>
          </>
        }
        lead={`Des panneaux isolants posés sur les murs extérieurs, puis une finition neuve : enduit, bardage ou plaquettes de parement. La maison est enveloppée sans perdre un mètre carré à l'intérieur. Nous intervenons à ${company.address.city} et dans le Nord.`}
        photo={photos.facadeEchafaudage}
      />
      <OnThisPage
        links={[
          { href: "#avantages", label: "Avantages" },
          { href: "#systemes", label: "Systèmes et isolants" },
          { href: "#finitions", label: "Finitions" },
          { href: "#etapes", label: "Le chantier" },
          { href: "#faq-title", label: "Questions" },
        ]}
      />

      <Section
        id="avantages"
        eyebrow="Pourquoi par l'extérieur"
        title={
          <>
            Une seule enveloppe, <Accent>sans coupure.</Accent>
          </>
        }
        intro="L'isolation thermique par l'extérieur (ITE) traite les murs depuis le dehors. Elle limite les ponts thermiques, protège la maçonnerie et redonne un coup de neuf à la façade."
      >
        <AlternatingRows items={benefits} />
      </Section>

      <Section
        id="systemes"
        tone="stone"
        eyebrow="Les systèmes"
        title={
          <>
            Sous enduit, sous bardage, <Accent>ou aspect brique.</Accent>
          </>
        }
        intro="Trois façons d'habiller l'isolant, et plusieurs isolants possibles. Choisissez une ligne pour voir comment elle se compose."
      >
        <FeatureShowcase items={systems} tone="stone" />
      </Section>

      <Section
        id="finitions"
        eyebrow="Les finitions"
        title={
          <>
            Le moment de <Accent>changer de visage.</Accent>
          </>
        }
        intro="Nous vous présentons les finitions et les teintes lors de l'étude, avec des échantillons, pour choisir en voyant la matière."
      >
        <FeatureCards items={finishes} columns={4} />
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
        intro="Chaque façade est différente, mais une isolation par l'extérieur sous enduit suit toujours la même logique."
      >
        <NumberedRows items={steps} />
        <div className="mt-16">
          <GoodToKnow title="Une façade qui change, ça se déclare.">
            <p>
              Une isolation par l&apos;extérieur modifie l&apos;aspect de la maison : elle passe en général par une déclaration préalable de travaux en mairie, et
              certains secteurs ont des règles particulières sur les teintes ou les matériaux.
            </p>
            <p>Nous vous indiquons les démarches à prévoir avant le démarrage du chantier.</p>
          </GoodToKnow>
        </div>
      </Section>

      <PhotoGallery
        title={
          <>
            Façades, enduits, bardages&nbsp;: <Accent>l&apos;isolation qui se voit.</Accent>
          </>
        }
        images={[photos.facadeFilets, photos.panneauxIsolants, photos.enduitTexture, photos.maisonBardageNoir, photos.facadeEchafaudage, photos.maisonBois, photos.enduitTruelle, photos.maisonPorteBleue, photos.maisonCrepuscule]}
      />
      <FaqSection
        items={iteFaq}
        title={
          <>
            Isolation extérieure&nbsp;: <Accent>vos questions.</Accent>
          </>
        }
      />
      <RelatedServices current="isolation-exterieure" />
      <CtaBand project={"Isolation par l'extérieur"} />
    </>
  );
}
