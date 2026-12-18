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
    <>
    {/* Fondu doux sous le dock : le contenu s'efface en passant dessous (sans flou coûteux). */}
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-24 bg-gradient-to-t from-paper/90 via-paper/50 to-transparent md:hidden" />
    <div className="fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 md:hidden">
      <div className="flex items-center gap-1.5 rounded-2xl bg-white/95 p-1.5 shadow-[0_18px_40px_-14px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.06]">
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
    </>
  );
}
