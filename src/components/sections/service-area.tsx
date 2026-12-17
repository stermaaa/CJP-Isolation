import { MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { CtaLink } from "@/components/ui/cta-link";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company, googleMapsUrl } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { photos } from "@/data/photos";

/**
 * Zone d'intervention. Volontairement sans liste de communes tant que
 * l'entreprise n'a pas validé sa zone réelle (pas de pages « ville » artificielles).
 */
export function ServiceArea() {
  return (
    <section aria-labelledby="area-title" className="py-24 lg:py-36">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <figure className="reveal relative aspect-[4/5] overflow-hidden rounded-3xl lg:col-span-5">
          <Image
            src={photos.denainMaison.src}
            alt={photos.denainMaison.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-4 bottom-4 flex flex-col items-start gap-3">
            <span className="rounded-2xl bg-paper/90 px-4 py-3 backdrop-blur">
              <span className="block font-display text-5xl leading-none">59</span>
              <span className="text-sm text-graphite">Département du Nord</span>
            </span>
            <figcaption className="rounded-full bg-ink/60 px-2.5 py-1 text-xs text-stone/80 backdrop-blur">
              {photos.denainMaison.place} · Photo d&apos;illustration · {photos.denainMaison.credit}
            </figcaption>
          </div>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="area-title"
            eyebrow="Zone d'intervention"
            title={
              <>
                Installés à {company.address.city}, <Accent>au service du Nord.</Accent>
              </>
            }
            intro="Nous intervenons chez les particuliers du département du Nord. Indiquez votre code postal dans votre demande de devis, ou appelez-nous : nous vous répondons tout de suite si votre commune est couverte."
          />

          <dl className="mt-12 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-paper p-6 ring-1 ring-anthracite/[0.06]">
              <dt className="eyebrow text-graphite">Adresse</dt>
              <dd className="mt-4">
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex gap-2.5">
                  <MapPin className="mt-1 size-4 shrink-0 text-orange-deep" aria-hidden="true" />
                  <span className="group-hover:underline">
                    {company.address.street}
                    <br />
                    {company.address.postalCode} {company.address.city}
                  </span>
                  <span className="sr-only"> (ouvre Google Maps dans un nouvel onglet)</span>
                </a>
              </dd>
            </div>
            <div className="rounded-3xl bg-paper p-6 ring-1 ring-anthracite/[0.06]">
              <dt className="eyebrow text-graphite">Téléphone</dt>
              <dd className="mt-4">
                <a href={company.phone.href} className="inline-flex items-center gap-2.5 font-display text-3xl tabular-nums hover:text-orange-deep">
                  <Phone className="size-5 text-orange-deep" aria-hidden="true" />
                  {company.phone.display}
                </a>
              </dd>
            </div>
          </dl>

          <CtaLink href={quoteHref} variant="dark" size="lg" className="mt-10">
            Demander un devis
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
