// Les trois moyens de contact au même niveau (téléphone, e-mail, adresse), en
// lignes compactes, avec une mini-carte du Nord en dessous. Structure reprise de
// « Contact with Globe » (scrollxui, 21st.dev) : canaux de poids égal, visuel
// géographique dessous, formulaire à côté. Le globe devient la carte du Nord.
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { CopyEmail } from "@/components/contact/copy-email";
import { company, googleMapsDirectionsUrl } from "@/data/company";
import { cn } from "@/lib/utils";

export function ContactChannels({ layout = "stack", map = true, className }: { layout?: "stack" | "grid"; map?: boolean; className?: string }) {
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

      {map && (
        <div aria-hidden="true" className="relative mt-4 hidden aspect-[16/7] lg:block overflow-hidden rounded-2xl bg-sand ring-1 ring-border">
          <Image src="/images/map/nord-denain.jpg" alt="" fill sizes="(min-width: 1024px) 34vw, 92vw" className="scale-125 object-cover opacity-90" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_30%,rgb(250_250_250/0.85)_95%)]" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inset-0 animate-ping rounded-full bg-orange/40 [animation-duration:2.4s]" />
            <span className="relative block size-3.5 rounded-full bg-orange shadow-[0_0_0_4px_#fff,0_6px_16px_rgb(245_129_53/0.6)]" />
          </span>
          <span className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-anthracite shadow-sm">
            {company.address.city} · Nord (59)
          </span>
          <span className="absolute right-3 bottom-2 text-[9px] text-mist">© OpenStreetMap</span>
        </div>
      )}
    </div>
  );
}
