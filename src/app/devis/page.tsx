import { ContactChannels } from "@/components/contact/contact-channels";
import { PageHero } from "@/components/page/page-hero";
import { Section } from "@/components/page/prose-split";
import { ContactForm } from "@/components/forms/contact-form";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { photos } from "@/data/photos";
import { Suspense } from "react";
import { DevisForm } from "@/components/funnel/devis-form";
import { pageMetadata } from "@/lib/seo";
import { QuotePath } from "@/components/funnel/quote-path";

export const metadata = pageMetadata({
  title: "Demande de devis gratuit",
  description: `Demandez un devis gratuit à CJP Isolation (${company.address.city}) pour vos travaux d'isolation ou de menuiserie dans le Nord.`,
  path: "/devis",
});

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
            Votre devis, <Accent>gratuit et sur mesure.</Accent>
          </>
        }
        lead="Remplissez le formulaire, appelez-nous ou envoyez-nous un e-mail : nous revenons vers vous pour parler de votre projet, puis nous préparons un devis détaillé, sans engagement."
        ctas={false}
        photo={photos.maisonsTuiles}
      />
      <section aria-labelledby="demande" className="py-24 lg:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
          <SectionHeading
            id="demande"
            eyebrow="Faire la demande"
            title={
              <>
                Décrivez votre projet, <Accent>on s&apos;occupe du reste.</Accent>
              </>
            }
            intro="Quelques informations suffisent : nous revenons vers vous pour en parler, puis nous préparons un devis détaillé, sans engagement."
          />
          <QuotePath className="mt-10 rounded-2xl bg-sand/70 p-5 sm:grid-cols-2" />
          </div>
          <div className="lg:col-span-7">
            <Suspense fallback={<ContactForm />}>
              <DevisForm />
            </Suspense>
          </div>
        </div>
      </section>
      <Section
        id="contacter"
        eyebrow="Vous préférez parler de vive voix ?"
        title={
          <>
            Par téléphone <Accent>ou par e-mail.</Accent>
          </>
        }
      >
        <ContactChannels layout="grid" map={false} />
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
            <li key={c.title} className="reveal rounded-xl bg-paper p-6 ring-1 ring-border">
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
