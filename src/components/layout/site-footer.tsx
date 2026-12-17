// Pied de page clair et compact : logo, navigation, coordonnées, mentions.
// Il tient sous la dernière section, sans fond noir.
import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { company, googleMapsUrl } from "@/data/company";
import { legalNav, mainNav } from "@/data/navigation";
import { services } from "@/data/services";

const link = "text-graphite transition-colors hover:text-anthracite";

export function SiteFooter() {
  const nav = [
    ...services.map((s) => ({ href: s.href, label: s.shortTitle })),
    ...mainNav.filter((n) => !services.some((s) => s.href === n.href)),
  ];

  return (
    <footer id="site-footer" className="border-t border-border bg-sand/60 pt-12 pb-28 text-sm sm:pb-8 lg:pt-14">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo variant="horizontal" className="w-36" />
            <p className="mt-5 max-w-xs leading-relaxed text-graphite">
              Isolation intérieure, isolation extérieure et menuiserie à {company.address.city}, dans le Nord.
            </p>
          </div>

          <nav aria-label="Plan du site" className="lg:col-span-4">
            <h2 className="eyebrow text-mist">Navigation</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={link}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="eyebrow text-mist">Nous contacter</h2>
            <address className="mt-4 space-y-2.5 not-italic">
              <a href={company.phone.href} className="flex items-center gap-2.5 font-semibold text-anthracite tabular-nums">
                <Phone className="size-4 text-mist" aria-hidden="true" />
                {company.phone.display}
              </a>
              <a href={`mailto:${company.email}`} className={`flex items-center gap-2.5 break-all ${link}`}>
                <Mail className="size-4 shrink-0 text-mist" aria-hidden="true" />
                {company.email}
              </a>
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2.5 ${link}`}>
                <MapPin className="size-4 shrink-0 text-mist" aria-hidden="true" />
                {company.address.street}, {company.address.postalCode} {company.address.city}
                <span className="sr-only"> (ouvre Google Maps dans un nouvel onglet)</span>
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-mist md:flex-row md:items-center md:justify-between">
          <p>© {company.legalName}. Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition-colors hover:text-anthracite">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
