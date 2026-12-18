"use client";

// Dock d'action flottant sur mobile (inspiré des « Dock » de 21st.dev) :
// une pastille de verre centrée, « Appeler » et « Devis gratuit » à portée de pouce.
// Il apparaît après le premier écran, se rétracte à la descente rapide, revient à
// la remontée, et s'efface devant les formulaires et le pied de page.
import { ArrowRight, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function MobileCtaBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last.current;
      if (Math.abs(delta) > 6) {
        // Après le hero (qui porte déjà ses propres boutons), sinon après le premier écran.
        const hero = document.querySelector<HTMLElement>(".xh");
        const start = hero ? hero.offsetTop + hero.offsetHeight - window.innerHeight * 0.5 : window.innerHeight * 0.7;
        setVisible(y > start && delta < 40);
        last.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Masqué tant qu'un formulaire ou le pied de page est à l'écran.
    const seen = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) seen.add(e.target);
          else seen.delete(e.target);
        }
        setBlocked(seen.size > 0);
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    document.querySelectorAll("form, #site-footer").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [pathname]);

  // Inutile sur la page de devis elle-même.
  if (pathname.startsWith(quoteHref)) return null;
  const show = visible && !blocked;

  return (
    <div
      aria-hidden={!show}
      className={cn(
        "fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 transition-[translate,opacity] duration-500 ease-out-expo md:hidden",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[160%] opacity-0",
      )}
    >
      <div className="flex items-center gap-1.5 rounded-2xl bg-white/80 p-1.5 shadow-[0_18px_40px_-14px_rgb(0_0_0/0.35)] ring-1 ring-black/[0.06] backdrop-blur-xl backdrop-saturate-150">
        <a
          href={company.phone.href}
          tabIndex={show ? 0 : -1}
          aria-label={`Appeler le ${company.phone.display}`}
          className="grid size-12 place-items-center rounded-xl text-anthracite transition active:scale-90 active:bg-sand"
        >
          <Phone className="size-5" aria-hidden="true" />
        </a>
        <a
          href={`mailto:${company.email}`}
          tabIndex={show ? 0 : -1}
          aria-label={`Écrire à ${company.email}`}
          className="grid size-12 place-items-center rounded-xl text-anthracite transition active:scale-90 active:bg-sand"
        >
          <Mail className="size-5" aria-hidden="true" />
        </a>
        <Link
          href={quoteHref}
          tabIndex={show ? 0 : -1}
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
