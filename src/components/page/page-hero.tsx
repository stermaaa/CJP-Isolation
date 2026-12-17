import Image from "next/image";
import { CtaLink } from "@/components/ui/cta-link";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import type { Photo } from "@/data/photos";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";

/**
 * En-tête des pages intérieures : fond sombre (comme l'accueil), titre condensé,
 * chapeau, appels à l'action, et photo d'illustration légendée et créditée.
 */
export function PageHero({
  trail,
  eyebrow,
  title,
  lead,
  photo,
  ctas = true,
}: {
  trail: Crumb[];
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  photo?: Photo & { position?: string };
  ctas?: boolean;
}) {
  return (
    <section aria-labelledby="page-title" data-header-dark className="relative overflow-hidden bg-ink pt-32 pb-16 text-stone lg:pt-40 lg:pb-24">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <div className={photo ? "lg:col-span-7" : "lg:col-span-10"}>
          <Breadcrumbs trail={trail} />
          <p className="eyebrow mt-10 inline-flex items-center gap-2.5 text-orange">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            {eyebrow}
          </p>
          <h1 id="page-title" className="mt-6 font-display text-h1">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-lead text-stone/70">{lead}</p>
          {ctas ? (
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaLink href={quoteHref} size="lg">
                Demander un devis gratuit
              </CtaLink>
              <CtaLink href={company.phone.href} variant="outline-light" size="lg">
                {company.phone.display}
              </CtaLink>
            </div>
          ) : null}
        </div>
        {photo ? (
          <figure className="relative aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[16/10] lg:col-span-5 lg:aspect-[4/5]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
            <figcaption className="absolute inset-x-3 bottom-3 w-fit max-w-[calc(100%-1.5rem)] rounded-2xl bg-ink/65 px-3 py-1.5 text-xs text-stone/80 backdrop-blur">
              {photo.place ? <span className="text-stone">{photo.place} · </span> : null}
              Photo d&apos;illustration{photo.credit ? ` · ${photo.credit}` : ""}
            </figcaption>
          </figure>
        ) : null}
      </div>
    </section>
  );
}
