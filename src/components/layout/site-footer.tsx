// Inspiré du composant 21st.dev « Footer with Big Wordmark » (@vilqor, MIT) :
// colonnes de liens + très grand mot-symbole en fond. Ici, le mot est celui du
// logo officiel (« ISOLATION » vectorisé), pas une police.
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo, LogoWordmark } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { company, googleMapsUrl } from "@/data/company";
import { legalNav, mainNav, quoteHref } from "@/data/navigation";
import { services } from "@/data/services";

export function SiteFooter() {

  return (
    <footer className="relative overflow-hidden bg-ink pt-20 pb-28 text-stone sm:pb-10 lg:pt-28">
      <div className="container-site relative z-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo variant="full" tone="dark" className="w-28" />
            <p className="mt-8 max-w-xs text-mist leading-relaxed">
              Isolation intérieure, isolation extérieure et menuiserie à {company.address.city}, dans le Nord.
            </p>
            <Link href={quoteHref} className={`${buttonVariants({ size: "md" })} mt-8`}>
              Demander un devis gratuit
            </Link>
          </div>

          <nav aria-label="Plan du site" className="lg:col-span-3">
            <h2 className="eyebrow text-mist">Navigation</h2>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={s.href} className="transition-colors hover:text-orange">
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
              {mainNav
                .filter((n) => !services.some((s) => s.href === n.href))
                .map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="transition-colors hover:text-orange">
                      {n.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <h2 className="eyebrow text-mist">Nous contacter</h2>
            <address className="mt-6 space-y-5 not-italic">
              <a href={company.phone.href} className="group flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-stone/15 transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-anthracite">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <span className="font-display text-2xl font-medium tracking-tight tabular-nums">
                  {company.phone.display}
                </span>
              </a>
              <a href={`mailto:${company.email}`} className="group flex items-center gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-stone/15 transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-anthracite">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <span className="break-all">{company.email}</span>
              </a>
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-stone/15 transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-anthracite">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <span>
                  {company.address.street}, {company.address.postalCode} {company.address.city}
                  <ArrowUpRight className="ml-1 inline size-3.5 text-mist" aria-hidden="true" />
                  <span className="sr-only"> (ouvre Google Maps dans un nouvel onglet)</span>
                </span>
              </a>
            </address>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-stone/10 pt-8 text-sm text-mist md:flex-row md:items-center md:justify-between">
          <p>
            © {company.legalName}. Tous droits réservés.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-stone">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <LogoWordmark className="pointer-events-none mx-auto mt-16 w-[min(96vw,110rem)] px-[2vw] text-stone/[0.06] select-none" />
    </footer>
  );
}
