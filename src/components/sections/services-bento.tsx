// Inspiré des « Bento Grid » et « Feature cards » de 21st.dev (Magic UI, MIT) :
// grille asymétrique de cartes. Adapté pour CJP : chaque carte garde sa photo
// en haut et son texte en dessous, pour que rien ne se superpose, quelle que
// soit la largeur d'écran. Survol sobre : la flèche pivote, l'ombre se lève.
import { ArrowUpRight, Phone } from "lucide-react";
import Link from "next/link";
import { CtaLink } from "@/components/ui/cta-link";
import { PhotoFrame } from "@/components/ui/photo-frame";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

function ServiceCard({ service, className, wide }: { service: Service; className?: string; wide?: boolean }) {
  return (
    <li
      className={cn(
        "group reveal relative flex flex-col gap-6 rounded-[2.25rem] bg-paper p-3 ring-1 ring-anthracite/[0.06] transition-shadow duration-300 hover:shadow-header",
        wide && "lg:grid lg:grid-cols-2 lg:items-stretch",
        className,
      )}
    >
      <PhotoFrame
        photo={service.image}
        sizes={wide ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 45vw, 100vw"}
        className={cn("aspect-[16/10] rounded-[1.75rem]", wide && "lg:aspect-auto lg:min-h-80")}
      />
      <div className="flex flex-1 flex-col px-4 pb-4 lg:px-5 lg:pb-5">
        <div className="flex items-center justify-between gap-4">
          <span className="eyebrow text-orange-deep tabular-nums">{service.index}</span>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-anthracite text-stone transition-[transform,background-color,color] duration-300 group-hover:rotate-45 group-hover:bg-orange group-hover:text-anthracite">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
        <h3 className="mt-4 font-display text-4xl lg:text-5xl">
          <Link href={service.href} className="after:absolute after:inset-0 after:rounded-[2.25rem] focus-visible:outline-none">
            {service.shortTitle}
          </Link>
        </h3>
        <p className="mt-3 max-w-md text-graphite">{service.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {service.items.map((item) => (
            <li key={item} className="rounded-full bg-stone px-3 py-1 text-sm text-anthracite">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function ServicesBento() {
  const [ite, iti, menuiserie] = services;

  return (
    <section aria-labelledby="services-title" className="py-24 lg:py-36">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Nos métiers"
            className="lg:col-span-8"
            title={
              <>
                Toute l&apos;enveloppe de la maison, <Accent>un seul artisan.</Accent>
              </>
            }
          />
          <p className="text-lead text-graphite lg:col-span-4 lg:pb-3">
            Murs, toiture, façade, ouvertures : nous intervenons sur chaque partie qui laisse filer la chaleur, avec une
            vision d&apos;ensemble de votre logement.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-2">
          <ServiceCard service={ite} />
          <ServiceCard service={iti} />
          <ServiceCard service={menuiserie} wide className="lg:col-span-2" />
        </ul>

        {/* Bandeau d'action sous la grille */}
        <div className="reveal mt-4 flex flex-col gap-6 rounded-[2.25rem] bg-anthracite p-7 text-stone lg:flex-row lg:items-center lg:justify-between lg:p-10">
          <p className="font-display text-3xl lg:text-4xl">
            Un projet ? <span className="text-orange">Le devis est gratuit.</span>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink href={quoteHref}>Demander un devis</CtaLink>
            <a
              href={company.phone.href}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-stone/25 px-6 font-semibold tabular-nums transition-colors duration-200 hover:border-stone/60"
            >
              <Phone className="size-4" aria-hidden="true" />
              {company.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
