"use client";

// Dock d'action flottant sur mobile (inspiré des « Dock » de 21st.dev) :
// une pastille de verre centrée, « Appeler » et « Devis gratuit » à portée de pouce.
// Toujours visible (pas d'apparitions/disparitions) ; un fondu léger derrière
// lui le détache du contenu qui défile dessous.
import { ArrowRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";

export function MobileCtaBar() {
  const pathname = usePathname();
  // Inutile sur la page de devis elle-même.
  if (pathname.startsWith(quoteHref)) return null;

  return (
    // Un seul bloc fixé en bas, pleine largeur, sans transform : le fondu et le
    // dock bougent ensemble, et Safari iOS le garde collé au bas de l'écran
    // quand sa barre d'adresse réapparaît.
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center bg-gradient-to-t from-paper/90 via-paper/50 to-transparent pt-10 pb-[max(0.875rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="pointer-events-auto flex items-center gap-1.5 rounded-2xl bg-white/95 p-1.5 shadow-[0_18px_40px_-14px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.06]">
        <a
          href={company.phone.href}
                    aria-label={`Appeler le ${company.phone.display}`}
          className="grid size-12 place-items-center rounded-xl text-anthracite transition active:scale-90 active:bg-sand"
        >
          <Phone className="size-5" aria-hidden="true" />
        </a>
        <a
          href={`mailto:${company.email}`}
                    aria-label={`Écrire à ${company.email}`}
          className="grid size-12 place-items-center rounded-xl text-anthracite transition active:scale-90 active:bg-sand"
        >
          <Mail className="size-5" aria-hidden="true" />
        </a>
        <Link
          href={quoteHref}
                    className="flex h-12 items-center gap-3 whitespace-nowrap rounded-xl bg-anthracite pr-1.5 pl-4 text-sm font-semibold text-white transition active:scale-95"
        >
          Devis gratuit
          <span className="grid size-9 place-items-center rounded-lg bg-orange text-white">
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
      </div>
    </div>
  );
}
