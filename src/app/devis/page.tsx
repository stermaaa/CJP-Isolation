import { ContactCards } from "@/components/page/contact-cards";
import { PageHero } from "@/components/page/page-hero";
import { Section } from "@/components/page/prose-split";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Demande de devis gratuit",
  description: `Demandez un devis gratuit à CJP Isolation (${company.address.city}) pour vos travaux d'isolation ou de menuiserie dans le Nord.`,
  path: "/devis",
});

// Pas de formulaire tant qu'aucun service d'envoi n'est configuré :
// on ne simule jamais un envoi. L'e-mail est pré-rempli avec les informations utiles.
const body = [
  "Bonjour,",
  "",
  "Je souhaite un devis pour :",
  "- Type de travaux (isolation intérieure, extérieure, menuiserie) :",
  "- Commune et code postal :",
  "- Type de logement (maison, appartement) et année approximative :",
  "- Description du projet :",
  "- Téléphone pour vous rappeler :",
  "",
  "Merci.",
].join("\n");
const mailto = `mailto:${company.email}?subject=${encodeURIComponent("Demande de devis")}&body=${encodeURIComponent(body)}`;

const checklist = [
  { title: "Le type de travaux", text: "Isolation intérieure, extérieure, fenêtres, portes, volets…" },
  { title: "Votre commune", text: "Pour vérifier que nous intervenons chez vous." },
  { title: "Votre logement", text: "Maison ou appartement, année approximative, surfaces si vous les connaissez." },
  { title: "Quelques photos", text: "De la façade, des fenêtres ou des combles : elles aident à préparer l'échange." },
];

export default function DevisPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Devis gratuit", path: "/devis" }]}
        eyebrow="Devis gratuit"
        title={
          <>
            Votre devis, <span className="text-orange">gratuit et sur mesure.</span>
          </>
        }
        lead="Appelez-nous ou envoyez-nous un e-mail : nous revenons vers vous pour parler de votre projet, puis nous préparons un devis détaillé, sans engagement."
        ctas={false}
        photo={photos.maisonsTuiles}
      />
      <Section
        id="contacter"
        eyebrow="Faire la demande"
        title={
          <>
            Par téléphone <Accent>ou par e-mail.</Accent>
          </>
        }
        intro="Le bouton e-mail ouvre un message déjà préparé : il vous suffit de compléter les réponses."
      >
        <ContactCards mailtoHref={mailto} />
      </Section>
      <Section
        id="preparer"
        tone="stone"
        layout="split"
        eyebrow="Pour gagner du temps"
        title={
          <>
            Ce qui nous aide <Accent>à vous répondre.</Accent>
          </>
        }
      >
        <ol className="grid gap-4 sm:grid-cols-2">
          {checklist.map((c, i) => (
            <li key={c.title} className="reveal rounded-3xl bg-paper p-6 ring-1 ring-anthracite/[0.06]">
              <span className="font-display text-3xl text-orange-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-title">{c.title}</h3>
              <p className="mt-2 text-graphite">{c.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
