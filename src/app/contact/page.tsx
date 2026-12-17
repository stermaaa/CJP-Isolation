import { ContactForm } from "@/components/forms/contact-form";
import { CompanyMap } from "@/components/sections/company-map";
import { ContactCards } from "@/components/page/contact-cards";
import { PageHero } from "@/components/page/page-hero";
import { Section } from "@/components/page/prose-split";
import { CtaBand } from "@/components/sections/cta-band";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contactez CJP Isolation à ${company.address.city} : téléphone ${company.phone.display}, e-mail et adresse. Isolation et menuiserie dans le Nord.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact"
        title={
          <>
            Une question, un projet ? <Accent tone="dark">Parlons-en.</Accent>
          </>
        }
        lead={`CJP Isolation est installée à ${company.address.city}, dans le Nord. Appelez-nous ou écrivez-nous via le formulaire ci-dessous.`}
        ctas={false}
      />
      <section aria-labelledby="ecrire" className="py-24 lg:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SectionHeading
              id="ecrire"
              eyebrow="Écrivez-nous"
              title={
                <>
                  Votre message, <Accent>en deux minutes.</Accent>
                </>
              }
              intro="Décrivez votre projet ou posez votre question : CJP Isolation vous répond par téléphone ou par e-mail."
            />
            <CompanyMap className="reveal mt-12 hidden aspect-[4/5] w-full lg:block" />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
      <Section
        id="coordonnees"
        tone="stone"
        eyebrow="Nos coordonnées"
        title={
          <>
            Trois façons <Accent>de nous joindre.</Accent>
          </>
        }
      >
        <ContactCards />
        <CompanyMap className="reveal mt-4 aspect-[4/5] w-full sm:aspect-[16/9] lg:hidden" />
      </Section>
      <CtaBand />
    </>
  );
}
