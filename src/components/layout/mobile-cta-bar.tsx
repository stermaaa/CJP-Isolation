"use client";

// Barre d'action fixe sur mobile : « Appeler » et « Devis » toujours à portée de pouce.
// Elle se rétracte quand on lit (défilement vers le bas) et revient dès qu'on remonte.
import { FileText, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company } from "@/data/company";
import { quoteHref } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function MobileCtaBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last.current;
      if (Math.abs(delta) > 8) {
        // Cachée en haut de page (les boutons du hero suffisent), puis visible en remontant.
        setVisible(y > 480 && delta < 0);
        last.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Inutile sur la page de devis elle-même.
  if (pathname.startsWith(quoteHref)) return null;

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 transition-transform duration-500 ease-out-expo sm:hidden",
        visible ? "translate-y-0" : "translate-y-[150%]",
      )}
    >
      <div className="grid grid-cols-2 gap-1.5 rounded-full bg-ink/95 p-1.5 shadow-[0_12px_40px_-12px_rgb(0_0_0/0.5)] backdrop-blur">
        <a
          href={company.phone.href}
          className="flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold text-stone"
        >
          <Phone className="size-4" aria-hidden="true" />
          Appeler
        </a>
        <Link
          href={quoteHref}
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-orange text-sm font-semibold text-anthracite"
        >
          <FileText className="size-4" aria-hidden="true" />
          Devis gratuit
        </Link>
      </div>
    </div>
  );
}
