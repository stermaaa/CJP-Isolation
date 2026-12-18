import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { CopyEmail } from "@/components/contact/copy-email";
import { ContactForm } from "@/components/forms/contact-form";
import { Breadcrumbs } from "@/components/page/breadcrumbs";
import { CompanyMap } from "@/components/sections/company-map";
import { ShineBorder } from "@/components/21st/shine-border";
import { Accent, Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { SoftBackdrop } from "@/components/ui/soft-backdrop";
import { company, googleMapsDirectionsUrl } from "@/data/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contactez CJP Isolation à ${company.address.city} : formulaire, téléphone ${company.phone.display} et e-mail ${company.email}. Isolation et menuiserie dans le Nord.`,
  path: "/contact",
});

/**
 * Page contact : le formulaire est visible dès l'arrivée, à côté des trois
 * moyens de contact (e-mail mis en avant, téléphone, adresse). La carte suit.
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
              <ul className="space-y-3">
                {/* E-mail, mis en avant */}
                <li className="enter" style={{ "--d": 0.24 } as React.CSSProperties}>
                  <div className="relative overflow-hidden rounded-2xl bg-white p-5 shadow-[0_20px_50px_-30px_rgb(0_0_0/0.3)] ring-1 ring-border">
                    <ShineBorder borderWidth={1.5} duration={12} shineColor={["#f58135", "#ffd2ad"]} />
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff3ea] text-orange-deep">
                        <Mail className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm text-graphite">Par e-mail</p>
                        <a href={`mailto:${company.email}`} className="block truncate font-display text-xl text-anthracite hover:underline sm:text-2xl">
                          {company.email}
                        </a>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <a
                        href={`mailto:${company.email}?subject=${encodeURIComponent("Demande de devis")}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-anthracite px-3 text-sm font-medium text-white transition-colors hover:bg-[#2a2a2e]"
                      >
                        Écrire un e-mail <ArrowUpRight className="size-4 text-orange" aria-hidden="true" />
                      </a>
                      <CopyEmail email={company.email} />
                      <span className="text-xs text-mist">Photos de votre maison bienvenues.</span>
                    </div>
                  </div>
                </li>
                <li className="enter" style={{ "--d": 0.32 } as React.CSSProperties}>
                  <a href={company.phone.href} className="group flex items-center gap-3 rounded-2xl bg-white/80 p-5 ring-1 ring-border transition-shadow hover:shadow-[0_16px_40px_-28px_rgb(0_0_0/0.35)]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-anthracite">
                      <Phone className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-graphite">Par téléphone</span>
                      <span className="block font-display text-2xl tabular-nums text-anthracite">{company.phone.display}</span>
                    </span>
                    <ArrowUpRight className="ml-auto size-4 text-mist transition-transform group-hover:rotate-45" aria-hidden="true" />
                  </a>
                </li>
                <li className="enter" style={{ "--d": 0.4 } as React.CSSProperties}>
                  <a href={googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl bg-white/80 p-5 ring-1 ring-border transition-shadow hover:shadow-[0_16px_40px_-28px_rgb(0_0_0/0.35)]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sand text-anthracite">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-graphite">Notre adresse</span>
                      <span className="block font-semibold text-anthracite">
                        {company.address.street}, {company.address.postalCode} {company.address.city}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto size-4 text-mist transition-transform group-hover:rotate-45" aria-hidden="true" />
                    <span className="sr-only"> (itinéraire dans Google Maps, nouvel onglet)</span>
                  </a>
                </li>
              </ul>
              <p className="enter mt-5 flex items-center gap-2 text-sm text-graphite" style={{ "--d": 0.48 } as React.CSSProperties}>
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
