import Image from "next/image";
import { ContactCards } from "@/components/page/contact-cards";
import { PageHero } from "@/components/page/page-hero";
import { Section } from "@/components/page/prose-split";
import { CtaBand } from "@/components/sections/cta-band";
import { Accent } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { photos } from "@/data/photos";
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
            Une question, un projet ? <span className="text-orange">Parlons-en.</span>
          </>
        }
        lead={`CJP Isolation est installée à ${company.address.city}, dans le Nord. Appelez-nous, écrivez-nous ou passez nous voir.`}
        ctas={false}
      />
      <Section
        id="coordonnees"
        eyebrow="Nos coordonnées"
        title={
          <>
            Trois façons <Accent>de nous joindre.</Accent>
          </>
        }
      >
        <ContactCards />
        <figure className="reveal relative mt-4 aspect-[21/9] min-h-56 overflow-hidden rounded-3xl">
          <Image src={photos.oisyLongere.src} alt={photos.oisyLongere.alt} fill sizes="100vw" className="object-cover" />
          <figcaption className="absolute inset-x-3 bottom-3 w-fit rounded-2xl bg-ink/65 px-3 py-1.5 text-xs text-stone/80 backdrop-blur">
            <span className="text-stone">{photos.oisyLongere.place} · </span>Photo d&apos;illustration · {photos.oisyLongere.credit}
          </figcaption>
        </figure>
      </Section>
      <CtaBand />
    </>
  );
}
