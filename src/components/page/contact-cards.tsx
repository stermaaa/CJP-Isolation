import { Mail, MapPin, Phone } from "lucide-react";
import { IconBadge } from "@/components/ui/icon-badge";
import { company, googleMapsUrl } from "@/data/company";

/** Les trois moyens de contact confirmés : téléphone, e-mail, adresse. */
export function ContactCards({ mailtoHref }: { mailtoHref?: string }) {
  const card = "reveal group flex flex-col h-full rounded-3xl bg-paper p-7 ring-1 ring-border transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_28px_50px_-28px_rgb(245_129_53/0.55)]";
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      <li>
        <a href={company.phone.href} className={card}>
          <IconBadge icon={Phone} />
          <span className="eyebrow mt-8 text-graphite">Téléphone</span>
          <span className="mt-3 font-display text-4xl tabular-nums group-hover:text-orange-deep">{company.phone.display}</span>
          <span className="mt-3 text-sm text-graphite">Le plus rapide pour parler de votre projet.</span>
        </a>
      </li>
      <li>
        <a href={mailtoHref ?? `mailto:${company.email}`} className={card}>
          <IconBadge icon={Mail} />
          <span className="eyebrow mt-8 text-graphite">E-mail</span>
          <span className="mt-3 font-display text-2xl break-all group-hover:text-orange-deep">{company.email}</span>
          <span className="mt-3 text-sm text-graphite">Joignez des photos de votre maison si vous le souhaitez.</span>
        </a>
      </li>
      <li>
        <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className={card}>
          <IconBadge icon={MapPin} />
          <span className="eyebrow mt-8 text-graphite">Adresse</span>
          <span className="mt-3 font-display text-2xl group-hover:text-orange-deep">
            {company.address.street}
            <br />
            {company.address.postalCode} {company.address.city}
          </span>
          <span className="mt-3 text-sm text-graphite">
            Voir sur Google Maps<span className="sr-only"> (nouvel onglet)</span>
          </span>
        </a>
      </li>
    </ul>
  );
}
