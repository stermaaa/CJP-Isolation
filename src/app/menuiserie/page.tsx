import { AlternatingRows, GoodToKnow, NumberedRows, OnThisPage, RelatedServices } from "@/components/metier/blocks";
import { FeatureShowcase } from "@/components/metier/feature-showcase";
import { PageHero } from "@/components/page/page-hero";
import { FeatureCards, Section } from "@/components/page/prose-split";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PhotoGallery } from "@/components/sections/photo-gallery";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { menuiserieFaq } from "@/data/faq";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Menuiserie : fenêtres, portes et volets à Denain",
  description:
    "Remplacement de fenêtres, portes d'entrée, volets roulants ou battants et portes de garage en PVC, bois ou aluminium, posés sur mesure à Denain et dans le Nord. Pose en rénovation ou dépose totale. Devis gratuit.",
  path: "/menuiserie",
});

const products = [
  {
    kicker: "Remplacement ou neuf",
    title: "Fenêtres et portes-fenêtres",
    text: "Des fenêtres fabriquées aux cotes de vos ouvertures, avec double vitrage isolant. Ouverture à la française, oscillo-battante ou coulissante : on choisit selon la pièce et l'usage.",
    points: ["Double vitrage à isolation renforcée", "Ouverture à la française", "Oscillo-battant", "Coulissant et baies"],
    image: photos.fenetreOscillo,
  },
  {
    kicker: "L'entrée de la maison",
    title: "Portes d'entrée",
    text: "Une porte d'entrée qui ferme bien, isole et donne le ton de la façade. Pleine ou vitrée, dans le style de la maison, avec une serrure multipoints.",
    points: ["Serrure multipoints", "Panneau isolant", "Vitrage décoratif ou opaque", "Seuil adapté"],
    image: photos.porteEntree,
  },
  {
    kicker: "Occultation et protection",
    title: "Volets roulants et battants",
    text: "Des volets roulants avec coffre, manuels ou motorisés, ou des volets battants pour garder le caractère d'une façade. Ils protègent du froid l'hiver et de la chaleur l'été.",
    points: ["Volets roulants avec coffre", "Motorisation possible", "Volets battants", "Lames isolées"],
    image: photos.voletsRoulants,
  },
  {
    kicker: "Le garage",
    title: "Portes de garage",
    text: "Sectionnelle, enroulable, battante ou basculante : la porte est choisie selon l'ouverture existante, la place disponible à l'intérieur et l'usage du garage.",
    points: ["Sectionnelle", "Enroulable", "Battante ou basculante", "Motorisation"],
    image: photos.porteGarage,
  },
];

const materials = [
  {
    kicker: "Le choix le plus courant en rénovation",
    title: "PVC",
    text: "Bonne isolation, peu d'entretien et un large choix de teintes et de finitions, y compris des plaxages aspect bois.",
    points: ["Entretien réduit à un nettoyage", "Profils isolants à plusieurs chambres", "Teintes et plaxages"],
    image: photos.fenetreDoubleBattant,
  },
  {
    kicker: "Le charme du naturel",
    title: "Bois",
    text: "Chaleureux, il s'accorde avec les maisons anciennes et les façades en brique. Il demande un entretien régulier pour garder sa tenue.",
    points: ["Isolant naturellement", "Idéal en maison ancienne", "Lasure ou peinture au choix"],
    image: photos.fenetreBanquette,
  },
  {
    kicker: "La finesse",
    title: "Aluminium",
    text: "Des profils fins et rigides qui laissent passer plus de lumière, pour les grandes baies et les lignes contemporaines, avec rupture de pont thermique.",
    points: ["Profils fins, grands vitrages", "Rupture de pont thermique", "Teintes sombres stables"],
    image: photos.fenetresNoiresBrique,
  },
];

const poses = [
  {
    tag: "Pose en rénovation",
    title: "On garde l'ancien dormant",
    text: "Le cadre fixe existant, s'il est sain, reste en place : la nouvelle fenêtre vient s'y fixer. Pas de reprise des murs ni des peintures, le chantier est rapide et propre.",
  },
  {
    tag: "Dépose totale",
    title: "On retire tout le cadre",
    text: "L'ancienne fenêtre est entièrement déposée. La surface vitrée est plus grande et l'étanchéité repart à zéro, mais les tableaux et l'appui sont repris.",
  },
];

