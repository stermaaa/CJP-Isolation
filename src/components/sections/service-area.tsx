import { MapPin, Phone } from "lucide-react";
import { ShimmerCta } from "@/components/ui/shimmer-cta";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company, googleMapsUrl } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { IconBadge } from "@/components/ui/icon-badge";
import { CompanyMap } from "./company-map";

/**
 * Zone d'intervention. Volontairement sans liste de communes tant que
 * l'entreprise n'a pas validé sa zone réelle (pas de pages « ville » artificielles).
 */
export function ServiceArea() {
  return (
    <section aria-labelledby="area-title" className="snap-section flex lg:min-h-svh flex-col justify-center py-16 sm:py-24 lg:pt-28 lg:pb-12">
      <div className="container-site grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <CompanyMap className="reveal order-2 aspect-[4/5] max-h-[62svh] lg:order-none w-full sm:aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:h-[min(42rem,calc(100svh-10rem))] lg:max-h-none" />

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading
            id="area-title"
            eyebrow="Zone d'intervention"
            title={
              <>
                Installés à {company.address.city}, <Accent>au service du Nord.</Accent>
              </>
            }
            intro={
              <>
                <span className="md:hidden">Nous intervenons chez les particuliers de tout le Nord.</span>
                <span className="hidden md:inline">
                  Nous intervenons chez les particuliers du département du Nord. Indiquez votre code postal dans votre demande de devis, ou appelez-nous : nous vous répondons tout de suite si votre commune est couverte.
                </span>
              </>
            }
          />

          <dl className="mt-12 hidden gap-4 sm:grid sm:grid-cols-2">
            <div className="rounded-xl bg-paper p-6 ring-1 ring-border">
              <dt className="eyebrow text-graphite">Adresse</dt>
              <dd className="mt-4">
                <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-4">
                  <IconBadge icon={MapPin} size="sm" />
                  <span className="group-hover:underline">
                    {company.address.street}
                    <br />
                    {company.address.postalCode} {company.address.city}
                  </span>
                  <span className="sr-only"> (ouvre Google Maps dans un nouvel onglet)</span>
                </a>
              </dd>
            </div>
            <div className="rounded-xl bg-paper p-6 ring-1 ring-border">
              <dt className="eyebrow text-graphite">Téléphone</dt>
              <dd className="mt-4">
                <a href={company.phone.href} className="inline-flex items-center gap-4 font-display text-3xl tabular-nums hover:text-graphite">
                  <IconBadge icon={Phone} size="sm" />
                  {company.phone.display}
                </a>
              </dd>
            </div>
          </dl>

          <ShimmerCta href={quoteHref} tone="dark" className="mt-10 hidden w-fit sm:inline-flex">
            Demander un devis
          </ShimmerCta>
        </div>
        <ShimmerCta href={quoteHref} tone="dark" className="order-3 -mt-4 w-full justify-center sm:hidden">
          Demander un devis
        </ShimmerCta>
      </div>
    </section>
  );
}
