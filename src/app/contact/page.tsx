import { Clock } from "lucide-react";
import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactForm } from "@/components/forms/contact-form";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CompanyMap } from "@/components/sections/company-map";
import { Accent, Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { SoftBackdrop } from "@/components/ui/soft-backdrop";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contactez CJP Isolation à ${company.address.city} : formulaire, téléphone ${company.phone.display} et e-mail ${company.email}. Isolation et menuiserie dans le Nord.`,
  path: "/contact",
});

/**
 * Page contact : le formulaire est visible dès l'arrivée, à côté des trois
 * trois moyens de contact, au même niveau (téléphone, e-mail, adresse). La carte suit.
 */
export default function ContactPage() {
  return (
    <>
      <section aria-labelledby="page-title" className="relative overflow-hidden bg-paper pt-28 pb-16 lg:pt-32 lg:pb-24">
        <SoftBackdrop paths={false} />
        <div className="relative container-site">
          <Breadcrumbs trail={[{ name: "Contact", path: "/contact" }]} tone="light" className="enter" />
          {/* Ordre mobile : titre, formulaire, puis moyens de contact.
              Sur ordinateur : titre et moyens de contact à gauche, formulaire à droite. */}
          <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
            <div className="lg:col-span-5 lg:row-start-1">
              <Eyebrow className="enter" >Contact</Eyebrow>
              <h1 id="page-title" className="enter mt-5 font-display text-h2" style={{ "--d": 0.08 } as React.CSSProperties}>
                Une question, un projet ? <Accent>Parlons-en.</Accent>
              </h1>
              <p className="enter mt-5 max-w-md text-lead text-graphite" style={{ "--d": 0.16 } as React.CSSProperties}>
                Écrivez-nous avec le formulaire, par e-mail ou par téléphone : nous vous répondons pour parler de votre
                maison.
              </p>
            </div>

            {/* Formulaire, visible dès l'arrivée */}
            <div className="enter lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1" style={{ "--d": 0.2 } as React.CSSProperties}>
              <ContactForm compact />
            </div>

            <div className="lg:col-span-5 lg:row-start-2">
              <ContactChannels className="enter" />
              <p className="enter mt-5 flex items-center gap-2 text-sm text-graphite" >
                <Clock className="size-4 text-mist" aria-hidden="true" />
                Devis gratuit et sans engagement, dans tout le Nord (59).
              </p>
            </div>

          </div>
        </div>
      </section>

      <section aria-labelledby="carte" className="pb-24 lg:pb-32">
        <div className="container-site">
          <SectionHeading
            id="carte"
            eyebrow="Nous trouver"
            title={
              <>
                Installés à {company.address.city}, <Accent>au cœur du Nord.</Accent>
              </>
            }
          />
          <CompanyMap className="reveal mt-10 aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]" />
        </div>
      </section>
    </>
  );
}
