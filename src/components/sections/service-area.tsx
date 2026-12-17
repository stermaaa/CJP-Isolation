import { MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { company, googleMapsUrl } from "@/data/company";
import { quoteHref } from "@/data/navigation";

/**
 * Zone d'intervention. Volontairement sans liste de communes tant que
 * l'entreprise n'a pas validé sa zone réelle (pas de pages « ville » artificielles).
 */
export function ServiceArea() {
  return (
    <section aria-labelledby="area-title" className="py-24 lg:py-36">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <figure className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:col-span-5">
          <Image
            src="/images/illustrations/facades-brique-nord.jpg"
            alt="Rangée de façades en brique rouge typiques du Nord (photo d'illustration)"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          <figcaption className="absolute right-3 bottom-3 rounded-full bg-ink/60 px-2.5 py-1 text-[0.68rem] text-stone/80 backdrop-blur">
            Photo d&apos;illustration
          </figcaption>
        </figure>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="area-title"
            eyebrow="Zone d'intervention"
            title={
              <>
                Installés à {company.address.city}, <span className="accent-serif">au service du Nord.</span>
              </>
            }
            intro="Nous intervenons chez les particuliers du département du Nord. Indiquez votre code postal dans votre demande de devis, ou appelez-nous : nous vous répondons tout de suite si votre commune est couverte."
          />

          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-concrete bg-concrete sm:grid-cols-2">
            <div className="bg-stone p-6">
              <dt className="eyebrow text-graphite">Adresse</dt>
              <dd className="mt-3">
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex gap-2">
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
            <div className="bg-stone p-6">
              <dt className="eyebrow text-graphite">Téléphone</dt>
              <dd className="mt-3">
                <a href={company.phone.href} className="inline-flex items-center gap-2 font-display text-xl font-medium tabular-nums hover:text-orange-deep">
                  <Phone className="size-4 text-orange-deep" aria-hidden="true" />
                  {company.phone.display}
                </a>
              </dd>
            </div>
          </dl>

          <Link href={quoteHref} className={`${buttonVariants({ variant: "dark", size: "lg" })} mt-10 h-auto min-h-14 py-3 text-center whitespace-normal`}>
            Vérifier ma commune et demander un devis
          </Link>
        </div>
      </div>
    </section>
  );
}
