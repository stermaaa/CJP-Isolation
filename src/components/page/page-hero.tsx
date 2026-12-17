import BackgroundPaths from "@/components/21st/background-paths";
import { CtaLink } from "@/components/ui/cta-link";
import { ShimmerCta } from "@/components/ui/shimmer-cta";
import { PhotoFrame } from "@/components/ui/photo-frame";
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
  photo?: Photo;
  ctas?: boolean;
}) {
  return (
    <section aria-labelledby="page-title" data-header-dark className="relative overflow-hidden bg-ink pt-32 pb-16 text-stone lg:pt-40 lg:pb-24">
      {/* Rubans animés « Background Paths » (Kokonut UI, 21st.dev) */}
      <BackgroundPaths
        className="absolute inset-0 min-h-0 bg-transparent text-orange/30 dark:bg-transparent dark:text-orange/30"
        count={28}
        angle={-8}
        speed={0.5}
      >
        {null}
      </BackgroundPaths>
      <div className="relative container-site grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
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
              <ShimmerCta href={quoteHref}>Demander un devis gratuit</ShimmerCta>
              <CtaLink href={company.phone.href} variant="outline-light" size="lg">
                {company.phone.display}
              </CtaLink>
            </div>
          ) : null}
        </div>
        {photo ? (
          <PhotoFrame
            photo={photo}
            priority
            sizes="(min-width: 1024px) 40vw, 92vw"
            className="aspect-[4/5] sm:aspect-[16/10] lg:col-span-5 lg:aspect-[4/5]"
          />
        ) : null}
      </div>
    </section>
  );
}
