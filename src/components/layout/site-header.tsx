"use client";

// Inspiré du composant 21st.dev « Header 1 » (@shaban, bibliothèque Efferd) :
// header collant qui se floute au défilement + menu mobile plein écran.
// Réécrit pour CJP : le menu mobile s'appuie sur Radix Dialog (piège du focus,
// fermeture à Échap, scroll bloqué) et le téléphone reste accessible en un geste.
import { Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { company } from "@/data/company";
import { mainNav, quoteHref } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Le header reste en version sombre tant qu'il survole un hero sombre (marqué data-header-dark).
      const hero = document.querySelector("[data-header-dark]");
      setOverHero(!!hero && hero.getBoundingClientRect().bottom > 72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Ferme le menu mobile à chaque changement de page.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const overDark = overHero;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-out-expo",
        overDark
          ? scrolled
            ? "border-b border-stone/10 bg-ink/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
          : "border-b border-anthracite/10 bg-stone/85 backdrop-blur-xl backdrop-saturate-150",
      )}
    >
      <div className="container-site flex h-18 items-center gap-6 lg:h-20">
        <Link href="/" aria-label="CJP Isolation, retour à l'accueil" className="shrink-0">
          <Logo variant="horizontal" tone={overDark ? "dark" : "light"} className="w-[8.5rem] lg:w-[10rem]" />
        </Link>

        <nav aria-label="Navigation principale" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-colors",
                      overDark ? "text-stone/80 hover:text-stone" : "text-anthracite/75 hover:text-anthracite",
                      active && (overDark ? "text-stone" : "text-anthracite"),
                    )}
                  >
                    {item.label}
                    {active && (
                      <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-orange" aria-hidden="true" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-4">
          <a
            href={company.phone.href}
            className={cn(
              "hidden items-center gap-2 rounded-full px-3 py-2 text-[0.92rem] font-semibold tabular-nums transition-colors lg:inline-flex",
              overDark ? "text-stone hover:text-orange" : "text-anthracite hover:text-orange-deep",
            )}
          >
            <Phone aria-hidden="true" className="size-4" />
            {company.phone.display}
          </a>
          <Link href={quoteHref} className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
            Devis gratuit
          </Link>

          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger
              className={cn(
                "inline-flex h-10 items-center gap-2.5 rounded-full px-3 text-sm font-medium xl:hidden",
                overDark ? "text-stone" : "text-anthracite",
              )}
            >
              <span>Menu</span>
              <span aria-hidden="true" className="flex w-5 flex-col gap-1.5">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-3/4 self-end bg-current" />
              </span>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/40 data-[state=open]:animate-[fade-in_300ms_ease-out]" />
              <Dialog.Content
                className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink text-stone data-[state=open]:animate-[menu-in_500ms_cubic-bezier(0.16,1,0.3,1)]"
                aria-describedby={undefined}
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="container-site flex h-18 items-center justify-between">
                  <Logo variant="horizontal" tone="dark" className="w-[8.5rem]" />
                  <Dialog.Close className="inline-flex size-11 items-center justify-center rounded-full border border-stone/20">
                    <X className="size-5" aria-hidden="true" />
                    <span className="sr-only">Fermer le menu</span>
                  </Dialog.Close>
                </div>
                <nav aria-label="Navigation mobile" className="container-site flex-1 pt-8">
                  <ul className="divide-y divide-stone/10 border-y border-stone/10">
                    {mainNav.map((item, i) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="group flex items-baseline gap-4 py-4"
                        >
                          <span className="font-display text-xs tabular-nums text-mist">0{i + 1}</span>
                          <span className="font-display text-[1.65rem] leading-tight font-medium tracking-tight transition-colors group-hover:text-orange">
                            {item.label}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
                <div className="container-site grid gap-3 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
                  <Link href={quoteHref} onClick={() => setOpen(false)} className={buttonVariants({ size: "lg" })}>
                    Demander un devis gratuit
                  </Link>
                  <a href={company.phone.href} className={buttonVariants({ variant: "outline-light", size: "lg" })}>
                    <Phone aria-hidden="true" />
                    Appeler le {company.phone.display}
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