const steps = [
  {
    title: "Prise de cotes et choix",
    text: "Nous mesurons chaque ouverture et regardons l'état des dormants, des appuis et des tableaux. Vous choisissez matériau, teinte, vitrage et sens d'ouverture.",
    tags: ["Prise de cotes", "Vitrage", "Teinte"],
    image: photos.mesureChantier,
  },
  {
    title: "Fabrication sur mesure",
    text: "Chaque menuiserie est fabriquée aux dimensions relevées. Nous convenons avec vous de la date de pose dès la livraison prévue.",
    tags: ["Sur mesure", "Planning"],
    image: photos.fenetreDoubleBattant,
  },
  {
    title: "Dépose de l'ancienne menuiserie",
    text: "Protection des sols et du mobilier, puis dépose des ouvrants, ou du cadre complet en dépose totale. Les déchets sont évacués.",
    tags: ["Protections", "Dépose", "Évacuation"],
    image: photos.fenetreDepose,
  },
  {
    title: "Pose, calage et fixation",
    text: "La menuiserie est calée d'aplomb et de niveau, puis fixée dans la maçonnerie. Une fenêtre bien calée s'ouvre et se ferme sans forcer pendant des années.",
    tags: ["Aplomb", "Calage", "Fixation"],
    image: photos.fenetreEnPose,
  },
  {
    title: "Calfeutrement et étanchéité",
    text: "Mousse isolante, bande d'étanchéité et joint mastic côté extérieur : c'est ce qui empêche l'air et l'eau de passer autour du cadre.",
    tags: ["Compribande", "Mousse isolante", "Joint mastic"],
    image: photos.fenetreJoint,
  },
  {
    title: "Habillage, réglages et explications",
    text: "Habillages intérieurs et extérieurs, réglage des ouvrants, essai des volets. Nous vous montrons l'utilisation et l'entretien avant de partir.",
    tags: ["Habillage", "Réglages", "Réception"],
    image: photos.fenetreBrique,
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
            Des ouvertures qui isolent <Accent>autant qu&apos;elles embellissent.</Accent>
          </>
        }
        lead={`Fenêtres, portes d'entrée, volets et portes de garage en PVC, bois ou aluminium, fabriqués sur mesure et posés par nos soins à ${company.address.city} et dans le Nord.`}
        photo={photos.fenetreBrique}
      />
      <OnThisPage
        links={[
          { href: "#produits", label: "Ce que nous posons" },
          { href: "#materiaux", label: "PVC, bois, alu" },
          { href: "#pose", label: "Types de pose" },
          { href: "#etapes", label: "Le chantier" },
          { href: "#faq-title", label: "Questions" },
        ]}
      />

      <Section
        id="produits"
        eyebrow="Ce que nous posons"
        title={
          <>
            Toutes les ouvertures <Accent>de la maison.</Accent>
          </>
        }
        intro="Des fenêtres au garage, chaque ouverture compte dans le confort et l'isolation de la maison. Choisissez une famille pour voir le détail."
      >
        <FeatureShowcase items={products} />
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
        intro="Le bon choix dépend du style de la maison, de son exposition, de vos envies et de votre budget. Nous vous aidons à trancher, échantillons en main."
      >
        <AlternatingRows items={materials} />
      </Section>

      <Section
        id="pose"
        eyebrow="Les types de pose"
        title={
          <>
            Une fenêtre performante, <Accent>c&apos;est d&apos;abord une bonne pose.</Accent>
          </>
        }
        intro="Deux façons de remplacer une fenêtre. Nous vous conseillons l'une ou l'autre selon l'état de l'existant et le résultat recherché."
      >
        <FeatureCards items={poses} columns={2} />
      </Section>

      <Section
        id="etapes"
        tone="stone"
        eyebrow="Le chantier"
        title={
          <>
            De la prise de cotes <Accent>aux derniers réglages.</Accent>
          </>
        }
        intro="Le remplacement se fait pièce par pièce, pour que chaque ouverture reste le moins longtemps possible sans fenêtre."
      >
        <NumberedRows items={steps} />
        <div className="mt-16">
          <GoodToKnow title="Fenêtres et isolation vont ensemble.">
            <p>
              Si vous prévoyez aussi d&apos;isoler les murs, mieux vaut y penser avant de changer les fenêtres : avec une isolation par l&apos;extérieur, la
              position de la fenêtre et la taille de l&apos;appui en dépendent. Nous coordonnons les deux chantiers.
            </p>
          </GoodToKnow>
        </div>
      </Section>

      <PhotoGallery
        title={
          <>
            Fenêtres, portes, volets&nbsp;: <Accent>des ouvertures qui changent tout.</Accent>
          </>
        }
        images={[photos.fenetreBrique, photos.porteEntree, photos.voletsBattants, photos.fenetreOscillo, photos.porteGarage, photos.fenetreEnPose, photos.maisonPorteBleue, photos.fenetreDoubleBattant, photos.voletsRoulants]}
      />
      <FaqSection
        items={menuiserieFaq}
        title={
          <>
            Menuiserie&nbsp;: <Accent>vos questions.</Accent>
          </>
        }
      />
      <RelatedServices current="menuiserie" />
      <CtaBand project="Fenêtres, portes ou volets" />
    </>
  );
}
