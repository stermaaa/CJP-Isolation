// Dernier écran de l'accueil : la demande de devis directement sur la page,
// à côté des coordonnées. Le formulaire est le même que sur /contact et /devis.
import { ContactChannels } from "@/components/contact/contact-channels";
import { ContactForm } from "@/components/forms/contact-form";
import { Accent, SectionHeading } from "@/components/ui/section-heading";

export function HomeContact() {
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
          <ContactChannels map={false} className="mt-8 hidden md:block" />
        </div>
        <div className="lg:col-span-7">
          <ContactForm compact />
        </div>
      </div>
    </section>
  );
}
