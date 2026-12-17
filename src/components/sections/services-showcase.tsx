// Inspiré des composants 21st.dev « Expanding Cards » (@vaib215) et
// « Interactive Image Accordion » (@minhxthanh) : trois panneaux photo dont
// celui survolé (ou focalisé au clavier) s'élargit.
// Réécrit en CSS pur (aucun JavaScript envoyé au navigateur) ; sur mobile et
// tablette tactile, les panneaux s'empilent et tout le contenu est visible.
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

export function ServicesShowcase() {
  return (
    <section aria-labelledby="services-title" className="py-24 lg:py-36">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="services-title"
            eyebrow="Nos métiers"
            title={
              <>
                Toute l&apos;enveloppe de la maison, <span className="accent-serif">un seul artisan.</span>
              </>
            }
          />
          <p className="max-w-sm text-graphite leading-relaxed lg:pb-2">
            Murs, toiture, façade, ouvertures : nous intervenons sur chaque partie qui laisse filer la chaleur, avec une
            vision d&apos;ensemble de votre logement.
          </p>
        </div>

        <ul className="group/list mt-14 flex flex-col gap-4 lg:mt-20 lg:h-[38rem] lg:flex-row">
          {services.map((service) => (
            <li
              key={service.slug}
              className="group relative min-h-[26rem] overflow-hidden rounded-2xl bg-ink text-stone transition-[flex-grow] duration-700 ease-out-expo lg:min-h-0 lg:flex-1 lg:[@media(hover:hover)]:hover:flex-[1.9] lg:[@media(hover:hover)]:focus-within:flex-[1.9]"
            >
              <Image
                src={service.image.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                style={{ objectPosition: service.image.position }}
                className="object-cover opacity-80 transition-[transform,opacity] duration-1000 ease-out-expo group-hover:scale-[1.04] group-hover:opacity-60"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/5" />

              <div className="relative flex h-full flex-col justify-between p-7 lg:p-9">
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm tabular-nums text-stone/70">{service.index}</span>
                  <span className="grid size-11 place-items-center rounded-full border border-stone/25 transition-colors duration-500 group-hover:border-orange group-hover:bg-orange group-hover:text-anthracite">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-24 lg:mt-0">
                  <h3 className="font-display text-[1.9rem] leading-[1.05] font-medium tracking-[-0.025em] lg:text-[2.1rem]">
                    <Link href={service.href} className="after:absolute after:inset-0 focus-visible:outline-none">
                      {service.shortTitle}
                    </Link>
                  </h3>
                  <p className="mt-3 max-w-md text-stone/75 leading-relaxed">{service.tagline}</p>
                  <ul
                    className="mt-6 flex max-w-md flex-wrap gap-2 transition-[opacity,transform] duration-700 ease-out-expo lg:[@media(hover:hover)]:translate-y-3 lg:[@media(hover:hover)]:opacity-0 lg:[@media(hover:hover)]:group-hover:translate-y-0 lg:[@media(hover:hover)]:group-hover:opacity-100 lg:[@media(hover:hover)]:group-focus-within:translate-y-0 lg:[@media(hover:hover)]:group-focus-within:opacity-100"
                  >
                    {service.items.map((item) => (
                      <li key={item} className="rounded-full border border-stone/20 px-3 py-1 text-sm text-stone/85 backdrop-blur-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {/* Rappel que les visuels ne sont pas des chantiers CJP */}
              <span className="absolute right-4 bottom-4 text-[0.65rem] text-stone/50">Illustration</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
