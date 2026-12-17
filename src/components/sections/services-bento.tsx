// Inspiré du composant 21st.dev « Bento Grid » (@dillionverma, Magic UI, MIT) :
// grille asymétrique de cartes de tailles différentes.
// Adapté pour CJP : grandes cartes photo pour les trois métiers, une carte
// typographique pour les matériaux et une carte d'action. Survol sobre (la flèche
// pivote, l'image s'éclaircit), sans zoom, et tout le contenu reste visible sur mobile.
import { ArrowUpRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { services, type Service } from "@/data/services";
import { cn } from "@/lib/utils";

function ServiceCard({ service, className, large }: { service: Service; className?: string; large?: boolean }) {
  return (
    <li className={cn("group reveal relative isolate min-h-[26rem] overflow-hidden rounded-3xl bg-ink text-stone", className)}>
      <Image
        src={service.image.src}
        alt=""
        fill
        sizes={large ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
        style={{ objectPosition: service.image.position }}
        className="-z-10 object-cover opacity-75 transition-opacity duration-300 group-hover:opacity-90"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />

      <div className="flex h-full flex-col justify-between p-6 lg:p-8">
        <div className="flex items-start justify-between">
          <span className="rounded-full bg-ink/50 px-3 py-1 text-sm tabular-nums backdrop-blur">{service.index}</span>
          <span className="grid size-12 place-items-center rounded-full bg-stone text-anthracite transition-[transform,background-color] duration-300 ease-out-expo group-hover:rotate-45 group-hover:bg-orange">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>
        <div className="mt-24">
          <h3 className={cn("font-display", large ? "text-5xl lg:text-6xl" : "text-4xl lg:text-5xl")}>
            <Link href={service.href} className="after:absolute after:inset-0 focus-visible:outline-none">
              {service.shortTitle}
            </Link>
          </h3>
          <p className="mt-3 max-w-md text-stone/75">{service.tagline}</p>
          <ul className="mt-6 flex max-w-xl flex-wrap gap-2">
            {service.items.map((item) => (
              <li key={item} className="rounded-full border border-stone/20 bg-ink/30 px-3 py-1 text-sm text-stone/90 backdrop-blur-sm">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <span className="absolute right-6 bottom-5 text-xs text-stone/60 lg:right-8">
        Illustration{service.image.credit ? ` · ${service.image.credit}` : ""}
      </span>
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

        <ul className="mt-14 grid gap-4 lg:mt-20 lg:auto-rows-[19rem] lg:grid-cols-6">
          <ServiceCard service={ite} large className="lg:col-span-4 lg:row-span-2" />
          <ServiceCard service={iti} className="lg:col-span-2 lg:row-span-2" />

          {/* Matériaux */}
          <li className="reveal flex flex-col justify-between rounded-3xl bg-sand p-6 lg:col-span-2 lg:p-8">
            <p className="eyebrow text-graphite">Matériaux de menuiserie</p>
            <ul className="mt-10 space-y-1 font-display text-5xl">
              <li>PVC</li>
              <li>Bois</li>
              <li className="text-orange-deep">Aluminium</li>
            </ul>
            <p className="mt-6 text-graphite">Choisis avec vous selon l&apos;entretien, l&apos;esthétique et le budget.</p>
          </li>

          <ServiceCard service={menuiserie} large className="lg:col-span-4" />
        </ul>

        {/* Bandeau d'action sous la grille */}
        <div className="reveal mt-4 flex flex-col gap-6 rounded-3xl bg-anthracite p-6 text-stone sm:flex-row sm:items-center sm:justify-between lg:p-8">
          <p className="font-display text-3xl lg:text-4xl">
            Un projet ? <span className="text-orange">Le devis est gratuit.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={quoteHref}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-orange px-6 font-semibold text-anthracite transition-colors duration-200 hover:bg-orange-soft"
            >
              Demander un devis
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={company.phone.href}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-stone/25 px-6 font-semibold tabular-nums transition-colors duration-200 hover:border-stone/60"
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
