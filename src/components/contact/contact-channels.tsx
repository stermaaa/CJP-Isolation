// Les trois moyens de contact au même niveau (téléphone, e-mail, adresse), en
// lignes compactes. Structure reprise de « Contact with Globe » (scrollxui,
// 21st.dev) : canaux de poids égal, formulaire à côté. La carte interactive
// de la page contact tient lieu de visuel géographique.
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CopyEmail } from "@/components/contact/copy-email";
import { company, googleMapsDirectionsUrl } from "@/data/company";
import { cn } from "@/lib/utils";

export function ContactChannels({ layout = "stack", className }: { layout?: "stack" | "grid"; className?: string }) {
  const grid = layout === "grid";
  const row = cn(
    "group relative flex items-center gap-4 bg-white p-4 transition-colors hover:bg-sand/50 sm:p-5",
    grid && "h-full rounded-2xl ring-1 ring-border",
  );
  const icon = "grid size-11 shrink-0 place-items-center rounded-xl bg-[#fff3ea] text-orange-deep";
  const label = "block text-[13px] text-graphite";
  const value = "block font-display text-lg leading-snug text-anthracite";
  const arrow = <ArrowUpRight aria-hidden="true" className="ml-auto size-4 shrink-0 text-mist transition-transform group-hover:rotate-45 group-hover:text-orange-deep" />;

  return (
    <div className={cn("min-w-0", className)}>
      <ul className={cn("[&>li]:min-w-0", grid ? "grid gap-4 md:grid-cols-3" : "divide-y divide-border overflow-hidden rounded-2xl ring-1 ring-border")}>
        <li>
          <a href={company.phone.href} className={row}>
            <span className={icon}>
              <Phone className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className={label}>Téléphone</span>
              <span className={cn(value, "tabular-nums")}>{company.phone.display}</span>
            </span>
            {arrow}
          </a>
        </li>
        <li>
          <div className={row}>
            <span className={icon}>
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className={label}>E-mail</span>
              <a href={`mailto:${company.email}`} className={cn(value, "truncate after:absolute after:inset-0 hover:underline")}>
                {company.email}
              </a>
            </span>
            <span className="relative z-10 ml-auto shrink-0">
              <CopyEmail email={company.email} />
            </span>
          </div>
        </li>
        <li>
          <a href={googleMapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className={row}>
            <span className={icon}>
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className={label}>Adresse</span>
              <span className={value}>
                {company.address.street}, {company.address.postalCode} {company.address.city}
              </span>
            </span>
            {arrow}
            <span className="sr-only"> (itinéraire dans Google Maps, nouvel onglet)</span>
          </a>
        </li>
      </ul>

    </div>
  );
}
