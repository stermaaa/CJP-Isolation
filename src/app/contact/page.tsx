import { PhotoFrame } from "@/components/ui/photo-frame";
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
        <PhotoFrame photo={photos.maisonNuit} sizes="100vw" className="reveal mt-4 aspect-[4/3] sm:aspect-[21/9]" />
      </Section>
      <CtaBand />
    </>
  );
}
