// Dernier écran de l'accueil : la demande de devis directement sur la page,
// à côté des coordonnées. Le formulaire est le même que sur /contact et /devis.
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company, googleMapsUrl } from "@/data/company";

export function HomeContact() {
  const row = "flex items-center gap-3 text-graphite transition-colors hover:text-anthracite";
  return (
    <section
      id="demande"
      aria-labelledby="contact-title"
      className="snap-section relative flex lg:min-h-svh flex-col justify-center bg-gradient-to-b from-paper to-sand/60 py-16 sm:py-24 lg:pt-24 lg:pb-12"
    >
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-title"
            eyebrow="Demande de devis"
            title={
              <>
                Parlons de votre maison. <Accent>Le devis est gratuit.</Accent>
              </>
            }
          />
          <p className="mt-6 hidden max-w-md text-lead text-graphite md:block">
            Quelques lignes suffisent : nous vous rappelons pour en discuter et préparer un devis adapté.
          </p>
          <address className="mt-8 hidden space-y-3 not-italic md:block">
            <a href={company.phone.href} className="flex items-center gap-3 font-display text-2xl text-anthracite tabular-nums">
              <Phone className="size-5 text-mist" aria-hidden="true" />
              {company.phone.display}
            </a>
            <a href={`mailto:${company.email}`} className={row}>
              <Mail className="size-4 text-mist" aria-hidden="true" />
              {company.email}
            </a>
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className={row}>
              <MapPin className="size-4 text-mist" aria-hidden="true" />
              {company.address.street}, {company.address.postalCode} {company.address.city}
              <span className="sr-only"> (ouvre Google Maps dans un nouvel onglet)</span>
            </a>
          </address>
        </div>
        <div className="lg:col-span-7">
          <ContactForm compact />
        </div>
      </div>
    </section>
  );
}
